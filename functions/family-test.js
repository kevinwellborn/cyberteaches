// node functions/family-test.js : checks the Family plan functions (functions/family.js) with a fake Stripe and Firestore.
const assert = require('assert');
const fam = require('./family');

// planFrom / periodEnd: old and new Stripe API shapes
const p1 = fam.planFrom({id: 'sub_1', status: 'active', current_period_end: 1800000000, cancel_at_period_end: false, customer: 'cus_1'});
assert.deepStrictEqual([p1.status, +p1.until, p1.cancelAtEnd, p1.customer, p1.subscription], ['active', 1800000000000, false, 'cus_1', 'sub_1']);
const p2 = fam.planFrom({id: 'sub_2', status: 'canceled', items: {data: [{current_period_end: 1700000000}]}, cancel_at_period_end: true, customer: {id: 'cus_2'}});
assert.strictEqual(+p2.until, 1700000000000); assert.strictEqual(p2.customer, 'cus_2'); assert.strictEqual(p2.cancelAtEnd, true);
assert(fam.okBack('https://cyberteaches.com/academy/family/', ['https://cyberteaches.com']));
assert(!fam.okBack('https://evil.example/academy/family/', ['https://cyberteaches.com']));
assert(!fam.okBack('javascript:alert(1)', ['https://cyberteaches.com']));

// A fake world for makeFamily
const docs = {}, calls = [];
const db = {doc: p => ({get: async () => ({data: () => docs[p]}), set: async (d, o) => { docs[p] = o && o.merge ? {...(docs[p] || {}), ...d} : d; }})};
const fakeStripe = {
  coupons: {retrieve: async () => { const e = new Error('no'); e.statusCode = 404; throw e; }, create: async c => { calls.push(['coupon', c]); return {id: c.id}; }},
  checkout: {sessions: {create: async s => { calls.push(['checkout', s]); return {url: 'https://checkout.stripe.com/x'}; }}},
  billingPortal: {sessions: {create: async s => { calls.push(['portal', s]); return {url: 'https://billing.stripe.com/x'}; }}},
  subscriptions: {retrieve: async id => ({id, status: 'active', current_period_end: 1800000000, customer: 'cus_9', metadata: {uid: 'parentUid1234'}})},
  webhooks: {constructEvent: (raw, sig, sec) => { if (sig !== 'good') throw new Error('bad sig'); return JSON.parse(raw); }},
};
require.cache[require.resolve('stripe')] = {id: 'stripe', filename: 'stripe', loaded: true, exports: function(){ return fakeStripe; }};
const res = () => { const r = {code: 200, body: null, headers: {}}; r.status = c => { r.code = c; return r; }; r.json = b => { r.body = b; return r; }; r.send = b => { r.body = b; return r; }; r.end = () => r; r.set = () => r; return r; };
const F = fam.makeFamily({
  getAuth: () => ({verifyIdToken: async t => { if (t !== 'tok') throw new Error('bad'); return {uid: 'parentUid1234', email: 'mom@example.com'}; }}),
  getFirestore: () => db, FieldValue: {serverTimestamp: () => 'NOW'}, logger: {info() {}, warn() {}, error(...a) { console.error(...a); }},
  cors: () => true, ORIGINS: ['https://cyberteaches.com'], secret: () => 'sk_test', webhookSecret: () => 'whsec'});

