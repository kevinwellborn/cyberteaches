# Teacher access emails

Three emails from two Cloud Functions in `index.js` (email text in `emails.js`):

| When | Who gets the email |
| --- | --- |
| A teacher sends "Request teacher access" (a new `teachers/{uid}` doc) | Kevin (`ADMIN_EMAIL`), with the name, school, school website, email, the school checks below, and a link to the Admin panel. Reply goes to the teacher. |
| Right after the request | The teacher: "We got your request, and we approve it once we verify your application." |
| Kevin clicks **Approve** on the Admin panel (status changes to `approved`) | The teacher, with a "Sign in to CyberTeaches" button. Sent once; Reject and Remove send nothing. |

Mail is sent from Kevin's Gmail (kevinwellborn714@gmail.com) with a Gmail **app password** stored in Google Secret Manager
as `GMAIL_APP_PASSWORD`. The password is never in this repo.

## School check

The request form asks for the school website. When a request comes in, `site-check.js` looks the website up and loads
its home page (public addresses only, no redirects followed, 6 second limit). The result is saved on the request as
`siteCheck` ({reachable, status, title} or {reachable: false, reason}) and shown in the email and on the Admin panel:

- **Site found** / **Site not found**, plus the page title (for example "Lincoln High School").
- **Email matches** when the teacher's email domain belongs to the website (lee@lausd.net and lincoln.lausd.net match).
  **Email doesn't match** is a warning, not a block: many teachers use a personal Gmail. Kevin decides.

## One-time setup (Kevin)

1. Gmail app password: sign in to Google as kevinwellborn714@gmail.com, turn on 2-Step Verification if it is off
   (myaccount.google.com/security), then open myaccount.google.com/apppasswords, type the name `CyberTeaches`, click
   Create, and copy the 16-letter password.
2. In Terminal, in `~/Documents/cyberteaches`. Publish the rules first: the new request form sends a website, and the
   old rules refuse it.

   ```sh
   git checkout -- firestore.rules && rm -f firebase.json   # old local copies; the repo has both now
   git checkout main && git pull
   firebase deploy --only firestore:rules --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   cd functions && npm install && cd ..
   firebase functions:secrets:set GMAIL_APP_PASSWORD --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   # paste the 16-letter password when it asks
   firebase deploy --only functions --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   ```

   The first deploy turns on a few Google Cloud services and may ask how many days to keep container images: type `1`.

## Will it land in spam?

Mail goes out through Gmail's own servers as kevinwellborn714@gmail.com, so it passes Gmail's SPF and DKIM checks,
which is what school filters look at first. The emails are short, have a plain-text version, one link to
cyberteaches.com, and no attachments. To help further: ask teachers to add the address to their contacts, and when a
teacher replies, the next email is trusted more.

A later upgrade, if a district filter still blocks it: send from an address like hello@cyberteaches.com through a mail
service with a free tier (for example Brevo or Resend). That needs a few DNS records (SPF, DKIM, DMARC) for
cyberteaches.com, and changing the transport in `index.js` to that service's SMTP host and key.

## Cost

A few emails a week is far inside the free monthly allowance for Cloud Functions and Secret Manager. Container image
storage for the functions is a few cents at most. Gmail allows about 500 emails a day from a personal account.

## Test

- `node functions/test.js` checks the email text.
- Emulator: `firebase emulators:exec --only functions,firestore --project demo-cyberteaches "node your-script.js"`.
  In the emulator nothing is sent; each email is printed to the log as `EMAIL (emulator, not sent)`.
