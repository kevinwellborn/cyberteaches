# Teacher access emails

Four emails from three Cloud Functions in `index.js` (email text in `emails.js`):

| When | Who gets the email |
| --- | --- |
| A teacher sends "Request teacher access" (a new `teachers/{uid}` doc) | Kevin (`ADMIN_EMAIL`), with the name, school, school website, email, the school checks below, and a link to the Admin panel. Reply goes to the teacher. |
| Right after the request | The teacher: "We got your request, and we approve it once we verify your application." |
| Kevin clicks **Approve** on the Admin panel (status changes to `approved`) | The teacher, with a "Sign in to CyberTeaches" button. Sent once; Reject and Remove send nothing. |
| Someone sends the CTE pilot form (`/cte/#pilot`) or the contact form (`/about/#contact`); both add a `pilotRequests` doc (`pilotRequestAlert`) | Kevin, with every field from the form and a link to the Admin panel. Reply goes to the sender. No "we got it" email: these forms need no sign-in, so the address is unchecked. At most 40 a day (`mailUsage/pilot_<date>`); every entry still shows on the Admin panel. |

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

# Help chat ("Ask CyberTeaches")

A **Help** bubble in the bottom-right corner of every page (not on Quiz Battle game screens; a small round icon on the
Rover, Python Quest and AP Cyber Classroom game pages). Visitors ask questions about the site and get short answers.

| Part | File |
| --- | --- |
| Bubble and chat window | `assets/help/chat.js`, `assets/help/chat.css` (loaded by `assets/site-nav.js`; bump `?v=` there when they change) |
| What the chat knows | `assets/help/site-guide.md`: plain words, edit it any time. The function reads the live copy from cyberteaches.com, so a change is used about 10 minutes after GitHub Pages publishes it. No redeploy. |
| Rules, limits, prices | `functions/help.js` (`RULES`, `LIMITS`, `PRICE`, `MODEL`) |
| The function | `helpChat` in `functions/index.js` |

Model: Claude Haiku 5.5 (`claude-haiku-5-5`), Anthropic's small fast model: $0.10 per million input tokens and $0.50 per
million output tokens (December 2026). One answer is about 3,000 tokens in and 300 out, so about **$0.0005** (1,000
questions is about 50 cents).

## Protections

- **Key hidden**: the Anthropic API key is in Secret Manager as `ANTHROPIC_API_KEY`. It is never in the page or this repo.
- **Only about CyberTeaches**: the rules tell it to answer only from the site guide, to decline everything else, never to
  give puzzle, quiz or exam answers, and to ignore messages that try to change its rules. It has no tools: it can't
  read or change accounts, classes or anything on the site. Answers are shown as plain text; only site links become links.
- **Limits** (in `help.js`): questions under 500 characters; 5 questions a minute and 30 a day per visitor; 60 a minute
  and 400 a day per internet address (a whole school can share one); 1,500 a day for the whole site; and a **hard cap of
  $15 a month** shared by every AI feature (help chat and learnHelp). When the cap is reached they say they are resting until the 1st of next month.
- **Only our site**: the function refuses requests from other websites.
- **No personal information**: email addresses and phone numbers are removed before anything goes to the AI.
  Questions and answers are never saved or logged. Firestore keeps only counters: `helpLimits` (scrambled visitor codes,
  never IP addresses) and `helpUsage/{YYYY-MM}` and `helpUsage/{YYYY-MM-DD}` (questions and cost in millionths of a dollar).
  No browser can read or write these collections (the rules have no match for them, so Firestore refuses).
- Optional: in the Firebase console, Firestore, TTL policies, add `helpLimits` with field `expireAt` so old counters
  delete themselves after 2 days.

## One-time setup (Kevin)

1. Make an Anthropic API key: go to platform.claude.com, sign in (or make an account), add a payment method and a small
   amount of credit, then Settings, Limits: set a **monthly spend limit of $20** as a second safety net (a little above the $15 cap in help.js).
   Then API keys, Create key, name it `cyberteaches-help-chat`, copy it.
2. In Terminal, in `~/Documents/cyberteaches`:

   ```sh
   git checkout main && git pull
   cd functions && npm install && cd ..
   firebase functions:secrets:set ANTHROPIC_API_KEY --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   # paste the key when it asks (it doesn't show while you paste)
   firebase deploy --only functions --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
   ```

   No rules deploy is needed.

## Check spending

Firebase console, Firestore, `helpUsage`: `costMicros` 500000 means $0.50. The Anthropic console (Usage) shows the same.

