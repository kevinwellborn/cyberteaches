// Family Edition yearly plan with Stripe (Kevin 2026-12-28: $79 a year per family, $59 for the first year at launch).
//  - familyCheckout: a signed-in parent asks to buy -> a Stripe Checkout page for a yearly subscription.
//  - familyPortal: a parent with a plan -> Stripe's billing portal (cancel, change card, receipts).
//  - stripeWebhook: Stripe tells us about payments -> families/{uid}.plan {status, until, cancelAtEnd, customer, subscription}.
// The browser never writes plan (firestore.rules); only this file does. The payment is what verifies that a real adult
// owns a family account.
// Secrets (Secret Manager, never in this repo): STRIPE_SECRET_KEY (sk_test_... while testing, sk_live_... when live)
// and STRIPE_WEBHOOK_SECRET (whsec_... from the webhook endpoint in the Stripe dashboard). Setup: functions/README.md.
const PRICE_CENTS = 7900;          // $79 a year
const LAUNCH_OFF_CENTS = 2000;     // launch offer: $20 off the first year ($59). Set LAUNCH to false to stop offering it.
const LAUNCH = true;
const LAUNCH_COUPON = 'FAMILY-LAUNCH-59';
const PRODUCT_NAME = 'CyberTeaches Family plan';

let stripeClient = null, stripeKey = '';
function stripeFor(key) {
  if (!stripeClient || stripeKey !== key) { const S = require('stripe'); const Stripe = S.default || S; stripeClient = new Stripe(key); stripeKey = key; }
  return stripeClient;
}

// Newer Stripe API versions keep the period end on the subscription item instead of the subscription.
function periodEnd(sub) {
  const t = sub.current_period_end || (((sub.items || {}).data || [])[0] || {}).current_period_end || sub.cancel_at || null;
  return t ? new Date(t * 1000) : null;
}
// What we save about a subscription. Pure, so test.js can check it without Stripe.
function planFrom(sub) {
  return {status: String(sub.status || 'incomplete'), until: periodEnd(sub), cancelAtEnd: !!sub.cancel_at_period_end,
    customer: typeof sub.customer === 'string' ? sub.customer : (sub.customer || {}).id || null, subscription: sub.id || null};
}
const okBack = (url, origins) => { try { const u = new URL(url); return origins.includes(u.origin) || (process.env.FUNCTIONS_EMULATOR === 'true' && /^(localhost|127\.0\.0\.1)$/.test(u.hostname)); } catch (e) { return false; } };

async function launchCoupon(stripe) {
  try { return (await stripe.coupons.retrieve(LAUNCH_COUPON)).id; }
  catch (e) {
    if (e.statusCode !== 404 && e.code !== 'resource_missing') throw e;
    return (await stripe.coupons.create({id: LAUNCH_COUPON, amount_off: LAUNCH_OFF_CENTS, currency: 'usd', duration: 'once', name: 'Launch price: first year $59'})).id;
  }
}