(async () => {
  let r = res(); await F.checkout({body: {idToken: 'nope', back: 'https://cyberteaches.com/academy/family/'}}, r); assert.strictEqual(r.code, 401);
  r = res(); await F.checkout({body: {idToken: 'tok', back: 'https://evil.example/'}}, r); assert.strictEqual(r.code, 400);
  r = res(); await F.checkout({body: {idToken: 'tok', back: 'https://cyberteaches.com/academy/family/?x=1'}}, r);
  assert.strictEqual(r.body.url, 'https://checkout.stripe.com/x');
  const s = calls.find(c => c[0] === 'checkout')[1];
  assert.strictEqual(s.mode, 'subscription'); assert.strictEqual(s.client_reference_id, 'parentUid1234');
  assert.strictEqual(s.line_items[0].price_data.unit_amount, 7900); assert.strictEqual(s.line_items[0].price_data.recurring.interval, 'year');
  assert.strictEqual(s.discounts[0].coupon, 'FAMILY-LAUNCH-59'); assert.strictEqual(s.customer_email, 'mom@example.com');
  assert.strictEqual(s.success_url, 'https://cyberteaches.com/academy/family/?checkout=done');
  assert.strictEqual(calls.find(c => c[0] === 'coupon')[1].amount_off, 2000);

  // Webhook: bad signature, then a completed checkout saves the plan
  r = res(); await F.webhook({method: 'POST', rawBody: '{}', get: () => 'bad'}, r); assert.strictEqual(r.code, 400);
  const ev = {type: 'checkout.session.completed', data: {object: {mode: 'subscription', subscription: 'sub_9', client_reference_id: 'parentUid1234', customer_details: {email: 'mom@example.com'}}}};
  r = res(); await F.webhook({method: 'POST', rawBody: JSON.stringify(ev), get: () => 'good'}, r); assert.strictEqual(r.code, 200);
  const plan = docs['families/parentUid1234'].plan;
  assert.strictEqual(plan.status, 'active'); assert.strictEqual(plan.customer, 'cus_9'); assert.strictEqual(plan.subscription, 'sub_9');

  // A second checkout is refused while the plan is active; the portal works
  r = res(); await F.checkout({body: {idToken: 'tok', back: 'https://cyberteaches.com/academy/family/'}}, r); assert.strictEqual(r.code, 409);
  r = res(); await F.portal({body: {idToken: 'tok', back: 'https://cyberteaches.com/academy/family/'}}, r); assert.strictEqual(r.body.url, 'https://billing.stripe.com/x');

  // Cancel at the end of the year, then the subscription ends
  const upd = {type: 'customer.subscription.updated', data: {object: {id: 'sub_9', status: 'active', cancel_at_period_end: true, current_period_end: 1800000000, customer: 'cus_9', metadata: {uid: 'parentUid1234'}}}};
  r = res(); await F.webhook({method: 'POST', rawBody: JSON.stringify(upd), get: () => 'good'}, r);
  assert.strictEqual(docs['families/parentUid1234'].plan.cancelAtEnd, true);
  const del = {type: 'customer.subscription.deleted', data: {object: {...upd.data.object, status: 'canceled'}}};
  r = res(); await F.webhook({method: 'POST', rawBody: JSON.stringify(del), get: () => 'good'}, r);
  assert.strictEqual(docs['families/parentUid1234'].plan.status, 'canceled');
  // An event with no uid writes nothing
  const stray = {type: 'customer.subscription.updated', data: {object: {id: 'sub_x', status: 'active', metadata: {}}}};
  r = res(); await F.webhook({method: 'POST', rawBody: JSON.stringify(stray), get: () => 'good'}, r); assert.strictEqual(r.code, 200);
  assert.strictEqual(Object.keys(docs).length, 1);
  console.log('family tests passed');
})().catch(e => { console.error(e); process.exit(1); });

// Family Dashboard child logins (functions/family-kids.js): request checks and the login limit
{
  const fk = require('./family-kids');
  assert.deepStrictEqual(fk.parse({action: 'approve'}), {action: 'approve'});
  assert.deepStrictEqual(fk.parse({action: 'verify'}), {action: 'verify'});
  { const t0 = Date.parse('2026-12-29T20:00:00Z');
    let r = fk.verifyAllowed(null, t0); assert(r.ok && r.next.n === 1);
    assert.strictEqual(fk.verifyAllowed(r.next, t0 + 30000).why, 'wait');            // one a minute
    let s = r.next; for (let i = 1; i < fk.VERIFY_PER_DAY; i++) { const x = fk.verifyAllowed(s, t0 + i * 61000); assert(x.ok); s = x.next; }
    assert.strictEqual(fk.verifyAllowed(s, t0 + 9 * 61000).why, 'day');               // five a day
    assert(fk.verifyAllowed(s, Date.parse('2026-12-30T20:00:00Z')).ok);               // next day is fine
    const m = require('./emails').familyVerifyNote('https://x.test/a?b=1&c=2', {name: 'Sam\nBcc: x'});
    assert(/CyberTeaches/.test(m.subject) && m.html.includes('b=1&amp;c=2') && m.text.includes('https://x.test/a?b=1&c=2') && !/\n/.test(m.text.split('\n')[0].slice(3))); }
  assert(fk.parse({action: 'create', kidId: 'abc123', username: 'Sam_1', password: 'rocket42'}).username === 'sam_1');
  assert(fk.parse({action: 'create', kidId: 'abc123', username: 'sam smith', password: 'rocket42'}).error);
  assert(fk.parse({action: 'create', kidId: 'abc123', username: 'sam', password: ' short'}).error);
  assert(fk.parse({action: 'reset', kidId: '../x', password: 'rocket42'}).error);
  assert(fk.parse({action: 'delete', kidId: 'abc123'}).error);
  assert.strictEqual(fk.allowedKids({access: {status: 'pending', kids: 3}}), 0);
  assert.strictEqual(fk.allowedKids({access: {status: 'approved', kids: 3}}), 3);
  assert.strictEqual(fk.allowedKids({access: {status: 'approved', kids: 3, maxKids: 6}}), 6);
  assert.strictEqual(fk.allowedKids({access: {status: 'approved', kids: 99}}), 6);
  assert.strictEqual(fk.loginEmail('AB12CD', 'Sam'), 'sam.ab12cd@family.cyberteaches.com');
  console.log('family login tests passed');
}