## Test

- `node functions/test.js` checks the message cleaning, redaction and cost math.
- Emulator: put `ANTHROPIC_API_KEY=...` in `functions/.secret.local`. To test without spending, add
  `ANTHROPIC_BASE_URL=http://127.0.0.1:9911` (a fake API) and `HELP_GUIDE_URL=http://127.0.0.1:8090/assets/help/site-guide.md`
  to `functions/.env.local` (both files are ignored by git). In the page, run
  `localStorage.setItem('cyberteaches:helpEndpoint','http://127.0.0.1:5001/demo-cyberteaches/us-central1/helpChat')`.

# AI learning helpers (learnHelp)

One Cloud Function, `learnHelp`, runs the AI helpers for students and teachers. It uses the same Anthropic key
(`ANTHROPIC_API_KEY`), the same model (Claude Haiku 5.5) and the **same monthly cap** as the help chat: every AI feature
together stops at `monthlyDollars` in `help.js`.

| Helper | Where | What the browser sends |
| --- | --- | --- |
| `frq`: feedback on free-response answers | Score report of AP Cybersecurity Exams 1 + 2, AP CSP exam, AP CSA Exams 1 + 2 ("Get AI feedback" under each part) | exam, part, the student's answer |
| `hint`: one hint (never the answer) on a Rover or Python Quest puzzle | "🤖 Ask the AI coach" under the hint on every Rover puzzle (not duel, race or drive) and every Python Quest level (not duels or story stops). 20-second cooldown between hints. | course, puzzle number or level id, the student's program and what happened on the last run. Limits: 3 a minute, 40 a day per student, 6,000 a day for the site. |
| `ell`: "Explain in my language" for English learners: the puzzle goal and key words explained in the home language (21 languages), never the solution | Under the AI coach on every Rover puzzle and Python Quest level (same places as `hint`). The chosen language is remembered in the browser. | course, puzzle number or level id, language code. Nothing the student wrote. Answers are kept in Firestore `learnCache` (keyed by puzzle data + language), so each puzzle and language is paid for once. Limits: 4 a minute, 40 a day per student, 3,000 a day for the site. |
| `teacher`: teacher helper, extra practice questions with an answer key or a sub plan for one Rover or Python Quest lesson | Teacher Dashboard, "🤖 Teacher helper (AI)" panel under Answer key (`academy/teacher-helper.js`), with Copy and Print | the teacher's sign-in token, course, lesson, level, practice or sub plan, an optional note (300 characters). Only approved teachers (`teachers/{uid}.status == "approved"`) or Kevin. Limits: 5 a minute, 30 a day per teacher, 600 a day for the site. |
| `written`: grading the written answers (Part 4) of the Rover and Python review quizzes | Teacher Dashboard: the ✍️ button in each quiz score cell opens the grading panel (`academy/written-grading.js`) | the teacher's sign-in token, class code, student, quiz. Only that class's teacher (or Kevin) can use it. The function reads the student's answers itself and saves `review.uN.written = {scores, max, fb, why, by}` on the student's records. |

| Part | File |
| --- | --- |
| Buttons and results in the page | `assets/ai/ai.js`, `assets/ai/ai.css` (`var ON` turns them on; try early with `?ai=1`) |
| Each helper's rules, limits and checks | `functions/learn.js` (`TOOLS`) |
| Written questions | `REVIEW.quizOpen` in each review's `data.js` (question, sentence starter, scoring points, sample). Build `assets/ai/reviews.json` with `node tools/ai/build-reviews.js` after a change (`--check` tells you if it is out of date). Students see Part 4 only while the AI helpers are on. |
| Question data the function reads | `assets/ai/frq.json`, built by `node tools/ai/build-frq.js` from the exam data files. Run it again after changing a free-response question, scoring point or sample (`--check` tells you if it is out of date). The function reads the live copy from cyberteaches.com (10-minute cache), so no redeploy is needed. |
| Puzzle data for hints | `assets/ai/rover.json` + `assets/ai/python.json`, built by `node tools/ai/build-puzzles.js` from `academy/course.js` and the Python Quest levels. The AI Olympiad self-study exercises (course `aiolympiad`, every Python exercise in `ai-olympiad/` Units 1 to 11, keyed `2-5a` = Unit 2, Exercise 5a) are in `assets/ai/aiolympiad.json`, built by the same script. Run it again after changing a puzzle (`--check` tells you if it is out of date). |

## Protections

- **Can't be used for anything else**: the browser sends only which question it is and the answer. The question,
  sources, scoring points and sample come from `assets/ai/frq.json` on our site, so nobody can send their own prompt.
