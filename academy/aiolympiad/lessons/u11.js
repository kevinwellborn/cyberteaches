// AI Olympiad Classroom Edition · Unit 11: Mock Exams (advanced level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js. Contest-style practice that mixes every unit: a Round 1 non-coding mock, a Round 1 coding
// mock (also as a Colab notebook, notebooks/unit11-lesson2.ipynb), a harder Round 2-style mock, and a final review.
// Format facts follow the 2027 USA-NA-AIO page (usaaio.org): Part 1 is 60 minutes, 20 problems, 5-option multiple choice
// or 000-999 fill-ins, 7.5 points right, 0 wrong, 1.5 blank; Part 2 is 75 minutes of coding in Colab on CPUs.
(function(AIO){

const NB = 'https://colab.research.google.com/github/kevinwellborn/cyberteaches/blob/main/academy/aiolympiad/notebooks/unit11-lesson2.ipynb';
const CANCER = 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n';
const PEOPLE = 'import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({"name": ["Ana", "Ben", "Cy", "Dee", "Eli", "Fay", "Gus"],\n                   "age": [25, np.nan, 41, 33, np.nan, 29, 52],\n                   "score": [88, 92, 75, 80, 95, 70, 85]})\n';
const LEAK = (fit) => CANCER + 'from sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\n' + fit + 'model = LogisticRegression(max_iter=5000).fit(scaler.transform(X_train), y_train)\nprint(model.score(scaler.transform(X_test), y_test))\n';
const SUBMIT = (line) => CANCER + 'from sklearn.ensemble import RandomForestClassifier\nimport numpy as np\n\nmodel = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\n# The task says: submit an array of 0/1 labels for X_test\n' + line + 'print(submission[:10], len(submission))\n';
const LOGREG = (grad) => 'import numpy as np\nfrom sklearn.datasets import make_classification\n\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, random_state=1)\nX = (X - X.mean(axis=0)) / X.std(axis=0)\nw, b, lr = np.zeros(5), 0.0, 0.5\nfor step in range(500):\n    p = 1 / (1 + np.exp(-(X @ w + b)))\n' + grad + '    w -= lr * dw\n    b -= lr * db\nacc = ((X @ w + b > 0).astype(int) == y).mean()\nprint(acc)\n';
const ACC = (upd) => 'import numpy as np\n\n# fit y = 2x with gradient descent on the mean squared error\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = 2 * x\nw, lr, grad = 0.0, 0.02, 0.0\nfor step in range(200):\n' + upd + '    w -= lr * grad\nprint(round(w, 4))\n';

AIO.lesson({
  id: '11.1', title: 'Mock Round 1: Non-Coding', tagline: 'A timed, mixed set of contest-style problems with Round 1 scoring',
  goal: 'Know the format and scoring of Round 1 Part 1, decide when to guess and when to leave a blank, and solve mixed hand-calculation and concept problems from every unit under time pressure.',
  learn: [
    { h: 'The format of Part 1', html: `<p>Round 1 has two parts. <b>Part 1</b> is non-coding: <b>60 minutes</b> for <b>20 problems</b>, taken in the contest app with lockdown on. Each problem is either <b>multiple choice with five options</b> or a <b>fill-in</b> whose answer is a whole number from <b>000 to 999</b>, typed with three digits.</p>
      <p>Scoring: <b>7.5 points</b> for a right answer, <b>0</b> for a wrong one, and <b>1.5</b> for a blank, out of 150. Check the official <a href="https://www.usaaio.org/2027-usa-na-aio" target="_blank" rel="noopener">USAAIO rules page</a> for the current details.</p>` },
    { h: 'To guess or to leave it blank?', html: `<p>A blank is worth 1.5 points. A pure guess among 5 options is right 1 time in 5, so it is worth 7.5 ÷ 5 = 1.5 points on average: the same as a blank. But if you can <b>rule out even one option</b>, a guess among the other 4 is worth 7.5 ÷ 4 ≈ 1.9 points, more than the blank. So:</p>
      <ul><li>No idea at all: leaving it blank is just as good, and less risky.</li><li>Ruled out one or more options: guess.</li><li>Fill-in answers cannot be guessed, so a blank beats a wild number.</li></ul>
      <p>Timing: 60 minutes for 20 problems is 3 minutes each. Do a first pass for the quick ones, mark the rest, and come back.</p>`,
      run: 'right, wrong, blank = 14, 3, 3\nprint("score:", right * 7.5 + wrong * 0 + blank * 1.5)\nprint("value of a pure guess:", 7.5 / 5, " after ruling out one:", round(7.5 / 4, 2))' },
    { h: 'How to use this mock', html: `<p>The 12 challenges below are Round 1-style problems from every unit: metrics, calculus, regularization, trees, networks, convolutions, attention and probability. Your teacher may add 8 paper problems to make a full 20-problem, 60-minute mock.</p>
      <p>Work on paper first, as on contest day, then type your answer. For fill-ins, the course accepts the number with or without leading zeros.</p>`,
      tip: 'After the mock, redo every problem you missed without a time limit, and write down which unit it came from. That list is your review plan.' }
  ],
  vocab: [['Part 1', 'the non-coding half of Round 1: 20 problems in 60 minutes', 'Parte 1'],
    ['fill-in', 'an answer typed as three digits from 000 to 999', 'respuesta numérica'],
    ['expected value', 'the average points a choice earns over many tries', 'valor esperado'],
    ['elimination', 'ruling out options you know are wrong', 'eliminación'],
    ['first pass', 'solving the quick problems first and marking the rest', 'primera pasada']],
  frames: ['I left this blank because ___.', 'I guessed because I could rule out ___.', 'This problem came from Unit ___.'],
  recap: 'Part 1 is 20 problems in 60 minutes: five-option multiple choice or 000–999 fill-ins, scored 7.5 right, 0 wrong, 1.5 blank. A blind guess is worth the same as a blank, so guess only after ruling something out. Budget 3 minutes a problem and make a first pass for the quick ones.',
  challenges: [
    { t: 'mc', q: 'A model scores 99% on its training data and 70% on test data. What is the most likely problem?', a: ['Overfitting', 'Underfitting', 'The learning rate is too small', 'The test set is too large', 'The classes are perfectly balanced'], c: 0,
      why: 'A big gap between training and test scores means the model memorized the training data. (Unit 4)' },
    { t: 'type', q: 'A classifier has 40 true positives, 10 false positives and 20 false negatives. What is its recall × 1000, rounded to a whole number?', ans: ['667', '0667'], ph: '000 to 999', why: 'Recall = TP ÷ (TP + FN) = 40 ÷ 60 ≈ 0.667, so 667. (Unit 3)' },
    { t: 'mc', q: 'Which method is <b>unsupervised</b>?', a: ['k-means clustering', 'Logistic regression', 'A random forest classifier', 'Linear regression', 'A support vector machine'], c: 0,
      why: 'k-means finds groups without labels. The others all learn from labeled examples. (Unit 5)' },
    { t: 'type', q: 'f(x) = x³ − 4x. What is f′(3)?', ans: ['23', '023'], ph: '000 to 999', why: 'f′(x) = 3x² − 4, so f′(3) = 27 − 4 = 23, entered as 023. (Unit 3)' },
    { t: 'mc', q: 'Compared with Ridge (L2), what does Lasso (L1) regularization tend to do?', a: ['Set some weights exactly to zero', 'Make every weight larger', 'Remove the bias term', 'Turn regression into classification', 'Add more features'], c: 0,
      why: 'The L1 penalty pushes small weights all the way to 0, which also selects features. (Unit 5)' },
    { t: 'type', q: 'A tree node holds 2 examples of class A and 8 of class B. What is its Gini impurity × 1000?', ans: ['320', '0320'], ph: '000 to 999', why: '1 − (0.2² + 0.8²) = 1 − (0.04 + 0.64) = 0.32, so 320. (Unit 6)' },
    { t: 'order', q: 'Put the steps of 5-fold cross-validation in order.',
      items: ['Split the training data into 5 folds', 'Train on 4 of the folds', 'Score the model on the fold that was left out', 'Repeat so every fold is left out once, then average the 5 scores'],
      why: 'Every example is used for validation exactly once. (Unit 5)' },
    { t: 'type', q: 'A network has 10 inputs, one hidden layer of 20 neurons and 5 outputs, with biases. How many parameters does it have?', ans: ['325', '0325'], ph: '000 to 999', why: '(10 × 20 + 20) + (20 × 5 + 5) = 220 + 105 = 325. (Unit 7)' },
    { t: 'type', q: 'A 32 × 32 image goes through a 5 × 5 convolution with no padding and stride 1. What is the output width?', ans: ['28', '028'], ph: '000 to 999', why: '32 − 5 + 1 = 28, entered as 028. (Unit 9)' },
    { t: 'mc', q: 'How does the number of attention scores in one head grow as the sequence gets longer?', a: ['With the square of the length', 'Linearly with the length', 'It stays the same', 'With the square root of the length', 'Exponentially with the length'], c: 0,
      why: 'Every token is scored against every token: n × n. Double the length, four times the scores. (Unit 10)' },
    { t: 'type', q: '1% of people have a condition. A test catches 90% of those who have it and wrongly flags 9% of those who do not. Someone tests positive. What is the probability they have the condition, × 1000, rounded?', ans: ['92', '092'], ph: '000 to 999', why: 'P(positive) = 0.9 × 0.01 + 0.09 × 0.99 = 0.0981. P(condition | positive) = 0.009 ÷ 0.0981 ≈ 0.0917, so 092. (Units 3 and 6)' },
    { t: 'type', q: 'On a 20-problem Part 1 you get 14 right, 3 wrong and leave 3 blank. What is your score?', ans: ['109.5', '109.50'], ph: 'points', why: '14 × 7.5 + 3 × 0 + 3 × 1.5 = 105 + 4.5 = 109.5 out of 150.' }
  ],
  teacher: { classwork: { D: [
    { q: 'How many points is a blank worth on Part 1?', a: ['1.5', '0', '7.5', '−1.5'], c: 0 },
    { q: 'When is guessing better than a blank on a five-option question?', a: ['After ruling out at least one option', 'Always', 'Never', 'Only on fill-ins'], c: 0 },
    { q: 'About how long should one Part 1 problem take?', a: ['3 minutes', '30 seconds', '10 minutes', '20 minutes'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '11.2', title: 'Mock Round 1: Coding', tagline: 'Contest-style coding tasks with pandas, scikit-learn and NumPy, the way Part 2 asks them',
  goal: 'Work through Part 2-style tasks: clean data, train a baseline, write a metric from scratch, avoid leakage, tune with cross-validation, write gradient descent, and submit predictions in the requested format.',
  learn: [
    { h: 'The format of Part 2', html: `<p><b>Part 2</b> is coding: <b>75 minutes</b>. You read the tasks and submit answers on the contest site, and you write and run code in <b>Google Colab</b>. All code must run on <b>CPUs</b>: GPUs are neither needed nor allowed in Round 1.</p>
      <p>The 7 coding challenges below are in the same style, and you can also do them in Colab, the way the contest works:</p>
      <p><a href="${NB}" target="_blank" rel="noopener" style="display:inline-block;padding:9px 14px;border-radius:10px;background:#334155;color:#fff;font-weight:700;text-decoration:none">Open the coding mock in Colab ↗</a></p>
      <p style="font-size:.9em">If the link is blocked, <a href="/academy/aiolympiad/notebooks/unit11-lesson2.ipynb" download>download the notebook</a> and use File → Upload notebook in Colab.</p>` },
    { h: 'A workflow that scores points', html: `<ol><li><b>Read every task first</b>, including how it is scored and what format the answer must be in.</li>
      <li><b>Get a simple baseline working and submitted</b> (for example, logistic regression or a random forest with default settings). A working answer beats a perfect one that is not finished.</li>
      <li><b>Improve</b> with scaling, tuning or a better model, checking on a validation split or with cross-validation, never on the test set.</li>
      <li>Set <code>random_state</code> so results repeat, and before time runs out use <b>Runtime → Restart and run all</b> to make sure your notebook works top to bottom.</li></ol>`,
      run: 'import time\nstart = time.time()\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\nbase = LogisticRegression(max_iter=5000).fit(X_train, y_train)\nprint("baseline accuracy:", round(base.score(X_test, y_test), 3), " time:", round(time.time() - start, 1), "s")' },
    { h: 'Habits that prevent lost points', html: `<ul><li>Print <code>.shape</code> whenever something breaks. Most errors are shape errors.</li><li>Fit scalers, encoders and imputers on the <b>training</b> data only, or use a pipeline.</li><li>Submit exactly what is asked: labels, not probabilities; the right length; the right order.</li><li>Keep a cell that recomputes your final answer from scratch, so you can trust it.</li></ul>`,
      tip: 'Time yourself: try to finish all seven coding challenges in 75 minutes.' }
  ],
  vocab: [['Part 2', 'the coding half of Round 1: 75 minutes in Colab on CPUs', 'Parte 2'],
    ['baseline', 'a simple first model that gives a score to beat', 'modelo base'],
    ['data leakage', 'information from the test set sneaking into training', 'fuga de datos'],
    ['pipeline', 'chains preprocessing and a model so each is fit only on training data', 'pipeline (flujo)'],
    ['submission format', 'exactly what the task asks you to hand in', 'formato de entrega']],
  frames: ['My baseline is ___ with a score of ___.', 'I avoided leakage by ___.', 'The task asks me to submit ___.'],
  recap: 'Part 2 is 75 minutes of coding in Colab on CPUs. Read every task, submit a baseline early, then improve using validation, never the test set. Fit preprocessing on training data only, submit exactly the requested format, set random_state, and restart and run all before time is up.',
  challenges: [
    { t: 'code', title: 'Task 1: clean the ages', q: 'Fill the missing ages with the <b>median</b> age, then store how many people are <b>older than 30</b> in <code>n_older</code>.',
      start: PEOPLE + '\ndf["age"] = df["age"]   # fill the missing values with the median\nn_older = 0\nprint(df)\nprint(n_older)\n',
      test: 'assert df["age"].isna().sum() == 0, "There are still missing ages. Use df[\'age\'].fillna(df[\'age\'].median())"\nassert df["age"].tolist()[1] == 33.0, f"The median age is 33, but the first missing value became {df[\'age\'].tolist()[1]}"\nassert n_older == 5, f"n_older is {n_older}. Count (df[\'age\'] > 30)"',
      hint: 'df["age"] = df["age"].fillna(df["age"].median())\nn_older = int((df["age"] > 30).sum())', sol: PEOPLE + '\ndf["age"] = df["age"].fillna(df["age"].median())\nn_older = int((df["age"] > 30).sum())\nprint(df)\nprint(n_older)',
      why: 'The known ages 25, 29, 33, 41 and 52 have median 33. After filling, Ben and Eli are 33 too, so 5 people are over 30. (Unit 2)' },
    { t: 'code', title: 'Task 2: a quick baseline', q: 'Train <code>LogisticRegression(max_iter=5000)</code> on the training data and store its <b>test</b> accuracy in <code>acc</code>. It must be above 0.93.',
      start: CANCER + 'from sklearn.linear_model import LogisticRegression\n\nmodel = None   # create and fit the model\nacc = 0\nprint(acc)\n',
      test: 'from sklearn.linear_model import LogisticRegression\nassert isinstance(model, LogisticRegression), "model should be a fitted LogisticRegression"\nassert abs(acc - model.score(X_test, y_test)) < 1e-12, "Store model.score(X_test, y_test) in acc"\nassert acc > 0.93, f"acc is {acc}"',
      hint: 'model = LogisticRegression(max_iter=5000).fit(X_train, y_train)\nacc = model.score(X_test, y_test)', sol: CANCER + 'from sklearn.linear_model import LogisticRegression\n\nmodel = LogisticRegression(max_iter=5000).fit(X_train, y_train)\nacc = model.score(X_test, y_test)\nprint(acc)',
      why: 'Two lines give a strong baseline. On contest day, submit something like this first, then improve. (Unit 4)' },
    { t: 'code', title: 'Task 3: F1 from scratch', q: 'Write <code>f1(y_true, y_pred)</code> without scikit-learn: F1 = 2 · precision · recall ÷ (precision + recall), with class 1 as positive.',
      start: 'import numpy as np\n\ndef f1(y_true, y_pred):\n    y_true, y_pred = np.asarray(y_true), np.asarray(y_pred)\n    tp = np.sum((y_true == 1) & (y_pred == 1))\n    fp = np.sum((y_true == 0) & (y_pred == 1))\n    fn = np.sum((y_true == 1) & (y_pred == 0))\n    return 0   # replace\n\nprint(f1([1, 1, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0]))\n',
      test: 'from sklearn.metrics import f1_score\nimport numpy as np\nfor seed in range(3):\n    r = np.random.default_rng(seed)\n    a, b = r.integers(0, 2, 50), r.integers(0, 2, 50)\n    assert abs(f1(a, b) - f1_score(a, b)) < 1e-9, f"f1 gives {f1(a, b):.4f} but the answer is {f1_score(a, b):.4f}"',
      hint: 'precision = tp / (tp + fp); recall = tp / (tp + fn)\n    return 2 * precision * recall / (precision + recall)', sol: 'import numpy as np\n\ndef f1(y_true, y_pred):\n    y_true, y_pred = np.asarray(y_true), np.asarray(y_pred)\n    tp = np.sum((y_true == 1) & (y_pred == 1))\n    fp = np.sum((y_true == 0) & (y_pred == 1))\n    fn = np.sum((y_true == 1) & (y_pred == 0))\n    precision = tp / (tp + fp)\n    recall = tp / (tp + fn)\n    return 2 * precision * recall / (precision + recall)\n\nprint(f1([1, 1, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0]))',
      why: 'Contest tasks sometimes ask for a metric the library does not have, or forbid the library. Checking your version against scikit-learn on random data is a quick way to trust it. (Unit 3)' },
    { t: 'code', title: 'Task 4: a leak in the scaler', q: 'This code fits the scaler on <b>all</b> of X, so test-set information leaks into training. Fix the bug so the scaler is fit on <code>X_train</code> only.',
      start: LEAK('scaler = StandardScaler().fit(X)\n'),
      test: 'import numpy as np\nassert np.allclose(scaler.mean_, X_train.mean(axis=0)), "The scaler should be fit on X_train only"',
      hint: 'scaler = StandardScaler().fit(X_train)', sol: LEAK('scaler = StandardScaler().fit(X_train)\n'),
      why: 'Leakage can make your validation score look better than it really is. A pipeline, make_pipeline(StandardScaler(), model), avoids it automatically. (Unit 5)' },
    { t: 'code', title: 'Task 5: pick k with cross-validation', q: 'For k in [1, 3, 5, 7, 9], compute the mean 5-fold cross-validation accuracy of <code>make_pipeline(StandardScaler(), KNeighborsClassifier(k))</code> on the <b>training</b> data. Store the best k in <code>best_k</code>.',
      start: CANCER + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\n\nscores = {}\nfor k in [1, 3, 5, 7, 9]:\n    pass   # scores[k] = mean CV accuracy\nbest_k = 1\nprint(scores, best_k)\n',
      test: 'from sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nref = {k: cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(k)), X_train, y_train, cv=5).mean() for k in [1, 3, 5, 7, 9]}\nassert len(scores) == 5, "Fill scores for all five values of k"\nassert best_k == max(ref, key=ref.get), f"best_k is {best_k}, but the best mean CV score is at k = {max(ref, key=ref.get)}"',
      hint: 'scores[k] = cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(k)), X_train, y_train, cv=5).mean()\nbest_k = max(scores, key=scores.get)', sol: CANCER + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\n\nscores = {}\nfor k in [1, 3, 5, 7, 9]:\n    scores[k] = cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(k)), X_train, y_train, cv=5).mean()\nbest_k = max(scores, key=scores.get)\nprint(scores, best_k)',
      why: 'Tuning on cross-validation keeps the test set untouched for the final check. max(d, key=d.get) returns the key with the biggest value. (Unit 5)' },
    { t: 'code', title: 'Task 6: logistic regression by hand', q: 'The task forbids scikit-learn models. Fill in the gradients of the average cross-entropy loss: <code>dw = X.T @ (p − y) / n</code> and <code>db = mean(p − y)</code>. Training accuracy must reach 0.85.',
      start: LOGREG('    dw = np.zeros(5)   # replace\n    db = 0.0           # replace\n'),
      test: 'assert acc > 0.85, f"acc is {acc}. Use dw = X.T @ (p - y) / len(y) and db = np.mean(p - y)"',
      hint: 'dw = X.T @ (p - y) / len(y)\n    db = np.mean(p - y)', sol: LOGREG('    dw = X.T @ (p - y) / len(y)\n    db = np.mean(p - y)\n'),
      why: 'This is Unit 7\'s gradient again. Standardizing X first keeps gradient descent fast and stable.' },
    { t: 'code', title: 'Task 7: wrong submission format', q: 'The task asks for an array of <b>0/1 labels</b>, but this code submits probabilities. Fix the bug.',
      start: SUBMIT('submission = model.predict_proba(X_test)[:, 1]\n'),
      test: 'import numpy as np\nsub = np.asarray(submission)\nassert len(sub) == len(X_test), "There should be one label per test example"\nassert set(np.unique(sub)) <= {0, 1}, f"The submission has values like {sub[:3]}. Submit labels with model.predict(X_test)"',
      hint: 'submission = model.predict(X_test)', sol: SUBMIT('submission = model.predict(X_test)\n'),
      why: 'A great model scores nothing if the answer has the wrong format. Read the submission instructions twice.' },
    { t: 'mc', q: 'Where and how does Round 1 Part 2 run?', a: ['In Google Colab, on CPUs only', 'On your own laptop with any software', 'In Colab with a required GPU', 'On paper', 'In a chatbot'], c: 0,
      why: 'Round 1 code must run on CPUs, so keep models small enough to train in minutes.' },
    { t: 'order', q: 'Put a strong Part 2 workflow in order.',
      items: ['Read every task and how it is scored', 'Get a simple baseline working and submitted', 'Improve the model, checking on validation data', 'Restart and run all cells before time is up'],
      why: 'Baseline first, then improvements. The final run-all catches cells that only worked because of an old variable.' },
    { t: 'mc', q: 'A cell fails with "shapes (100,30) and (20,) not aligned". What should you do first?', a: ['Print the shapes of the arrays in that line', 'Restart Colab and hope', 'Switch to a different model', 'Delete the cell', 'Lower the learning rate'], c: 0,
      why: 'Shape errors are fixed by looking at shapes. Here 30 features meet 20 weights.' },
    { t: 'type', q: '<code>train_test_split</code> with <code>test_size=0.2</code> on 569 rows. How many rows go to the test set? (scikit-learn rounds the test size up.)', ans: ['114'], ph: 'a whole number', why: '0.2 × 569 = 113.8, rounded up to 114. The training set gets the other 455.' },
    { t: 'multi', q: 'Which habits protect your Part 2 score? Choose all that apply.', a: ['Set random_state so results repeat', 'Restart and run all before submitting', 'Fit preprocessing on training data only', 'Tune hyperparameters on the test set', 'Submit probabilities when labels are asked for'], c: [0, 1, 2],
      why: 'Tuning on the test set overstates your score, and the wrong format can score zero.' }
  ],
  teacher: { classwork: { D: [
    { q: 'How long is Round 1 Part 2?', a: ['75 minutes', '60 minutes', '30 minutes', '3 hours'], c: 0 },
    { q: 'What should you submit first on a coding task?', a: ['A simple working baseline', 'Nothing until it is perfect', 'Random guesses', 'The training data'], c: 0 },
    { q: 'What causes leakage in Task 4?', a: ['Fitting the scaler on all the data', 'Using logistic regression', 'Using random_state', 'Using a test set'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '11.3', title: 'Mock Round 2', tagline: 'Harder mixed problems on deep learning, the kind that appear after Round 1',
  goal: 'Solve harder Round 2-style problems: softmax and cross-entropy gradients, convolution and attention parameter counts, debugging training, learning-rate schedules and early stopping, and judge when a task needs a GPU.',
  learn: [
    { h: 'What Round 2 is', html: `<p><b>Round 2</b> is by invitation, based on Round 1 results, and takes place in spring. The USAAIO page says its format is the same as Round 1 except that <b>some problems may need GPUs</b> (through Colab), and it covers <b>all</b> syllabus topics. Top students go on to the summer camp, where Team USA is chosen.</p>
      <p>Expect deeper questions on neural networks, PyTorch, vision and language, and longer coding tasks. Check the <a href="https://www.usaaio.org/2027-usa-na-aio" target="_blank" rel="noopener">official page</a> for current details.</p>` },
    { h: 'A key result: softmax plus cross-entropy', html: `<p>Many Round 2 questions lean on one clean result. For logits z, softmax probabilities p and a true class y, the gradient of the cross-entropy loss is</p>
      <p style="text-align:center"><b>∂L/∂z = p − onehot(y)</b></p>
      <p>So the true class\'s logit gets pushed up by (1 − p<sub>y</sub>), and every other logit gets pushed down by its probability. It is the multi-class version of Unit 7\'s a − y.</p>`,
      run: 'import numpy as np\n\nz = np.array([2.0, 1.0, 0.1])\np = np.exp(z) / np.exp(z).sum()\ny = 0\ngrad = p.copy(); grad[y] -= 1\nprint("p:", p.round(3), " gradient:", grad.round(3))' },
    { h: 'When training goes wrong', html: `<p>A reliable debugging order: check the data and labels, then try to <b>overfit one small batch</b> (if the model cannot, there is a bug), then tune the learning rate, and only then add regularization.</p>
      <p>Learning rates often follow a <b>schedule</b>, such as halving every 10 epochs, and <b>early stopping</b> keeps the weights from the epoch with the best validation loss.</p>`,
      run: 'val_loss = [0.90, 0.71, 0.60, 0.55, 0.56, 0.54, 0.57, 0.58, 0.59, 0.61]\nbest = min(range(len(val_loss)), key=val_loss.__getitem__)\nprint("best epoch:", best, "with loss", val_loss[best])\nfor epoch in [0, 9, 10, 25]:\n    print("epoch", epoch, "lr", 0.1 * 0.5 ** (epoch // 10))' }
  ],
  vocab: [['Round 2', 'the invitation-only round after Round 1; some problems may need GPUs', 'Ronda 2'],
    ['logit', 'a raw score before softmax', 'logit'],
    ['learning-rate schedule', 'a rule for changing the learning rate during training', 'programa de tasa de aprendizaje'],
    ['early stopping', 'keeping the weights from the best validation epoch', 'parada temprana'],
    ['overfit a small batch', 'a debugging check that the model can learn at all', 'sobreajustar un lote pequeño']],
  frames: ['The gradient for the true class is ___ because ___.', 'This task needs a GPU because ___.', 'Early stopping would pick epoch ___.'],
  recap: 'Round 2 covers the whole syllabus, and some problems may need GPUs. The softmax-plus-cross-entropy gradient is p − onehot(y). Debug in order: data, overfit a small batch, learning rate, regularization. Schedules lower the learning rate over time, and early stopping keeps the best validation epoch.',
  challenges: [
    { t: 'type', q: 'Softmax gives p = [0.7, 0.2, 0.1] and the true class is 0. What is ∂L/∂z for class 0?', ans: ['-0.3', '−0.3', '-.3', '-0.30'], ph: 'a decimal', why: 'p₀ − 1 = 0.7 − 1 = −0.3. The other two entries are 0.2 and 0.1.' },
    { t: 'mc', q: 'What does a BatchNorm layer use in <b>eval</b> mode?', a: ['Running averages of the mean and variance saved during training', 'The mean and variance of the current test batch', 'No normalization at all', 'Random values', 'The first training batch only'], c: 0,
      why: 'In eval mode, predictions must not depend on what else is in the batch, so saved statistics are used.' },
    { t: 'code', title: 'Softmax cross-entropy gradient', q: 'Store the gradient of the <b>mean</b> cross-entropy with respect to the logits in <code>grad</code>: (p − onehot(y)) ÷ n, where each row of <code>p</code> is a softmax.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nZ = rng.normal(size=(4, 3))\ny = np.array([0, 2, 1, 2])\nn = len(y)\nP = np.exp(Z) / np.exp(Z).sum(axis=1, keepdims=True)\ngrad = np.zeros_like(P)   # replace\nprint(grad.round(3))\n',
      test: 'import numpy as np\ndef L(Zm):\n    Pm = np.exp(Zm) / np.exp(Zm).sum(axis=1, keepdims=True)\n    return -np.log(Pm[np.arange(n), y]).mean()\nh = 1e-6; num = np.zeros_like(Z)\nfor i in range(4):\n    for j in range(3):\n        E = np.zeros_like(Z); E[i, j] = h\n        num[i, j] = (L(Z + E) - L(Z - E)) / (2 * h)\nassert np.allclose(grad, num, atol=1e-6), "grad should be (P - onehot(y)) / n. Try (P - np.eye(3)[y]) / n"',
      hint: 'grad = (P - np.eye(3)[y]) / n', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nZ = rng.normal(size=(4, 3))\ny = np.array([0, 2, 1, 2])\nn = len(y)\nP = np.exp(Z) / np.exp(Z).sum(axis=1, keepdims=True)\ngrad = (P - np.eye(3)[y]) / n\nprint(grad.round(3))',
      why: 'The test checked every entry against a numerical gradient. Each row of grad adds up to 0.' },
    { t: 'type', q: 'How many parameters does <code>nn.Conv2d(3, 64, kernel_size=7, stride=2, padding=3)</code> have? (Stride and padding do not matter for this.)', ans: ['9472', '9,472'], ph: 'a whole number', why: '7 × 7 × 3 × 64 = 9,408 weights plus 64 biases = 9,472. This is ResNet\'s first layer, without its bias.' },
    { t: 'mc', q: 'With Adam and lr = 1e-3, the loss is nan after the first few steps. Which check comes first?', a: ['Look for nan or huge values in the input data and labels', 'Add more layers', 'Train for more epochs', 'Switch from CPU to GPU', 'Remove the test set'], c: 0,
      why: 'At a normal learning rate, nan usually means bad data (nan, inf or unscaled huge values) or a log of 0 in the loss.' },
    { t: 'code', title: 'Gradients that pile up', q: 'This gradient descent never settles near w = 2, because the gradient is <b>added</b> to the old one every step instead of replacing it (like forgetting zero_grad). Fix the bug.',
      start: ACC('    grad += np.mean(2 * (w * x - y) * x)\n'),
      test: 'assert abs(w - 2) < 1e-3, f"w ended at {w:.4f}. Compute a fresh gradient each step: grad = ..."',
      hint: 'grad = np.mean(2 * (w * x - y) * x)', sol: ACC('    grad = np.mean(2 * (w * x - y) * x)\n'),
      why: 'Piled-up gradients act like a runaway momentum. In PyTorch, optimizer.zero_grad() prevents exactly this.' },
    { t: 'type', q: 'How many parameters does <code>nn.MultiheadAttention(embed_dim=128, num_heads=4)</code> have?', ans: ['66048', '66,048'], ph: 'a whole number', why: 'Four projections (Q, K, V and output), each 128 × 128 + 128 = 16,512: 4 × 16,512 = 66,048.' },
    { t: 'code', title: 'Early stopping', q: 'Training stops when the validation loss has not improved for <code>patience</code> epochs in a row. Store the epoch at which training <b>stops</b> in <code>stop</code> and the best epoch in <code>best</code>.',
      start: 'val_loss = [0.90, 0.71, 0.60, 0.55, 0.56, 0.54, 0.57, 0.58, 0.59, 0.61, 0.50]\npatience = 3\nbest, best_loss, stop = 0, float("inf"), len(val_loss) - 1\nfor epoch, loss in enumerate(val_loss):\n    pass   # update best and best_loss, or stop after patience bad epochs\nprint("best", best, "stop", stop)\n',
      test: 'assert best == 5, f"best is {best}. Epoch 5 has the lowest loss before training stops"\nassert stop == 8, f"stop is {stop}. Epochs 6, 7 and 8 do not improve on epoch 5, so training stops at 8"',
      hint: 'if loss < best_loss: best, best_loss = epoch, loss\n    elif epoch - best >= patience: stop = epoch; break', sol: 'val_loss = [0.90, 0.71, 0.60, 0.55, 0.56, 0.54, 0.57, 0.58, 0.59, 0.61, 0.50]\npatience = 3\nbest, best_loss, stop = 0, float("inf"), len(val_loss) - 1\nfor epoch, loss in enumerate(val_loss):\n    if loss < best_loss:\n        best, best_loss = epoch, loss\n    elif epoch - best >= patience:\n        stop = epoch\n        break\nprint("best", best, "stop", stop)',
      why: 'Training stops at epoch 8 and never sees the 0.50 at epoch 10. Patience trades the chance of a late improvement against wasted time.' },
    { t: 'order', q: 'Put the steps for debugging a network that will not learn in order.',
      items: ['Check that the data and labels look right', 'Try to overfit one small batch', 'Tune the learning rate', 'Add regularization if it now overfits'],
      why: 'If the model cannot memorize 10 examples, something is broken. Fix that before tuning anything.' },
    { t: 'sort', q: 'Would each task need a GPU, or is a CPU fine?', bins: ['CPU is fine', 'Needs a GPU'],
      items: [['Logistic regression on 1,000 rows', 0], ['Fine-tuning ResNet-50 on 50,000 photos', 1], ['A small MLP on the 8 × 8 digits', 0], ['Training a transformer on a large text collection', 1], ['k-means on 10,000 points', 0]],
      why: 'Big convolutional or transformer models on big data need a GPU; classical models and tiny networks run fine on a CPU.' },
    { t: 'multi', q: 'Which are signs of overfitting in training curves? Choose all that apply.', a: ['Training loss keeps falling while validation loss rises', 'A large gap between training and validation accuracy', 'Both losses are high and flat', 'Validation accuracy peaks and then drops'], c: [0, 1, 3],
      why: 'High, flat losses on both sets mean underfitting instead.' },
    { t: 'type', q: 'A learning rate starts at 0.1 and is halved every 10 epochs (after epochs 9, 19, ...). What is it during epoch 25?', ans: ['0.025', '.025', '1/40'], ph: 'a decimal', why: 'Epoch 25 is in the third block of 10, after two halvings: 0.1 × 0.5² = 0.025.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is the gradient of softmax cross-entropy with respect to the logits?', a: ['p − onehot(y)', 'p + y', 'log p', '1 − p'], c: 0 },
    { q: 'What is the first debugging step when a model will not learn?', a: ['Check the data and labels', 'Add more layers', 'Use a GPU', 'Train longer'], c: 0 },
    { q: 'What can Round 2 have that Round 1 does not?', a: ['Problems that need a GPU', 'No coding', 'Only multiple choice', 'Open internet search'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '11.4', title: 'Final Review', tagline: 'Every formula, every habit and a last mixed check before contest day',
  goal: 'Review the key formulas from every unit, practice mixed problems across the course, avoid common traps such as leakage and wrong formats, and prepare a contest-day checklist.',
  learn: [
    { h: 'Formula sheet: data and classical ML', html: `<ul><li><b>Metrics:</b> MSE = mean((y − ŷ)²), RMSE = √MSE, R² = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub>. Precision = TP ÷ (TP + FP), recall = TP ÷ (TP + FN), F1 = 2PR ÷ (P + R).</li>
      <li><b>Probability:</b> Bayes: P(A | B) = P(B | A) P(A) ÷ P(B).</li>
      <li><b>Scaling:</b> z = (x − mean) ÷ std, with the mean and std from the training data.</li>
      <li><b>Trees:</b> Gini = 1 − Σp², entropy = −Σ p log₂ p, gain = parent − weighted children.</li>
      <li><b>Calculus:</b> (xⁿ)′ = n·xⁿ⁻¹, chain rule: multiply the slopes. Gradient descent: w ← w − lr · dw.</li></ul>` },
    { h: 'Formula sheet: deep learning', html: `<ul><li><b>Linear layer:</b> in·out + out parameters. <b>Conv2d:</b> k·k·C<sub>in</sub>·C<sub>out</sub> + C<sub>out</sub>. <b>Embedding:</b> V·d.</li>
      <li><b>Output size:</b> ⌊(n + 2p − k) ÷ s⌋ + 1.</li>
      <li><b>Activations:</b> sigmoid′ = s(1 − s) ≤ 0.25, ReLU′ = 1 or 0. <b>Softmax + cross-entropy</b> gradient: p − onehot(y).</li>
      <li><b>Attention:</b> softmax(QKᵀ ÷ √d) V, with an n × n score table.</li>
      <li><b>Dropout:</b> kept values × 1 ÷ (1 − p). <b>Batches per epoch:</b> ⌈N ÷ batch size⌉.</li></ul>`,
      run: 'print("Linear(784, 128):", 784 * 128 + 128)\nprint("Conv2d(3, 16, 3):", 3 * 3 * 3 * 16 + 16)\nprint("out size 32, k=3, p=1, s=2:", (32 + 2 - 3) // 2 + 1)\nprint("batches, 1000 rows, size 64:", -(-1000 // 64))' },
    { h: 'Contest-day checklist', html: `<ul><li>Know your test site, your login and the start window for each part.</li><li>Part 1: first pass for quick problems, guess only after ruling options out, fill-ins as three digits.</li><li>Part 2: read all tasks, submit a baseline early, fit on training data only, match the submission format, restart and run all.</li><li>Sleep well. A rested brain does better math than a crammed one.</li></ul>`,
      tip: 'Go back through your list of missed mock problems from Lessons 11.1 to 11.3, and redo each one before contest day.' }
  ],
  vocab: [['formula sheet', 'a one-page list of the formulas you need', 'hoja de fórmulas'],
    ['R²', '1 − SS_res ÷ SS_tot; how much of the variation a model explains', 'R cuadrado'],
    ['confusion matrix', 'a table of true and false positives and negatives', 'matriz de confusión'],
    ['data leakage', 'test information sneaking into training', 'fuga de datos'],
    ['supervised learning', 'learning from labeled examples', 'aprendizaje supervisado']],
  frames: ['The formula for ___ is ___.', 'I keep making the mistake ___, so I will ___.', 'On contest day I will ___.'],
  recap: 'Know the formulas: metrics, Bayes, scaling, impurity, derivatives and gradient descent; layer, convolution and embedding parameter counts; output sizes; activation slopes; softmax cross-entropy gradients; attention; dropout and batches. Avoid leakage, match formats, and use the Part 1 guessing rule. Then rest.',
  challenges: [
    { t: 'type', q: 'A model\'s errors are 1, −2 and 3. What is the mean squared error? Give a fraction or a decimal to two places.', ans: ['14/3', '4.67', 're:^4\\.6{1,}7?$'], ph: 'a fraction or decimal', why: '(1 + 4 + 9) ÷ 3 = 14 ÷ 3 ≈ 4.67. (Unit 3)' },
    { t: 'mc', q: 'What does precision measure?', a: ['Of everything the model flagged positive, the fraction that really is positive', 'Of all real positives, the fraction the model found', 'The fraction of all predictions that are right', 'How fast the model runs', 'The number of features'], c: 0,
      why: 'Precision = TP ÷ (TP + FP). The second option is recall. (Unit 3)' },
    { t: 'code', title: 'Scale with training statistics', q: 'Standardize both sets with the <b>training</b> mean and standard deviation. Store the results in <code>Z_train</code> and <code>Z_test</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nX_train = rng.normal(50, 10, size=(80, 3))\nX_test = rng.normal(50, 10, size=(20, 3))\nmu = X_train.mean(axis=0)\nsd = X_train.std(axis=0)\nZ_train = X_train   # replace\nZ_test = X_test     # replace\nprint(Z_train.mean(axis=0).round(3), Z_test.mean(axis=0).round(3))\n',
      test: 'import numpy as np\nassert np.allclose(Z_train, (X_train - mu) / sd), "Z_train should be (X_train - mu) / sd"\nassert np.allclose(Z_test, (X_test - mu) / sd), "Scale the test set with the training mu and sd, not its own"',
      hint: 'Z_train = (X_train - mu) / sd\nZ_test = (X_test - mu) / sd', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nX_train = rng.normal(50, 10, size=(80, 3))\nX_test = rng.normal(50, 10, size=(20, 3))\nmu = X_train.mean(axis=0)\nsd = X_train.std(axis=0)\nZ_train = (X_train - mu) / sd\nZ_test = (X_test - mu) / sd\nprint(Z_train.mean(axis=0).round(3), Z_test.mean(axis=0).round(3))',
      why: 'The test means are close to 0 but not exactly 0. That is correct: the test set is scaled with the training statistics. (Unit 5)' },
    { t: 'type', q: 'What is the entropy, in bits, of a group with 4 examples of class A and 4 of class B?', ans: ['1', '1.0'], ph: 'a number', why: 'An even two-class split has entropy −(0.5 log₂ 0.5 + 0.5 log₂ 0.5) = 1 bit. (Unit 6)' },
    { t: 'mc', q: 'In a support vector machine, what are the support vectors?', a: ['The training points closest to the decision boundary, which decide where it goes', 'All the training points', 'The points farthest from the boundary', 'The weights of the model', 'The test points'], c: 0,
      why: 'Move any other point a little and the boundary stays put; move a support vector and it shifts. (Unit 6)' },
    { t: 'code', title: 'R² with a bug', q: 'R² = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub>, where SS<sub>tot</sub> = Σ(y − mean(y))². This code computes SS<sub>tot</sub> wrong. Fix the bug.',
      start: 'import numpy as np\n\ny = np.array([3.0, 5.0, 7.0, 9.0])\npred = np.array([2.5, 5.5, 7.0, 8.0])\nss_res = np.sum((y - pred) ** 2)\nss_tot = np.sum(y ** 2)\nr2 = 1 - ss_res / ss_tot\nprint(round(r2, 4))\n',
      test: 'from sklearn.metrics import r2_score\nassert abs(r2 - r2_score(y, pred)) < 1e-12, f"r2 is {r2:.4f} but should be {r2_score(y, pred):.4f}. Subtract the mean in ss_tot"',
      hint: 'ss_tot = np.sum((y - y.mean()) ** 2)', sol: 'import numpy as np\n\ny = np.array([3.0, 5.0, 7.0, 9.0])\npred = np.array([2.5, 5.5, 7.0, 8.0])\nss_res = np.sum((y - pred) ** 2)\nss_tot = np.sum((y - y.mean()) ** 2)\nr2 = 1 - ss_res / ss_tot\nprint(round(r2, 4))',
      why: 'SS_tot is the error of always guessing the mean. R² = 0.925 says the model removes 92.5% of that error. (Unit 4)' },
    { t: 'type', q: 'A matrix of shape (4, 3) is multiplied by one of shape (3, 2). What is the shape of the result? Write it like (1, 2).', ans: ['(4, 2)', '4, 2', 're:^\\(?4, ?2\\)?$'], ph: '(rows, columns)', why: 'The inner 3s match and disappear, leaving (4, 2). (Unit 3)' },
    { t: 'code', title: 'Count the confusion matrix', q: 'From <code>y_true</code> and <code>y_pred</code>, store the counts <code>tp</code>, <code>fp</code>, <code>fn</code> and <code>tn</code> (class 1 is positive).',
      start: 'import numpy as np\n\ny_true = np.array([1, 0, 1, 1, 0, 0, 1, 0, 1, 0])\ny_pred = np.array([1, 0, 0, 1, 1, 0, 1, 0, 0, 0])\ntp = fp = fn = tn = 0   # replace\nprint(tp, fp, fn, tn)\n',
      test: 'assert (tp, fp, fn, tn) == (3, 1, 2, 4), f"You have tp={tp}, fp={fp}, fn={fn}, tn={tn}"',
      hint: 'tp = np.sum((y_true == 1) & (y_pred == 1))  and similarly for the others', sol: 'import numpy as np\n\ny_true = np.array([1, 0, 1, 1, 0, 0, 1, 0, 1, 0])\ny_pred = np.array([1, 0, 0, 1, 1, 0, 1, 0, 0, 0])\ntp = np.sum((y_true == 1) & (y_pred == 1))\nfp = np.sum((y_true == 0) & (y_pred == 1))\nfn = np.sum((y_true == 1) & (y_pred == 0))\ntn = np.sum((y_true == 0) & (y_pred == 0))\nprint(tp, fp, fn, tn)',
      why: 'The four counts add up to 10. From them: precision 3/4, recall 3/5 and accuracy 7/10. (Unit 3)' },
    { t: 'order', q: 'Put the steps of a machine learning project in order.',
      items: ['Split off a test set', 'Explore and clean the training data', 'Train and tune with cross-validation', 'Evaluate once on the test set'],
      why: 'The test set is set aside first and used once at the end, so it stays an honest check.' },
    { t: 'sort', q: 'Is each method supervised or unsupervised?', bins: ['Supervised', 'Unsupervised'],
      items: [['Linear regression', 0], ['k-means', 1], ['PCA', 1], ['A random forest', 0], ['Logistic regression', 0]],
      why: 'k-means and PCA find structure without labels; the others learn from labeled examples.' },
    { t: 'multi', q: 'Which cause data leakage? Choose all that apply.', a: ['Fitting the scaler on all the data before splitting', 'Picking hyperparameters by their test-set score', 'Using a feature computed from the label', 'Setting random_state', 'Using cross-validation on the training set'], c: [0, 1, 2],
      why: 'random_state and cross-validation on training data are good habits, not leaks.' },
    { t: 'type', q: 'How many parameters does a 784 → 128 → 10 network have, with biases?', ans: ['101770', '101,770'], ph: 'a whole number', why: '(784 × 128 + 128) + (128 × 10 + 10) = 100,480 + 1,290 = 101,770. (Unit 7)' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is the formula for recall?', a: ['TP ÷ (TP + FN)', 'TP ÷ (TP + FP)', '(TP + TN) ÷ total', 'FP ÷ (FP + TN)'], c: 0 },
    { q: 'How many parameters does Conv2d(1, 8, 3) have?', a: ['80', '72', '24', '9'], c: 0 },
    { q: 'When should the test set be used?', a: ['Once, at the end', 'To tune hyperparameters', 'To fit the scaler', 'Every epoch'], c: 0 }
  ] } }
});
})(window.AIO);
