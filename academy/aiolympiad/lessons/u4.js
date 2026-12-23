// AI Olympiad Classroom Edition · Unit 4: First Machine Learning. All writing is original CyberTeaches content.
// Same format as lessons/u1.js. Students train, test and score their first models with scikit-learn, the library the
// USAAIO Round 1 coding part expects, then finish with a mini mock Round 1 that mixes all four units.
(function(AIO){

const IRIS = 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=6)\n';

AIO.lesson({
  id: '4.1', title: 'Training and Testing', tagline: 'Features and labels, train and test sets, and why a model must be tested on new data',
  goal: 'Name the features and label in a dataset, split it into training and test sets with scikit-learn, and explain overfitting by comparing training and test scores.',
  learn: [
    { h: 'What machine learning does', html: `<p>In ordinary code, you write the rules. In <b>machine learning</b>, you give the computer <b>examples</b> and it finds the rules itself.</p>
      <ul><li><b>Supervised learning</b>: every example has the right answer, called the <b>label</b>. The model learns to predict the label from the <b>features</b>. Predicting a number is <b>regression</b>; predicting a category is <b>classification</b>.</li>
      <li><b>Unsupervised learning</b>: no labels. The model finds structure on its own, like groups of similar customers.</li></ul>
      <p>By convention, the features are a matrix <code>X</code> (one row per example) and the labels are a vector <code>y</code>.</p>`,
      run: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "hours": [1, 2, 3, 5, 6, 8],\n    "sleep": [5, 6, 8, 7, 8, 7],\n    "passed": [0, 0, 1, 1, 1, 1]\n})\nX = df[["hours", "sleep"]]   # features: a table (double brackets)\ny = df["passed"]             # label: one column\nprint(X.shape, y.shape)' },
    { h: 'Train and test sets', html: `<p>A model that memorized its examples could score 100% on them and still fail on new data. So we hide some data: the model learns from the <b>training set</b> and we score it on the <b>test set</b>, which it never saw.</p>
      <p><code>train_test_split</code> from scikit-learn shuffles and splits in one line. <code>test_size=0.25</code> keeps 25% for testing, and <code>random_state</code> makes the shuffle the same every run.</p>`,
      run: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\nX = np.arange(20).reshape(10, 2)   # 10 examples, 2 features\ny = np.arange(10)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\nprint(len(X_train), "for training,", len(X_test), "for testing")\nprint(y_test)' },
    { h: 'Overfitting', html: `<p>Every scikit-learn model works the same way: make it, <code>fit</code> it on training data, then <code>predict</code> or <code>score</code>.</p>
      <p>A model that is too flexible learns the noise in the training data: a great training score, a worse test score. That is <b>overfitting</b>. A model that is too simple does badly on both: <b>underfitting</b>. We want the best <b>test</b> score.</p>`,
      run: 'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = make_classification(n_samples=200, n_features=5, flip_y=0.2, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor depth in [1, 3, None]:\n    model = DecisionTreeClassifier(max_depth=depth, random_state=0)\n    model.fit(X_train, y_train)\n    print("depth", depth, "train", round(model.score(X_train, y_train), 2), "test", round(model.score(X_test, y_test), 2))',
      tip: 'max_depth=None lets the tree grow until it memorizes the training set. Watch its training score hit 1.0 while the test score drops.' }
  ],
  vocab: [['machine learning', 'getting a computer to learn rules from examples instead of writing the rules by hand', 'aprendizaje automático'],
    ['feature', 'an input the model uses, one column of X', 'característica'],
    ['label', 'the right answer the model learns to predict, y', 'etiqueta'],
    ['supervised learning', 'learning from examples that have labels', 'aprendizaje supervisado'],
    ['training set', 'the examples the model learns from', 'conjunto de entrenamiento'],
    ['test set', 'examples kept hidden from training, used to score the model', 'conjunto de prueba'],
    ['overfitting', 'memorizing the training data, so the model does worse on new data', 'sobreajuste'],
    ['underfitting', 'a model too simple to capture the pattern', 'subajuste']],
  frames: ['The features are ___ and the label is ___.', 'We keep a test set because ___.', 'The model is overfitting because its training score is ___ and its test score is ___.'],
  recap: 'Supervised learning learns to predict a label y from features X. Split the data with train_test_split, fit on the training set, and score on the test set. A high training score with a low test score means overfitting.',
  challenges: [
    { t: 'sort', q: 'Is each task regression (predict a number) or classification (predict a category)?', bins: ['Regression', 'Classification'],
      items: [['Predict tomorrow\'s temperature', 0], ['Decide if an email is spam', 1], ['Predict the price of a house', 0], ['Recognize which digit (0 to 9) is in a picture', 1], ['Predict how many minutes a bus will be late', 0]],
      why: 'A number on a scale is regression. A choice from a fixed set of categories, even digits 0 to 9, is classification.' },
    { t: 'mc', q: 'A dataset of houses has columns size, bedrooms, age and price. A model predicts price. What is the label?', a: ['price', 'size', 'All four columns', 'bedrooms and age'], c: 0,
      why: 'The label is what the model predicts. The other columns are features.' },
    { t: 'mc', q: 'Why do we score a model on a test set instead of the training set?', a: ['To see how it does on data it has never seen', 'Because the test set is bigger', 'Because training data cannot be scored', 'To make training faster'], c: 0,
      why: 'A model can memorize its training examples. Only new data shows whether it learned the real pattern.' },
    { t: 'code', title: 'Features and label', q: 'Store the <code>hours</code> and <code>sleep</code> columns as the feature table <code>X</code>, and the <code>passed</code> column as the label <code>y</code>.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "hours": [1, 2, 3, 5, 6, 8],\n    "sleep": [5, 6, 8, 7, 8, 7],\n    "passed": [0, 0, 1, 1, 1, 1]\n})\nX = \ny = \nprint(X.shape, y.shape)\n',
      test: 'assert X.shape == (6, 2), f"X has shape {X.shape}. Use df[[\\"hours\\", \\"sleep\\"]] with double brackets."\nassert list(X.columns) == ["hours", "sleep"], f"X has columns {list(X.columns)}"\nassert list(y) == [0, 0, 1, 1, 1, 1], "y should be the passed column"',
      hint: 'X = df[["hours", "sleep"]] and y = df["passed"]', sol: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "hours": [1, 2, 3, 5, 6, 8],\n    "sleep": [5, 6, 8, 7, 8, 7],\n    "passed": [0, 0, 1, 1, 1, 1]\n})\nX = df[["hours", "sleep"]]\ny = df["passed"]\nprint(X.shape, y.shape)',
      why: 'Double brackets pick a table of columns, so X stays two-dimensional. A single column is the label vector.' },
    { t: 'code', title: 'Split the data', q: 'Split <code>X</code> and <code>y</code> so that 25% of the examples are for testing. Use <code>random_state=0</code>.',
      start: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\nX = np.arange(40).reshape(20, 2)\ny = np.arange(20)\nX_train, X_test, y_train, y_test = \nprint(len(X_train), len(X_test))\n',
      test: 'assert len(X_train) == 15 and len(X_test) == 5, f"You have {len(X_train)} training and {len(X_test)} test examples. Use test_size=0.25."\nassert len(y_train) == 15 and len(y_test) == 5, "Split y too"\nassert "random_state=0" in _code.replace(" ", ""), "Add random_state=0"',
      hint: 'train_test_split(X, y, test_size=0.25, random_state=0)', sol: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\nX = np.arange(40).reshape(20, 2)\ny = np.arange(20)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nprint(len(X_train), len(X_test))',
      why: '25% of 20 is 5 test examples, leaving 15 to train on. The four results always come back in the order X_train, X_test, y_train, y_test.' },
    { t: 'type', q: 'A dataset has 800 examples. You split it with test_size=0.2. How many examples are in the training set?', ans: ['640'], ph: 'a number',
      near: ['^160$', 'That is the test set. The rest is for training.'], why: '20% of 800 is 160 test examples, so 800 − 160 = 640 train.' },
    { t: 'mc', q: 'A model scores 100% on the training set and 61% on the test set. What is going on?', a: ['Overfitting: it memorized the training data', 'Underfitting: it is too simple', 'The test set is broken', 'It is a perfect model'], c: 0,
      why: 'A big gap between training and test scores is the sign of overfitting.' },
    { t: 'code', title: 'No peeking', q: 'This model is trained on <b>all</b> the data, including the test set, so its test score cannot be trusted. Fix it so it trains only on the training set.',
      start: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\n\nmodel = KNeighborsClassifier(n_neighbors=5)\nmodel.fit(X, y)\nprint(model.score(X_test, y_test))\n',
      test: 'c = _code.replace(" ", "")\nassert "fit(X_train,y_train)" in c, "Train with model.fit(X_train, y_train)"\nassert "fit(X,y)" not in c, "Remove the fit on all the data"',
      hint: 'model.fit(X_train, y_train)', sol: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\n\nmodel = KNeighborsClassifier(n_neighbors=5)\nmodel.fit(X_train, y_train)\nprint(model.score(X_test, y_test))',
      why: 'If the model has seen the test examples, the test score is no longer a fair check. This mistake is called data leakage.' },
    { t: 'order', q: 'Put the steps of a machine learning project in order.',
      items: ['Load the data and pick the features X and label y', 'Split it into a training set and a test set', 'Make a model and fit it on the training set', 'Score the model on the test set'],
      why: 'Data, split, fit, score. The split comes before any training so the test set stays unseen.' },
    { t: 'code', title: 'Spot the overfit', q: 'Train a decision tree with no depth limit, then store its training accuracy in <code>train_acc</code> and its test accuracy in <code>test_acc</code>.',
      start: 'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = make_classification(n_samples=200, n_features=5, flip_y=0.2, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0)\n# fit the model, then score it on both sets\n\ntrain_acc = \ntest_acc = \nprint(train_acc, test_acc)\n',
      test: 'assert train_acc == 1.0, f"train_acc is {train_acc}. Fit the model, then use model.score(X_train, y_train)."\nassert test_acc < 0.9, f"test_acc is {test_acc}. Score it on X_test and y_test."',
      hint: 'model.fit(X_train, y_train), then model.score(X_train, y_train) and model.score(X_test, y_test)',
      sol: 'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = make_classification(n_samples=200, n_features=5, flip_y=0.2, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0)\nmodel.fit(X_train, y_train)\ntrain_acc = model.score(X_train, y_train)\ntest_acc = model.score(X_test, y_test)\nprint(train_acc, test_acc)',
      why: 'The tree memorizes all training examples (1.0) but does noticeably worse on the test set. That gap is overfitting.' },
    { t: 'multi', q: 'Which of these help reduce overfitting? Choose all that apply.', a: ['Get more training data', 'Use a simpler model, like a shallower tree', 'Train on the test set too', 'Make the model as flexible as possible'], c: [0, 1],
      why: 'More data and simpler models make memorizing harder. Training on the test set only hides the problem.' },
    { t: 'type', q: 'Round 1 style: 5-fold cross-validation splits 500 examples into 5 equal folds. Each round, one fold is the test set. How many examples are used for training in each round?', ans: ['400'], ph: 'a number',
      why: 'Each fold has 100 examples. One fold tests, and the other 4 × 100 = 400 train. Every example gets tested exactly once over the 5 rounds.' }
  ],
  teacher: { classwork: { D: [
    { q: 'In supervised learning, what does the label mean?', a: ['The right answer the model learns to predict', 'The name of the dataset', 'Any column of the data', 'The model\'s accuracy'], c: 0 },
    { q: 'What does train_test_split do?', a: ['Shuffles the data and splits it into training and test sets', 'Trains the model', 'Deletes bad rows', 'Splits a column in two'], c: 0 },
    { q: 'Training score 0.98, test score 0.70. What is the problem?', a: ['Overfitting', 'Underfitting', 'Too much test data', 'Nothing'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '4.2', title: 'Linear Regression', tagline: 'Fit a line with scikit-learn, read its slope and intercept, predict, and score it',
  goal: 'Train a LinearRegression model, read its coefficients, make predictions for new inputs, and score it with MSE and R².',
  learn: [
    { h: 'Your first model in four lines', html: `<p><b>Linear regression</b> fits the best straight line through the data: ŷ = w·x + b. It is the same w · x + b from Unit 3, and scikit-learn finds the w and b with the lowest MSE for you.</p>
      <p>The pattern for every scikit-learn model: <code>model = LinearRegression()</code>, <code>model.fit(X, y)</code>, <code>model.predict(X_new)</code>.</p>
      <p>X must be <b>two-dimensional</b>, even with one feature: <code>[[1], [2], [3]]</code>, not <code>[1, 2, 3]</code>.</p>`,
      run: 'from sklearn.linear_model import LinearRegression\n\nX = [[1000], [1500], [2000], [2500]]   # house size in square feet\ny = [200, 280, 360, 440]               # price in thousands\nmodel = LinearRegression()\nmodel.fit(X, y)\nprint(model.coef_, model.intercept_)   # the slope w and intercept b\nprint(model.predict([[1800]]))         # price of an 1800 sq ft house' },
    { h: 'More than one feature', html: `<p>With several features, the model learns one weight per feature: ŷ = w₁x₁ + w₂x₂ + … + b. <code>model.coef_</code> holds the weights in the same order as the columns of X.</p>
      <p>A weight tells you how much the prediction changes when that feature goes up by 1 and the others stay the same.</p>`,
      run: 'import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({\n    "size":  [10, 15, 20, 25, 12, 18],\n    "rooms": [2, 3, 3, 4, 2, 4],\n    "price": [240, 340, 430, 530, 276, 404]\n})\nmodel = LinearRegression().fit(df[["size", "rooms"]], df["price"])\nprint("weights:", model.coef_.round(2), "intercept:", round(model.intercept_, 2))' },
    { h: 'Scoring a regression model', html: `<p>Score on the <b>test set</b>. <code>mean_squared_error(y_test, preds)</code> gives the MSE from Unit 3.</p>
      <p><b>R²</b> (<code>model.score</code> or <code>r2_score</code>) compares the model with always guessing the average: <b>1</b> is perfect, <b>0</b> is no better than the average, and it can even go below 0.</p>`,
      run: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_squared_error, r2_score\n\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 50)\ny = 3 * x + 5 + rng.normal(0, 2, 50)     # a line plus noise\nX = x.reshape(-1, 1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LinearRegression().fit(X_train, y_train)\npreds = model.predict(X_test)\nprint("learned:", model.coef_.round(2), round(model.intercept_, 2))\nprint("MSE:", round(mean_squared_error(y_test, preds), 2))\nprint("R2:", round(r2_score(y_test, preds), 3))' }
  ],
  vocab: [['linear regression', 'a model that fits the best straight line (or flat surface) through the data', 'regresión lineal'],
    ['coefficient', 'a learned weight, one per feature (model.coef_)', 'coeficiente'],
    ['intercept', 'the prediction when every feature is 0 (model.intercept_)', 'intercepto'],
    ['fit', 'train a model on data', 'ajustar (entrenar)'],
    ['predict', 'use a trained model to make predictions for new inputs', 'predecir'],
    ['R² score', 'how much better than guessing the average the model is; 1 is perfect', 'coeficiente de determinación R²'],
    ['residual', 'the difference between the real value and the prediction', 'residuo']],
  frames: ['The model learned a slope of ___, which means ___.', 'X must be two-dimensional because ___.', 'An R² of ___ means ___.'],
  recap: 'LinearRegression finds the w and b with the lowest MSE. fit(X, y) trains it with a 2D X, coef_ and intercept_ hold the learned line, and predict makes new predictions. Score on the test set with MSE or R², where 1 is perfect and 0 is no better than the average.',
  challenges: [
    { t: 'type', q: 'A model learned ŷ = 4x + 10. What does it predict for x = 5?', ans: ['30', '30.0'], ph: 'a number', why: '4 × 5 + 10 = 30.' },
    { t: 'mc', q: 'A house price model has a coefficient of 150 for size (in square feet). What does that mean?', a: ['Each extra square foot adds about $150 to the predicted price', 'Every house costs $150', 'The model is 150% accurate', 'There are 150 houses'], c: 0,
      why: 'A coefficient is the change in the prediction for each 1-unit increase in that feature.' },
    { t: 'code', title: 'Fit a line', q: 'Fit a <code>LinearRegression</code> to the data, then store its slope in <code>slope</code> and its intercept in <code>intercept</code>.',
      start: 'from sklearn.linear_model import LinearRegression\n\nX = [[1], [2], [3], [4]]\ny = [3, 5, 7, 9]\nmodel = LinearRegression()\n# fit the model here\n\nslope = \nintercept = \nprint(slope, intercept)\n',
      test: 'import numpy as np\nassert abs(float(np.ravel(slope)[0]) - 2) < 1e-6, f"slope is {slope}. Fit first, then use model.coef_[0]"\nassert abs(float(intercept) - 1) < 1e-6, f"intercept is {intercept}. Use model.intercept_"',
      hint: 'model.fit(X, y), then slope = model.coef_[0] and intercept = model.intercept_',
      sol: 'from sklearn.linear_model import LinearRegression\n\nX = [[1], [2], [3], [4]]\ny = [3, 5, 7, 9]\nmodel = LinearRegression()\nmodel.fit(X, y)\nslope = model.coef_[0]\nintercept = model.intercept_\nprint(slope, intercept)',
      why: 'The points fit y = 2x + 1 exactly, so the model learns slope 2 and intercept 1.' },
    { t: 'code', title: 'X must be 2D', q: 'This crashes with "Expected 2D array". Fix <code>X</code> so it has one feature column, then the model predicts.',
      start: 'from sklearn.linear_model import LinearRegression\n\nX = [1, 2, 3, 4]\ny = [10, 20, 30, 40]\nmodel = LinearRegression().fit(X, y)\npred = model.predict([[5]])\nprint(pred)\n',
      test: 'assert abs(pred[0] - 50) < 1e-6, f"pred is {pred}"',
      hint: 'X = [[1], [2], [3], [4]], or use np.array(X).reshape(-1, 1)',
      sol: 'from sklearn.linear_model import LinearRegression\n\nX = [[1], [2], [3], [4]]\ny = [10, 20, 30, 40]\nmodel = LinearRegression().fit(X, y)\npred = model.predict([[5]])\nprint(pred)',
      why: 'scikit-learn always wants X as rows of features, even when each row has one feature. reshape(-1, 1) turns a flat list into one column.' },
    { t: 'mc', q: 'A model has R² = 0 on the test set. What does that mean?', a: ['It is no better than always guessing the average', 'It is perfect', 'It made no predictions', 'Its MSE is 0'], c: 0,
      why: 'R² compares the model with predicting the mean every time. 0 means no improvement; 1 means perfect.' },
    { t: 'code', title: 'Predict a price', q: 'Train the model on these houses, then store the predicted price of an 1800 square foot house in <code>price</code> (one number).',
      start: 'from sklearn.linear_model import LinearRegression\n\nX = [[1000], [1500], [2000], [2500]]\ny = [200, 280, 360, 440]\nmodel = LinearRegression().fit(X, y)\nprice = \nprint(price)\n',
      test: 'import numpy as np\nassert np.size(price) == 1, f"price is {price}. Take the first item: model.predict([[1800]])[0]"\nassert abs(float(np.ravel(price)[0]) - 328) < 1e-6, f"price is {price}. Predict for [[1800]]"',
      hint: 'model.predict([[1800]])[0]', sol: 'from sklearn.linear_model import LinearRegression\n\nX = [[1000], [1500], [2000], [2500]]\ny = [200, 280, 360, 440]\nmodel = LinearRegression().fit(X, y)\nprice = model.predict([[1800]])[0]\nprint(price)',
      why: 'The line is price = 0.16 × size + 40, so 1800 square feet gives 0.16 × 1800 + 40 = 328 (thousand dollars).' },
    { t: 'type', q: 'Round 1 style: a model predicts 12, 15 and 20. The real values are 10, 15 and 23. What is the MSE? Give a decimal or fraction.', ans: ['13/3', 're:^4\\.33\\d*$'], ph: 'like 4.33',
      near: ['^(5|5\\.0|1\\.67|5/3)$', 'Square the errors before you average them.'], why: 'The errors are 2, 0 and −3. Squared: 4, 0 and 9. Average: 13 ÷ 3 ≈ 4.33.' },
    { t: 'code', title: 'Two features', q: 'Fit a model that predicts <code>price</code> from <b>both</b> <code>size</code> and <code>rooms</code>. Store the predicted price for size 20 with 3 rooms in <code>pred</code> (one number).',
      start: 'import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({\n    "size":  [10, 15, 20, 25, 12, 18],\n    "rooms": [2, 3, 3, 4, 2, 4],\n    "price": [240, 340, 430, 530, 276, 404]\n})\nX = \ny = df["price"]\nmodel = LinearRegression().fit(X, y)\npred = \nprint(pred)\n',
      test: 'import numpy as np\nassert X.shape == (6, 2), f"X has shape {X.shape}. Use df[[\\"size\\", \\"rooms\\"]]"\nassert np.size(pred) == 1, "pred should be one number: add [0]"\nassert abs(float(np.ravel(pred)[0]) - 430) < 1e-6, f"pred is {pred}. Predict for [[20, 3]]"',
      hint: 'X = df[["size", "rooms"]], then pred = model.predict(pd.DataFrame({"size": [20], "rooms": [3]}))[0], or model.predict([[20, 3]])[0]',
      sol: 'import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({\n    "size":  [10, 15, 20, 25, 12, 18],\n    "rooms": [2, 3, 3, 4, 2, 4],\n    "price": [240, 340, 430, 530, 276, 404]\n})\nX = df[["size", "rooms"]]\ny = df["price"]\nmodel = LinearRegression().fit(X, y)\npred = model.predict(pd.DataFrame({"size": [20], "rooms": [3]}))[0]\nprint(pred)',
      why: 'These prices follow 18 × size + 10 × rooms + 40 exactly, so the model finds those weights and predicts 360 + 30 + 40 = 430.' },
    { t: 'order', q: 'Put the lines in order to train and use a linear regression.',
      items: ['<code>from sklearn.linear_model import LinearRegression</code>', '<code>model = LinearRegression()</code>', '<code>model.fit(X_train, y_train)</code>', '<code>preds = model.predict(X_test)</code>', '<code>print(mean_squared_error(y_test, preds))</code>'],
      why: 'Import, make, fit, predict, score. You cannot predict before fitting.' },
    { t: 'code', title: 'Score on the test set', q: 'Fit the model on the training set, then store its test MSE in <code>mse</code> and its test R² in <code>r2</code>.',
      start: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_squared_error, r2_score\n\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 50)\ny = 3 * x + 5 + rng.normal(0, 2, 50)\nX = x.reshape(-1, 1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LinearRegression()\n# fit, predict on X_test, then score\n\nmse = \nr2 = \nprint(mse, r2)\n',
      test: 'from sklearn.linear_model import LinearRegression as _LR\nfrom sklearn.metrics import mean_squared_error as _mse, r2_score as _r2\n_m = _LR().fit(X_train, y_train)\n_p = _m.predict(X_test)\nassert abs(mse - _mse(y_test, _p)) < 1e-9, f"mse is {mse}. Fit on the training set and score the predictions for X_test."\nassert abs(r2 - _r2(y_test, _p)) < 1e-9, f"r2 is {r2}. Use r2_score(y_test, preds)"',
      hint: 'model.fit(X_train, y_train); preds = model.predict(X_test); mse = mean_squared_error(y_test, preds); r2 = r2_score(y_test, preds)',
      sol: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_squared_error, r2_score\n\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 10, 50)\ny = 3 * x + 5 + rng.normal(0, 2, 50)\nX = x.reshape(-1, 1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\npreds = model.predict(X_test)\nmse = mean_squared_error(y_test, preds)\nr2 = r2_score(y_test, preds)\nprint(mse, r2)',
      why: 'The data is a line plus noise, so R² is high but not 1. The MSE is about the noise\'s variance (2² = 4): the part no line can explain.' },
    { t: 'multi', q: 'For which problems is linear regression a reasonable first model? Choose all that apply.', a: ['Predicting a house price from its size', 'Predicting a test score from hours studied', 'Deciding whether a photo shows a cat or a dog', 'Sorting emails into folders'], c: [0, 1],
      why: 'Linear regression predicts a number. Cat or dog and email folders are classification problems.' },
    { t: 'type', q: 'Round 1 style: ŷ = 2x₁ − 3x₂ + 7. What is the prediction for x₁ = 5 and x₂ = 4?', ans: ['5', '5.0'], ph: 'a number', why: '2 × 5 − 3 × 4 + 7 = 10 − 12 + 7 = 5.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does model.fit(X, y) do?', a: ['Trains the model on the data', 'Makes predictions', 'Splits the data', 'Scores the model'], c: 0 },
    { q: 'Why does X = [1, 2, 3] cause an error in scikit-learn?', a: ['X must be 2D: one row per example', 'Lists are not allowed', 'There are too few examples', 'The numbers must be decimals'], c: 0 },
    { q: 'R² = 1 means:', a: ['The predictions are perfect on that data', 'The model guesses the average', 'There is 1 feature', 'The MSE is 1'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '4.3', title: 'Classification', tagline: 'Logistic regression, k-nearest neighbors and decision trees, scored with accuracy and a confusion matrix',
  goal: 'Train logistic regression, k-nearest neighbors and decision tree classifiers, read predicted probabilities, and score them with accuracy and a confusion matrix.',
  learn: [
    { h: 'Logistic regression: a yes or no with a probability', html: `<p>Despite the name, <b>logistic regression</b> is a <b>classifier</b>. It computes w · x + b like linear regression, then squeezes it into a probability between 0 and 1 with the <b>sigmoid</b> function. If the probability is above 0.5, it predicts class 1.</p>
      <p><code>predict</code> gives the class; <code>predict_proba</code> gives the probability of each class.</p>`,
      run: 'from sklearn.linear_model import LogisticRegression\n\nX = [[1], [2], [3], [4], [6], [7], [8], [9]]   # hours studied\ny = [0, 0, 0, 0, 1, 1, 1, 1]                   # 1 = passed\nmodel = LogisticRegression().fit(X, y)\nprint(model.predict([[2], [5], [8]]))\nprint(model.predict_proba([[5]]).round(2))     # [P(fail), P(pass)]' },
    { h: 'k-nearest neighbors and decision trees', html: `<ul><li><b>k-nearest neighbors (KNN)</b> finds the k training examples closest to a new point and lets them vote. No equation, just distance. Small k follows the data closely (risk of overfitting); large k smooths it out.</li>
      <li>A <b>decision tree</b> asks a series of yes/no questions about the features, like "petal length &lt; 2.5?", until it reaches an answer. It is easy to explain but can overfit if it grows too deep.</li></ul>
      <p>The <b>iris</b> dataset (150 flowers, 4 measurements, 3 species) is the classic first classification dataset, and it is built into scikit-learn.</p>`,
      run: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\nprint(X.shape, sorted(set(y.tolist())))\nknn = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\ntree = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nprint("KNN test accuracy:", round(knn.score(X_test, y_test), 3))\nprint("tree test accuracy:", round(tree.score(X_test, y_test), 3))' },
    { h: 'Scoring a classifier', html: `<p><code>accuracy_score(y_test, preds)</code> is the fraction right. <code>confusion_matrix(y_test, preds)</code> shows the counts from Unit 3: for two classes it is <code>[[TN, FP], [FN, TP]]</code>, rows = true class, columns = predicted class.</p>
      <p>Never use MSE for a classifier: the labels are categories, not amounts.</p>`,
      run: 'from sklearn.metrics import accuracy_score, confusion_matrix\n\ny_true = [1, 0, 1, 1, 0, 0, 1, 0]\ny_pred = [1, 0, 0, 1, 0, 1, 1, 0]\nprint(accuracy_score(y_true, y_pred))\nprint(confusion_matrix(y_true, y_pred))\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint("TP", tp, "FP", fp, "FN", fn, "TN", tn)' }
  ],
  vocab: [['classifier', 'a model that predicts a category', 'clasificador'],
    ['logistic regression', 'a classifier that turns w · x + b into a probability with the sigmoid function', 'regresión logística'],
    ['sigmoid', 'a function that squeezes any number into the range 0 to 1', 'sigmoide'],
    ['probability threshold', 'the cutoff (usually 0.5) above which the model predicts class 1', 'umbral de probabilidad'],
    ['k-nearest neighbors', 'a classifier that lets the k closest training examples vote', 'k vecinos más cercanos'],
    ['decision tree', 'a model that asks a series of yes/no questions about the features', 'árbol de decisión'],
    ['confusion matrix', 'a table of true and predicted classes', 'matriz de confusión']],
  frames: ['The model predicts class ___ because the probability is ___.', 'With k = ___, the neighbors vote ___.', 'The confusion matrix shows ___ false positives, which means ___.'],
  recap: 'Logistic regression turns w · x + b into a probability with the sigmoid and predicts 1 above 0.5. KNN lets the k nearest examples vote, and a decision tree asks yes/no questions. Score classifiers with accuracy_score and confusion_matrix, not MSE.',
  challenges: [
    { t: 'mc', q: 'Logistic regression is used for which kind of problem?', a: ['Classification', 'Regression of prices', 'Unsupervised grouping', 'Sorting a list'], c: 0,
      why: 'The name says regression, but it predicts a class from a probability.' },
    { t: 'type', q: 'A logistic regression model gives P(spam) = 0.83 with the usual 0.5 threshold. What class does it predict: spam or not spam?', ans: ['spam', '1'], ph: 'spam or not spam', why: '0.83 is above 0.5, so it predicts spam.' },
    { t: 'code', title: 'First classifier', q: 'Train a <code>LogisticRegression</code> on hours studied, then store its predictions for 1 hour and 9 hours in <code>preds</code>.',
      start: 'from sklearn.linear_model import LogisticRegression\n\nX = [[1], [2], [3], [4], [6], [7], [8], [9]]\ny = [0, 0, 0, 0, 1, 1, 1, 1]\nmodel = LogisticRegression()\n# fit, then predict for [[1], [9]]\n\npreds = \nprint(preds)\n',
      test: 'assert list(preds) == [0, 1], f"preds is {list(preds)}. Fit the model, then model.predict([[1], [9]])"',
      hint: 'model.fit(X, y), then preds = model.predict([[1], [9]])',
      sol: 'from sklearn.linear_model import LogisticRegression\n\nX = [[1], [2], [3], [4], [6], [7], [8], [9]]\ny = [0, 0, 0, 0, 1, 1, 1, 1]\nmodel = LogisticRegression()\nmodel.fit(X, y)\npreds = model.predict([[1], [9]])\nprint(preds)',
      why: '1 hour is deep in the fail group and 9 hours in the pass group, so the predictions are 0 and 1.' },
    { t: 'code', title: 'Probability of passing', q: 'Store the model\'s probability that a student who studied <b>5 hours</b> passes in <code>p_pass</code> (one number between 0 and 1).',
      start: 'from sklearn.linear_model import LogisticRegression\n\nX = [[1], [2], [3], [4], [6], [7], [8], [9]]\ny = [0, 0, 0, 0, 1, 1, 1, 1]\nmodel = LogisticRegression().fit(X, y)\np_pass = \nprint(p_pass)\n',
      test: 'import numpy as np\nassert np.size(p_pass) == 1, f"p_pass is {p_pass}. predict_proba gives [P(fail), P(pass)] for each row: take [0][1]"\nassert abs(float(p_pass) - model.predict_proba([[5]])[0][1]) < 1e-9, "Use model.predict_proba([[5]])[0][1]"',
      hint: 'model.predict_proba([[5]])[0][1]', sol: 'from sklearn.linear_model import LogisticRegression\n\nX = [[1], [2], [3], [4], [6], [7], [8], [9]]\ny = [0, 0, 0, 0, 1, 1, 1, 1]\nmodel = LogisticRegression().fit(X, y)\np_pass = model.predict_proba([[5]])[0][1]\nprint(p_pass)',
      why: '5 hours sits right between the groups, so the probability is close to 0.5. Column 1 of predict_proba is class 1, pass.' },
    { t: 'mc', q: 'KNN with k = 5 looks at a new point. Its 5 nearest neighbors are cat, dog, cat, cat, dog. What does it predict?', a: ['cat', 'dog', 'It cannot decide', 'Both'], c: 0,
      why: 'The neighbors vote: 3 cats beat 2 dogs.' },
    { t: 'code', title: 'Iris with KNN', q: 'Train a <code>KNeighborsClassifier</code> with <code>n_neighbors=3</code> on the iris training set, and store its test accuracy in <code>acc</code>.',
      start: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\n\nmodel = \nacc = \nprint(acc)\n',
      test: 'from sklearn.neighbors import KNeighborsClassifier as _K\n_a = _K(n_neighbors=3).fit(X_train, y_train).score(X_test, y_test)\nassert abs(acc - _a) < 1e-9, f"acc is {acc}. Fit on X_train, y_train and score on X_test, y_test with n_neighbors=3."',
      hint: 'model = KNeighborsClassifier(n_neighbors=3).fit(X_train, y_train), then acc = model.score(X_test, y_test)',
      sol: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\n\nmodel = KNeighborsClassifier(n_neighbors=3).fit(X_train, y_train)\nacc = model.score(X_test, y_test)\nprint(acc)',
      why: 'The three iris species are well separated by their measurements, so even this simple model gets almost every test flower right.' },
    { t: 'code', title: 'Wrong score', q: 'This classifier is scored with MSE, which makes no sense for categories. Fix it so <code>score</code> is the test <b>accuracy</b>.',
      start: IRIS + 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import mean_squared_error, accuracy_score\n\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\npreds = model.predict(X_test)\nscore = mean_squared_error(y_test, preds)\nprint(score)\n',
      test: 'from sklearn.metrics import accuracy_score as _acc\nassert abs(score - _acc(y_test, preds)) < 1e-9, f"score is {score}. Use accuracy_score(y_test, preds)"',
      hint: 'score = accuracy_score(y_test, preds)', sol: IRIS + 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import mean_squared_error, accuracy_score\n\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\npreds = model.predict(X_test)\nscore = accuracy_score(y_test, preds)\nprint(score)',
      why: 'Species 0, 1 and 2 are names, not amounts: predicting 2 instead of 0 is not "twice as wrong". Accuracy counts right and wrong.' },
    { t: 'sort', q: 'Which model fits each description?', bins: ['Logistic regression', 'KNN', 'Decision tree'],
      items: [['Lets the closest training examples vote', 1], ['Turns w · x + b into a probability', 0], ['Asks a series of yes/no questions', 2], ['Gets slow on huge datasets because it measures distance to every example', 1], ['Easy to draw as a flowchart', 2]],
      why: 'KNN is about distance and voting, logistic regression about a weighted sum and the sigmoid, and a tree about questions.' },
    { t: 'code', title: 'Confusion matrix', q: 'Use <code>confusion_matrix</code> and store the four counts in <code>tn</code>, <code>fp</code>, <code>fn</code> and <code>tp</code>.',
      start: 'from sklearn.metrics import confusion_matrix\n\ny_true = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0]\ny_pred = [1, 0, 0, 1, 0, 1, 1, 0, 1, 1]\ntn, fp, fn, tp = \nprint(tn, fp, fn, tp)\n',
      test: 'assert (tn, fp, fn, tp) == (3, 2, 1, 4), f"You got tn={tn}, fp={fp}, fn={fn}, tp={tp}. Use confusion_matrix(y_true, y_pred).ravel()"',
      hint: 'confusion_matrix(y_true, y_pred).ravel() gives tn, fp, fn, tp in that order', sol: 'from sklearn.metrics import confusion_matrix\n\ny_true = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0]\ny_pred = [1, 0, 0, 1, 0, 1, 1, 0, 1, 1]\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint(tn, fp, fn, tp)',
      why: 'The matrix is [[TN, FP], [FN, TP]] = [[3, 2], [1, 4]], and ravel flattens it in that order.' },
    { t: 'mc', q: 'KNN with k = 1 scores 100% on the training set and much lower on the test set. What should you try?', a: ['A larger k, like 5 or 7', 'k = 0', 'Train on the test set', 'Remove the test set'], c: 0,
      why: 'With k = 1 each training point is its own nearest neighbor, so it memorizes. A larger k smooths the decision.' },
    { t: 'type', q: 'Round 1 style: the sigmoid is σ(z) = 1 ÷ (1 + e^(−z)). What is σ(0)?', ans: ['0.5', '.5', '1/2'], ph: 'a number', why: 'e⁰ = 1, so σ(0) = 1 ÷ (1 + 1) = 0.5: exactly on the threshold.' },
    { t: 'multi', q: 'Which of these are true about decision trees? Choose all that apply.', a: ['They can overfit if they grow very deep', 'max_depth limits how many questions they ask', 'They need the features to be scaled first', 'They can only handle two classes'], c: [0, 1],
      why: 'Deep trees memorize; max_depth stops that. Trees compare one feature at a time, so scaling does not matter, and they handle many classes.' }
  ],
  teacher: { classwork: { D: [
    { q: 'predict_proba([[5]]) returns [[0.3, 0.7]]. What is P(class 1)?', a: ['0.7', '0.3', '5', '1.0'], c: 0 },
    { q: 'In KNN, what does k mean?', a: ['How many nearest neighbors vote', 'How many classes there are', 'The learning rate', 'The number of features'], c: 0 },
    { q: 'Which metric fits a classifier?', a: ['Accuracy', 'MSE', 'RMSE', 'MAE'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '4.4', title: 'Mini Mock Round 1', tagline: 'A mixed review of Units 1 to 4 in the style of USAAIO Round 1, with full machine learning pipelines',
  goal: 'Solve Round 1 style questions from all four units under time pressure, and build complete pipelines: load, clean, split, train, score and tune.',
  learn: [
    { h: 'How Round 1 works', html: `<p>USAAIO Round 1 is online and has two parts:</p>
      <ul><li>A <b>non-coding part</b>: multiple-choice and fill-in questions on Python, math and machine learning ideas. Fill-in answers are often whole numbers from 000 to 999.</li>
      <li>A <b>coding part</b> in Google Colab: load data, train models with scikit-learn (and, at higher levels, PyTorch) and report results.</li></ul>
      <p>Check <a href="https://www.usaaio.org/" target="_blank" rel="noopener">usaaio.org</a> for this year\'s exact rules, timing and scoring. The questions in this lesson are practice in that style, not real exam questions.</p>` },
    { h: 'The full pipeline', html: `<p>Nearly every coding problem follows the same pipeline. Know it by heart:</p>
      <ol><li><b>Load</b> the data (<code>pd.read_csv</code> or a built-in dataset).</li><li><b>Clean</b> it: missing values, duplicates, text to numbers.</li><li><b>Split</b> into training and test sets.</li><li><b>Train</b> a model on the training set.</li><li><b>Score</b> on the test set, then <b>tune</b> a setting like k or max_depth and compare.</li></ol>`,
      run: 'import pandas as pd\nimport numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({\n    "hours": [1, 2, 3, 4, 5, np.nan, 7, 8, 9, 10, 11],\n    "score": [52, 57, 61, 66, 70, 75, 79, 84, 88, 93, 97]\n})\ndf["hours"] = df["hours"].fillna(df["hours"].median())          # clean\nX_train, X_test, y_train, y_test = train_test_split(df[["hours"]], df["score"], test_size=0.3, random_state=0)  # split\nmodel = LinearRegression().fit(X_train, y_train)                # train\nprint("test R2:", round(model.score(X_test, y_test), 3))         # score' },
    { h: 'Exam habits', html: `<ul><li><b>Read the question twice.</b> Train or test? Accuracy or error? Probability or count?</li>
      <li><b>Set random_state</b> so your results are the same every run.</li>
      <li><b>Never touch the test set</b> until the final score.</li>
      <li><b>Check by hand</b> when you can: a quick mental estimate catches most bugs.</li>
      <li><b>Skip and come back</b>: no single question is worth getting stuck on.</li></ul>`,
      tip: 'Try this lesson\'s challenges against a clock: about 2 minutes for each non-coding question and 6 minutes for each coding one.' }
  ],
  vocab: [['pipeline', 'the full sequence of steps from raw data to a scored model', 'flujo de trabajo (pipeline)'],
    ['hyperparameter', 'a setting you choose before training, like k or max_depth', 'hiperparámetro'],
    ['tuning', 'trying different hyperparameters and keeping the best', 'ajuste de hiperparámetros'],
    ['baseline', 'a very simple model (like always guessing the average) to beat', 'línea base'],
    ['data leakage', 'when information from the test set sneaks into training', 'fuga de datos'],
    ['random_state', 'a seed that makes random steps the same every run', 'semilla aleatoria']],
  frames: ['The first step of my pipeline is ___ because ___.', 'I chose k = ___ because ___.', 'My answer is reasonable because ___.'],
  recap: 'Round 1 has a non-coding part (Python, math and ML ideas) and a Colab coding part. The pipeline is load, clean, split, train, score and tune. Read carefully, set random_state, keep the test set untouched, and check answers by estimating.',
  challenges: [
    { t: 'type', scene: { py: 'nums = [4, 8, 15, 16, 23, 42]\nprint(sum(nums[1:4]))' }, q: 'Unit 1 review: what does this print?', ans: ['39'], ph: 'the output', why: 'nums[1:4] is [8, 15, 16], and 8 + 15 + 16 = 39.' },
    { t: 'type', q: 'Unit 2 review: an array has shape (40, 5). How many numbers does it hold? Give a three-digit answer.', ans: ['200'], ph: '000 to 999', why: '40 × 5 = 200.' },
    { t: 'type', q: 'Unit 3 review: what is the derivative of f(x) = 5x² at x = 3? Give a three-digit answer.', ans: ['030', '30'], ph: '000 to 999', why: 'The derivative is 10x, and 10 × 3 = 30, entered as 030.' },
    { t: 'mc', q: 'Unit 3 review: a disease test has TP = 45, FN = 5, FP = 15. What is its recall?', a: ['0.9', '0.75', '0.25', '0.1'], c: 0,
      why: 'Recall = TP ÷ (TP + FN) = 45 ÷ 50 = 0.9. (Precision would be 45 ÷ 60 = 0.75.)' },
    { t: 'code', title: 'Full pipeline', q: 'Build the full pipeline on iris: split with <code>test_size=0.3</code> and <code>random_state=6</code>, train a <code>DecisionTreeClassifier(max_depth=3, random_state=0)</code>, and store its test accuracy in <code>acc</code>.',
      start: 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = load_iris(return_X_y=True)\n# split, train, score\n\nacc = \nprint(acc)\n',
      test: 'from sklearn.model_selection import train_test_split as _s\nfrom sklearn.tree import DecisionTreeClassifier as _T\n_a, _b, _c, _d = _s(X, y, test_size=0.3, random_state=6)\n_acc = _T(max_depth=3, random_state=0).fit(_a, _c).score(_b, _d)\nassert abs(acc - _acc) < 1e-9, f"acc is {acc}, expected {_acc:.4f}. Check the split settings and score on the test set."',
      hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=6), then fit the tree and use .score(X_test, y_test)',
      sol: 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=6)\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nacc = model.score(X_test, y_test)\nprint(acc)',
      why: 'Load, split, train, score: the same four steps as every Round 1 coding problem.' },
    { t: 'code', title: 'Clean, then train', q: 'Fill the missing <code>hours</code> with the median, train a <code>LinearRegression</code> on all rows, and store the predicted score for <b>11 hours</b> in <code>pred</code> (one number).',
      start: 'import pandas as pd\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({\n    "hours": [1, 2, 3, np.nan, 5, 6],\n    "score": [50, 55, 60, 62, 70, 75]\n})\n# 1. fill missing hours with the median\n\n# 2. train and predict\nmodel = \npred = \nprint(pred)\n',
      test: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression as _LR\nassert df["hours"].isna().sum() == 0, "Fill the missing hours and store the result back in df[\\"hours\\"]"\nassert df["hours"].iloc[3] == 3, "The median of 1, 2, 3, 5 and 6 is 3"\n_p = _LR().fit(df[["hours"]], df["score"]).predict(pd.DataFrame({"hours": [11]}))[0]\nassert np.size(pred) == 1 and abs(float(np.ravel(pred)[0]) - _p) < 1e-6, f"pred is {pred}, expected about {_p:.2f}"',
      hint: 'df["hours"] = df["hours"].fillna(df["hours"].median()); model = LinearRegression().fit(df[["hours"]], df["score"]); pred = model.predict(pd.DataFrame({"hours": [11]}))[0]',
      sol: 'import pandas as pd\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({\n    "hours": [1, 2, 3, np.nan, 5, 6],\n    "score": [50, 55, 60, 62, 70, 75]\n})\ndf["hours"] = df["hours"].fillna(df["hours"].median())\nmodel = LinearRegression().fit(df[["hours"]], df["score"])\npred = model.predict(pd.DataFrame({"hours": [11]}))[0]\nprint(pred)',
      why: 'scikit-learn refuses NaN, so cleaning comes first. The model then extends the trend to 11 hours.' },
    { t: 'mc', q: 'You try max_depth = 1, 2, 3, ..., 10 and pick the one with the best <b>test</b> accuracy, then report that accuracy as your final result. What is the problem?', a: ['The test set helped choose the model, so the final score is too optimistic', 'Nothing, that is the right method', 'max_depth cannot be tuned', 'You should pick the worst depth'], c: 0,
      why: 'Choosing with the test set leaks it into the model choice. Tune with a separate validation set or cross-validation, and keep the test set for one final check.' },
    { t: 'code', title: 'Debug the pipeline', q: 'The task asks for the <b>test</b> accuracy, but this code reports something else. Fix it.',
      start: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score\n\nmodel = KNeighborsClassifier(n_neighbors=7).fit(X_train, y_train)\nacc = accuracy_score(y_train, model.predict(X_train))\nprint(acc)\n',
      test: 'from sklearn.metrics import accuracy_score as _a\nassert abs(acc - _a(y_test, model.predict(X_test))) < 1e-9, f"acc is {acc}. Score the predictions for X_test against y_test."',
      hint: 'acc = accuracy_score(y_test, model.predict(X_test))', sol: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score\n\nmodel = KNeighborsClassifier(n_neighbors=7).fit(X_train, y_train)\nacc = accuracy_score(y_test, model.predict(X_test))\nprint(acc)',
      why: 'It scored the training set. Both the true labels and the predictions must come from the test set.' },
    { t: 'type', q: 'A dataset has 90 spam and 910 normal emails. A model always says "normal". What is its accuracy, as a percent? Give a three-digit answer.', ans: ['091', '91', '91%'], ph: '000 to 999',
      why: '910 ÷ 1000 = 91%, entered as 091. High accuracy, zero recall: always check a baseline like this.' },
    { t: 'code', title: 'Pick the best k', q: 'Try <code>n_neighbors</code> = 1, 3, 5, 7 and 9 on the iris split. Store the k with the highest test accuracy in <code>best_k</code> (the smallest k if there is a tie) and that accuracy in <code>best_acc</code>.',
      start: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\n\nbest_k = None\nbest_acc = 0\nfor k in [1, 3, 5, 7, 9]:\n    model = KNeighborsClassifier(n_neighbors=k).fit(X_train, y_train)\n    acc = model.score(X_test, y_test)\n    # keep the best k\n\nprint(best_k, best_acc)\n',
      test: 'from sklearn.neighbors import KNeighborsClassifier as _K\n_bk, _ba = None, 0\nfor _k in [1, 3, 5, 7, 9]:\n    _a = _K(n_neighbors=_k).fit(X_train, y_train).score(X_test, y_test)\n    if _a > _ba: _bk, _ba = _k, _a\nassert best_k == _bk and abs(best_acc - _ba) < 1e-9, f"You got best_k={best_k}, best_acc={best_acc}. Inside the loop: if acc > best_acc, update both."',
      hint: 'Inside the loop: if acc > best_acc: best_k = k and best_acc = acc',
      sol: IRIS + 'from sklearn.neighbors import KNeighborsClassifier\n\nbest_k = None\nbest_acc = 0\nfor k in [1, 3, 5, 7, 9]:\n    model = KNeighborsClassifier(n_neighbors=k).fit(X_train, y_train)\n    acc = model.score(X_test, y_test)\n    if acc > best_acc:\n        best_k = k\n        best_acc = acc\n\nprint(best_k, best_acc)',
      why: 'A loop over a hyperparameter is the simplest kind of tuning. Using > keeps the first (smallest) k on a tie.' },
    { t: 'order', q: 'Put the steps of the full pipeline in order.',
      items: ['Load the data', 'Clean it: fill missing values, remove duplicates', 'Split into training and test sets', 'Train the model on the training set', 'Score it on the test set'],
      why: 'Load, clean, split, train, score.' },
    { t: 'multi', q: 'Final review: which statements are true? Choose all that apply.', a: ['Gradient descent steps against the slope', 'A model should be scored on data it never trained on', 'MSE is a good metric for a cat-or-dog classifier', 'Logistic regression outputs a probability'], c: [0, 1, 3],
      why: 'MSE is for numbers; a classifier needs accuracy, precision, recall or a confusion matrix. The other three are core ideas from Units 3 and 4.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What are the two parts of USAAIO Round 1?', a: ['A non-coding part and a Colab coding part', 'Two essays', 'A spelling test and a math test', 'Only coding'], c: 0 },
    { q: 'Which comes first in the pipeline?', a: ['Clean the data', 'Score the model', 'Tune k', 'Report the result'], c: 0 },
    { q: 'Why set random_state?', a: ['So random steps give the same result every run', 'To make the model more accurate', 'To pick the best model', 'It is required to train'], c: 0 }
  ] } }
});
})(window.AIO);