- **Feedback, not answers**: it says which scoring points the answer earns and gives one hint for the next step. (These
  exams already show the sample answer on the score report.) The student decides the final score; the AI can be wrong.
- **Limits**: 4 a minute and 25 a day per browser, 1,500 a day for the site, plus the shared school-address limits and
  the monthly cap. Answers up to 6,000 characters.
- **Privacy**: email addresses and phone numbers are removed before anything goes to the AI. Answers and feedback are
  never saved or logged. Firestore keeps only counters: `helpLimits/frq_...` and, in `helpUsage`, `frq` (how many) and
  `frqCostMicros` (its share of `costMicros`).

## Written answers (Part 4 of the review quizzes)

- Students write 2 short answers (3 points each) with a sentence starter. Part 4 is scored on its own, so the quiz stays out
  of 100. Answers are turned in with the rest of the quiz.
- On the Teacher Dashboard, a ✍️ button appears in the quiz score cell. **Grade with AI** scores one student, **Grade all
  not graded** does the whole class one by one. Each point gets a ✓ or ✗ with a short reason, plus one or two sentences of
  feedback for the student. The teacher changes any score and presses **Save my scores** (then the chip has no "AI" tag).
- Students see their Part 4 score and feedback on the quiz page after the teacher publishes that quiz's answers (the same
  🔑 button as now). A redo turn-in clears the old written grade.
- Limits for a teacher: 40 students a minute, 600 a day. About $0.0003 a student.

## Turn on (Kevin)

The same deploy as the help chat turns it on: `firebase deploy --only functions ...` (see "One-time setup" above).
Then set `var ON = true` in `assets/ai/ai.js`.

## Test

- `node functions/test.js` checks the question lookup, the prompt and the result checks.
- Emulator: as for the help chat, and add `LEARN_DATA_BASE=http://127.0.0.1:8090/assets/ai/` to `functions/.env.local`.
  In the page, run `localStorage.setItem('cyberteaches:aiEndpoint','http://127.0.0.1:5001/demo-cyberteaches/us-central1/learnHelp')`
  and open the exam with `?ai=1`.

## Student logins (no stored passwords)

`studentLogin` sets a new password for a teacher-made student login, or removes one, on the server. The site no longer keeps student passwords: the teacher sees a new password once on the Teacher Dashboard (to print cards), and "New password" makes another. Only the class's teacher (or the admin) can call it, and only for that class's `@students.cyberteaches.com` accounts.

It also removes passwords that older versions saved in `classes/{code}/logins`: for one class when its teacher opens Student logins, and for every class the first time the admin opens the Teacher Dashboard.

Turn it on, in this order (before the site change goes live):

1. `firebase deploy --only functions --project cyberteaches-c7316 --account kevinwellborn714@gmail.com`
2. `firebase deploy --only firestore:rules --project cyberteaches-c7316 --account kevinwellborn714@gmail.com` (the rules now refuse a `password` field on logins)
3. Merge the site change, then open the Teacher Dashboard once as the admin.

## AI helpers switch per class

`classes/{code}.aiOff = true` (the "AI helpers for this class" box on the Teacher Dashboard) hides every AI helper and the help chat for students in that class, and `learnHelp` refuses AI grading for that class. No deploy is needed for the switch itself; the grading check ships with the functions deploy above.

## Final exams graded on the server (`gradeFinal`)

The AP Cybersecurity Classroom Edition Semester 1 Final (`#F1`, review key `ucyf1`) has no answers on the page. Part A is
graded by `gradeFinal` (no AI): the page saves the student's answers (`review.ucyf1.answers.mc`, `answers.kv = 2`), then sends
`{idToken, exam: 'cyf1'}`; the function grades that try once and writes `score`, `missed`, `best`, `graded` on `users/{uid}`
and the class roster row. The class's teacher can send `{idToken, exam, code}` to score every turned-in try that is still
unscored. At most 3 graded tries per student a day (`finalLimits/`, no client access).
Part B's scoring points are not in `assets/ai/reviews.json` either: `learnHelp` (tool `written`) merges them from the key.
The key is `functions/final-keys/cyf1.enc.json` (encrypted with the answer-key secret, read from Firestore
`config/answerKey.secret`), written by `node tools/apcyber/final-build.js`. A changed key needs a functions deploy.

