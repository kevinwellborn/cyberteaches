// AI Olympiad full access: prices and the Stripe Payment Link for each option. Paste each link from
// Stripe Dashboard > Payment Links (it looks like https://buy.stripe.com/...). While a link is empty, its button is hidden.
// After paying, the buyer gets an access code by email (functions/store.js) and redeems it at /ai-olympiad/redeem/.
window.AIO_STORE = {
  course: {price: 149, link: '', name: 'Full course', what: 'Units 2 to 11, 12 months'},
  bundle: {price: 199, link: '', name: 'Course + study book', what: 'Units 2 to 11, 12 months, plus the independent study book'},
  redeemUrl: 'https://us-central1-cyberteaches-c7316.cloudfunctions.net/redeemAioCode'
};