// deps: {getAuth, getFirestore, FieldValue, logger, cors, ORIGINS, secret, webhookSecret}
function makeFamily(deps) {
  const {getAuth, getFirestore, FieldValue, logger, cors, ORIGINS} = deps;
  const fail = {error: 'That did not work. Please try again in a minute.'};
  const parent = async req => getAuth().verifyIdToken(String((req.body || {}).idToken || ''));

  async function checkout(req, res) {
    if (!cors(req, res, fail, 4000)) return;
    let user; try { user = await parent(req); } catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
    const back = String((req.body || {}).back || '');
    if (!okBack(back, ORIGINS)) return res.status(400).json(fail);
    try {
      const stripe = stripeFor(deps.secret()), db = getFirestore();
      const fam = (await db.doc(`families/${user.uid}`).get()).data() || {};
      const plan = fam.plan || {};
      if (['active', 'trialing', 'past_due'].includes(plan.status) && plan.subscription) return res.status(409).json({error: 'Your Family plan is already active. Use Manage plan to change it.'});
      const params = {
        mode: 'subscription',
        client_reference_id: user.uid,
        line_items: [{quantity: 1, price_data: {currency: 'usd', unit_amount: PRICE_CENTS, recurring: {interval: 'year'}, product_data: {name: PRODUCT_NAME,
          description: 'Rover Coding Family Edition and every Family Edition course for up to 4 children, for one year.'}}}],
        subscription_data: {metadata: {uid: user.uid}},
        metadata: {uid: user.uid},
        success_url: back.split('?')[0] + '?checkout=done',
        cancel_url: back.split('?')[0] + '?checkout=cancel',
      };
      if (plan.customer) params.customer = plan.customer; else if (user.email) params.customer_email = user.email;
      if (LAUNCH && !plan.subscription) params.discounts = [{coupon: await launchCoupon(stripe)}];
      else params.allow_promotion_codes = true;
      const session = await stripe.checkout.sessions.create(params);
      return res.json({url: session.url});
    } catch (e) {
      logger.error('familyCheckout failed', {uid: user.uid, err: String(e)});
      return res.status(503).json(fail);
    }
  }

  async function portal(req, res) {
    if (!cors(req, res, fail, 4000)) return;
    let user; try { user = await parent(req); } catch (e) { return res.status(401).json({error: 'Please sign in again, then try once more.'}); }
    const back = String((req.body || {}).back || '');
    if (!okBack(back, ORIGINS)) return res.status(400).json(fail);
    try {
      const fam = (await getFirestore().doc(`families/${user.uid}`).get()).data() || {};
      const customer = (fam.plan || {}).customer;
      if (!customer) return res.status(404).json({error: 'We could not find a plan for this account.'});
      const s = await stripeFor(deps.secret()).billingPortal.sessions.create({customer, return_url: back.split('?')[0]});
      return res.json({url: s.url});
    } catch (e) {
      logger.error('familyPortal failed', {uid: user.uid, err: String(e)});
      return res.status(503).json(fail);
    }
  }

  async function savePlan(uid, sub, email) {
    if (!uid || !/^[A-Za-z0-9]{10,40}$/.test(uid)) { logger.warn('stripe event without a usable uid', {sub: sub && sub.id}); return; }
    const data = {plan: {...planFrom(sub), updatedAt: FieldValue.serverTimestamp()}};
    if (email) data.email = email;
    await getFirestore().doc(`families/${uid}`).set(data, {merge: true});
    logger.info('family plan saved', {uid, status: data.plan.status});
  }

  async function webhook(req, res) {
    if (req.method !== 'POST') return res.status(405).end();
    const stripe = stripeFor(deps.secret());
    let event;
    try { event = stripe.webhooks.constructEvent(req.rawBody, req.get('stripe-signature'), deps.webhookSecret()); }
    catch (e) { logger.warn('stripe webhook signature failed', {err: String(e)}); return res.status(400).send('bad signature'); }
    try {
      const o = event.data.object;
      if (event.type === 'checkout.session.completed' && o.mode === 'subscription' && o.subscription) {
        const sub = await stripe.subscriptions.retrieve(o.subscription);
        await savePlan(o.client_reference_id || (o.metadata || {}).uid || (sub.metadata || {}).uid, sub, (o.customer_details || {}).email || o.customer_email || '');
      } else if (/^customer\.subscription\.(created|updated|deleted|paused|resumed)$/.test(event.type)) {
        await savePlan((o.metadata || {}).uid, o);
      } else if (event.type === 'invoice.paid' && (o.subscription || ((o.parent || {}).subscription_details || {}).subscription)) {
        const id = o.subscription || o.parent.subscription_details.subscription;
        const sub = await stripe.subscriptions.retrieve(typeof id === 'string' ? id : id.id);
        await savePlan((sub.metadata || {}).uid, sub);
      }
      return res.json({received: true});
    } catch (e) {
      logger.error('stripe webhook failed', {type: event.type, err: String(e)});
      return res.status(500).send('error');   // Stripe tries again later
    }
  }
  return {checkout, portal, webhook};
}

module.exports = {makeFamily, planFrom, periodEnd, okBack, PRICE_CENTS, LAUNCH_OFF_CENTS};