## Family Edition plan with Stripe (`familyCheckout`, `familyPortal`, `stripeWebhook`)
Parents buy the yearly Family plan ($79 a year, $59 the first year at launch) for the Family Edition courses
(academy/family/). Code: `functions/family.js`. The price is set in code (`PRICE_CENTS`, `LAUNCH_OFF_CENTS`,
`LAUNCH`), so no product has to be made in Stripe by hand; the launch coupon `FAMILY-LAUNCH-59` is created the first
time someone checks out. `families/{uid}.plan` is written only by the webhook (firestore.rules stop the browser).

### One-time setup (Kevin), test mode first
1. Stripe dashboard (test mode on): Developers > API keys > copy the **Secret key** (`sk_test_...`).
2. Firebase console > Authentication > Sign-in method: turn on **Email/Password** (parents without Google use it).
3. In Terminal, in ~/Documents/cyberteaches:
   `firebase functions:secrets:set STRIPE_SECRET_KEY --project cyberteaches-c7316 --account kevinwellborn714@gmail.com` (paste the key)
4. Deploy rules first, then the functions:
   `firebase deploy --only firestore:rules --project cyberteaches-c7316 --account kevinwellborn714@gmail.com`
   `firebase deploy --only functions:familyCheckout,functions:familyPortal,functions:stripeWebhook,functions:learnHelp --project cyberteaches-c7316 --account kevinwellborn714@gmail.com`
   (`stripeWebhook` needs the next secret; the first deploy asks for it, or set a placeholder and redo step 5.)
5. Stripe > Developers > Webhooks > Add endpoint: URL `https://us-central1-cyberteaches-c7316.cloudfunctions.net/stripeWebhook`,
   events `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`,
   `customer.subscription.deleted`, `invoice.paid`. Copy its **Signing secret** (`whsec_...`), then
   `firebase functions:secrets:set STRIPE_WEBHOOK_SECRET ...` and deploy `functions:stripeWebhook` again.
6. Stripe > Settings > Billing > Customer portal: turn it on (cancel at period end, update card, invoices).
7. Test with card 4242 4242 4242 4242 on /academy/family/. The plan should show as active within a few seconds.

### Going live (after the LLC, EIN and business bank account)
Switch Stripe to live mode, repeat steps 1, 3, 5 and 6 with the live keys, add the refund and Family plan words to
/terms/ and /privacy/, then remove `<meta name="robots" content="noindex">` from tools/family/hub.html and
tools/family/build-rover.js and tools/family/build-python.js, rebuild (`node tools/family/build-rover.js`,
`node tools/family/build-python.js`) and link the parent page from the site.

### Python Quest Family Edition
academy/family/python/ (built by `node tools/family/build-python.js` from academy/python/; levels from
`tools/family/python-gen.js`). It uses the same plan and child profiles; progress is saved in
`families/{uid}/kids/{kid}.cp.pyfam.<level>` (already allowed by the rules, no rules deploy). The AI coach uses
assets/ai/pythonfam.json (course `pythonfam`), which needs one `learnHelp` redeploy:
`firebase deploy --only functions:learnHelp --project cyberteaches-c7316 --account kevinwellborn714@gmail.com`.
Until then the coach answers "does not know this puzzle yet" on Family levels; nothing else breaks.

### Test
`node functions/family-test.js` (fake Stripe and Firestore). The whole parent flow was also run in the Firebase
emulators: on localhost, `localStorage.setItem('ctfam:emu','1')` makes academy/family/family.js use them.

# Family Dashboard (academy/family/)

Parents register a family (up to 4 children, which courses interest them), confirm their email, and are approved
automatically (`familyKid` action `approve`, in `family-kids.js`). Then they make a username and password for each child
(`familyKid` create / reset / remove). Children sign in with the family code + username + password; their accounts carry
the claims `{fam, kid}` so `firestore.rules` let them read and save only their own progress. AI Olympiad Units 2 to 11
open for a signed-in family child (`academy/family/track.js`). Kevin sees every family, can change the number of child
logins (up to 6) or turn a family off on the Admin panel (Family access). `familyAccessEmails` emails Kevin about each new
family and the parent when they are approved. Free access ends `FREE_UNTIL` (2027-06-30), shown only: nothing locks or charges.

Deploy (in `~/Documents/cyberteaches`, before merging the pull request):

```sh
git checkout main && git pull && git checkout family-dashboard
firebase deploy --only firestore:rules --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
firebase deploy --only functions:familyKid,functions:familyAccessEmails --project cyberteaches-c7316 --account kevinwellborn714@gmail.com
```

Firebase console > Authentication > Sign-in method: Email/Password must be on (parents and child logins use it).
