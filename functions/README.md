# Teacher access emails

Two Cloud Functions in `index.js` (email text in `emails.js`):

| When | Who gets the email |
| --- | --- |
| A teacher sends "Request teacher access" (a new `teachers/{uid}` doc) | Kevin (`ADMIN_EMAIL`), with the name, school, email and a link to the Admin panel. Reply goes to the teacher. |
| Kevin clicks **Approve** on the Admin panel (status changes to `approved`) | The teacher, with a "Sign in to CyberTeaches" button. Sent once; Reject and Remove send nothing. |

Mail is sent from Kevin's Gmail (kevinwellborn714@gmail.com) with a Gmail **app password** stored in Google Secret Manager
as `GMAIL_APP_PASSWORD`. The password is never in this repo.

## One-time setup (Kevin)

1. Gmail app password: sign in to Google as kevinwellborn714@gmail.com, turn on 2-Step Verification if it is off
   (myaccount.google.com/security), then open myaccount.google.com/apppasswords, type the name `CyberTeaches`, click
   Create, and copy the 16-letter password.
2. In Terminal, in `~/Documents/cyberteaches` (after pulling this change):

   ```sh
   cd functions && npm install && cd ..
   firebase functions:secrets:set GMAIL_APP_PASSWORD --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   # paste the 16-letter password when it asks
   firebase deploy --only functions --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   ```

   The first deploy turns on a few Google Cloud services and may ask how many days to keep container images: type `1`.

## Cost

A few emails a week is far inside the free monthly allowance for Cloud Functions and Secret Manager. Container image
storage for the functions is a few cents at most. Gmail allows about 500 emails a day from a personal account.

## Test

- `node functions/test.js` checks the email text.
- Emulator: `firebase emulators:exec --only functions,firestore --project demo-cyberteaches "node your-script.js"`.
  In the emulator nothing is sent; each email is printed to the log as `EMAIL (emulator, not sent)`.
