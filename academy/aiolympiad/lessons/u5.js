// AI Olympiad Classroom Edition · Unit 5: More Classical ML (intermediate level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js. Builds on Unit 4: scaling and pipelines, cross-validation and tuning, regularization and
// polynomial features, and unsupervised learning with k-means and PCA, all in scikit-learn.
(function(AIO){

const WINE = 'from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_wine(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n';
const IRIS = 'from sklearn.datasets import load_iris\n\nX, y = load_iris(return_X_y=True)\n';
const LASSO = 'import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(100, 5))                         # 5 features\ny = 3 * X[:, 0] - 2 * X[:, 2] + rng.normal(0, 0.5, 100)   # only features 0 and 2 matter\n';

AIO.lesson({
  id: '5.1', title: 'Feature Scaling and Pipelines', tagline: 'Put features on the same scale, avoid leakage, chain steps with a pipeline, and one-hot encode categories',
  goal: 'Explain why distance-based models need scaled features, standardize data with StandardScaler fitted on the training set only, chain steps with make_pipeline, and one-hot encode a category column.',
  learn: [
    { h: 'Why scale?', html: `<p>KNN measures <b>distance</b>. If one feature is income in dollars (tens of thousands) and another is age in years (tens), income swamps the distance and age barely counts. The same happens to any model that uses distances or gradient descent.</p>
      <p><b>Standardizing</b> rescales each feature to mean 0 and standard deviation 1: <b>z = (x − mean) ÷ std</b>. A z of 2 means "two standard deviations above average", whatever the original units.</p>
      <p>Decision trees compare one feature at a time, so they do not need scaling.</p>`,
      run: 'import numpy as np\n\nx = np.array([2, 4, 6, 8])\nz = (x - x.mean()) / x.std()\nprint(z)                  # mean 0, std 1\nprint(z.mean(), z.std())' },
    { h: 'Fit the scaler on the training set only', html: `<p><code>StandardScaler</code> learns the mean and std with <code>fit</code>, then applies them with <code>transform</code>. Learn them from the <b>training set only</b>, then transform both sets. Fitting on all the data lets test-set information leak into training.</p>
      <p>A <b>pipeline</b> does this for you: <code>make_pipeline(StandardScaler(), KNeighborsClassifier())</code> scales, then classifies, and fitting the pipeline fits the scaler on the training data only.</p>`,
      run: WINE + 'from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nraw = KNeighborsClassifier().fit(X_train, y_train)\nscaled = make_pipeline(StandardScaler(), KNeighborsClassifier()).fit(X_train, y_train)\nprint("feature ranges:", X.min(axis=0)[[4, 12]], X.max(axis=0)[[4, 12]])\nprint("KNN raw:   ", round(raw.score(X_test, y_test), 3))\nprint("KNN scaled:", round(scaled.score(X_test, y_test), 3))' },
    { h: 'Categories become columns', html: `<p>Models need numbers. A category like color = red, green or blue should not become 0, 1, 2, because that says blue is "twice" green. Instead, <b>one-hot encoding</b> makes one 0/1 column per category.</p>
      <p>In pandas: <code>pd.get_dummies(df, columns=["color"])</code>. In scikit-learn: <code>OneHotEncoder</code>.</p>`,
      run: 'import pandas as pd\n\ndf = pd.DataFrame({"size": [3, 5, 2, 4], "color": ["red", "blue", "green", "red"]})\nprint(pd.get_dummies(df, columns=["color"], dtype=int))' }
  ],
  vocab: [['feature scaling', 'putting features on similar ranges so none dominates', 'escalado de características'],
    ['standardize', 'rescale a feature to mean 0 and standard deviation 1', 'estandarizar'],
    ['z-score', '(x − mean) ÷ std: how many standard deviations from average', 'puntuación z'],
    ['fit and transform', 'learn settings from data (fit), then apply them (transform)', 'ajustar y transformar'],
    ['pipeline', 'a chain of steps (like scaling then a model) that acts as one model', 'pipeline (cadena de pasos)'],
    ['one-hot encoding', 'one 0/1 column per category', 'codificación one-hot'],
    ['data leakage', 'when test-set information sneaks into training', 'fuga de datos']],
  frames: ['This model needs scaling because ___.', 'The scaler is fitted on the training set because ___.', 'One-hot encoding is better than 0, 1, 2 here because ___.'],
  recap: 'Distance-based models need scaled features. Standardize with z = (x − mean) ÷ std, fitting the scaler on the training set only; a pipeline does that automatically. One-hot encode categories instead of numbering them.',
  challenges: [
    { t: 'type', q: 'A feature has mean 50 and standard deviation 10. What is the z-score of x = 70?', ans: ['2', '2.0'], ph: 'a number', why: '(70 − 50) ÷ 10 = 2: two standard deviations above the mean.' },
    { t: 'multi', q: 'Which models usually need scaled features? Choose all that apply.', a: ['k-nearest neighbors', 'Models trained with gradient descent', 'Decision trees', 'Random forests'], c: [0, 1],
      why: 'KNN uses distances and gradient descent takes steps sized by each feature. Trees split one feature at a time, so scale does not change them.' },
    { t: 'code', title: 'Standardize by hand', q: 'Store the standardized version of <code>x</code> in <code>z</code>: subtract the mean, then divide by the standard deviation.',
      start: 'import numpy as np\n\nx = np.array([10, 20, 30, 40, 50])\nz = \nprint(z)\n',
      test: 'import numpy as np\nassert np.allclose(z, (x - x.mean()) / x.std()), f"z is {z}. Use (x - x.mean()) / x.std()"\nassert abs(z.mean()) < 1e-9 and abs(z.std() - 1) < 1e-9, "z should have mean 0 and std 1"',
      hint: 'z = (x - x.mean()) / x.std()', sol: 'import numpy as np\n\nx = np.array([10, 20, 30, 40, 50])\nz = (x - x.mean()) / x.std()\nprint(z)',
      why: 'The mean is 30 and the std is about 14.14, so 30 becomes 0 and 50 becomes about 1.41.' },
    { t: 'code', title: 'Scaler leak', q: 'This scaler learns the mean and std from <b>all</b> the data, including the test set. Fix it so it learns only from the training set, then transforms both.',
      start: WINE + 'from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nscaler.fit(X)\nX_train_s = scaler.transform(X_train)\nX_test_s = scaler.transform(X_test)\nprint(X_train_s.mean().round(3))\n',
      test: 'import numpy as np\nc = _code.replace(" ", "")\nassert "scaler.fit(X)" not in c, "Do not fit on X, the full data"\nassert np.allclose(scaler.mean_, X_train.mean(axis=0)), "Fit the scaler on X_train"\nassert np.allclose(X_test_s, (X_test - X_train.mean(axis=0)) / X_train.std(axis=0)), "Transform X_test with the training-set scaler"',
      hint: 'scaler.fit(X_train)', sol: WINE + 'from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nscaler.fit(X_train)\nX_train_s = scaler.transform(X_train)\nX_test_s = scaler.transform(X_test)\nprint(X_train_s.mean().round(3))',
      why: 'The test set stands for future data you have not seen. Its mean and std must not shape the training.' },
    { t: 'mc', q: 'A color column has values red, green and blue. Why not just code them as 0, 1 and 2?', a: ['The model would treat blue as "more" than green, which means nothing', 'Numbers are not allowed in features', 'It uses too much memory', 'scikit-learn would crash'], c: 0,
      why: 'Numbering invents an order and distances between categories. One-hot columns treat each color as separate.' },
    { t: 'code', title: 'Scaling helps KNN', q: 'Store the test accuracy of plain KNN in <code>acc_raw</code>, and of a pipeline that standardizes first in <code>acc_scaled</code>.',
      start: WINE + 'from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nraw = KNeighborsClassifier().fit(X_train, y_train)\nacc_raw = raw.score(X_test, y_test)\nscaled = \nacc_scaled = \nprint(acc_raw, acc_scaled)\n',
      test: 'assert acc_scaled > acc_raw + 0.15, f"acc_scaled is {acc_scaled}. Use make_pipeline(StandardScaler(), KNeighborsClassifier()), fit it, then score it."\nassert abs(acc_scaled - 1.0) < 1e-9, f"acc_scaled is {acc_scaled}"',
      hint: 'scaled = make_pipeline(StandardScaler(), KNeighborsClassifier()).fit(X_train, y_train), then acc_scaled = scaled.score(X_test, y_test)',
      sol: WINE + 'from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nraw = KNeighborsClassifier().fit(X_train, y_train)\nacc_raw = raw.score(X_test, y_test)\nscaled = make_pipeline(StandardScaler(), KNeighborsClassifier()).fit(X_train, y_train)\nacc_scaled = scaled.score(X_test, y_test)\nprint(acc_raw, acc_scaled)',
      why: 'One wine feature (proline) is in the hundreds to thousands while others are below 1, so raw distances ignore most features. Scaling jumps accuracy from about 0.72 to 1.0.' },
    { t: 'order', q: 'Put the steps in order to scale data correctly without a pipeline.',
      items: ['Split the data into training and test sets', 'Fit the scaler on the training set', 'Transform the training set and the test set', 'Train the model on the scaled training set', 'Score it on the scaled test set'],
      why: 'Split first, so the scaler only ever learns from the training set.' },
    { t: 'code', title: 'One-hot encode', q: 'One-hot encode the <code>color</code> column with <code>pd.get_dummies</code>, and store the result in <code>encoded</code>.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({"size": [3, 5, 2, 4, 1], "color": ["red", "blue", "green", "red", "blue"]})\nencoded = \nprint(encoded)\n',
      test: 'cols = sorted(encoded.columns)\nassert cols == ["color_blue", "color_green", "color_red", "size"], f"The columns are {list(encoded.columns)}. Use pd.get_dummies(df, columns=[\\"color\\"])"\nassert int(encoded["color_red"].sum()) == 2, "There are two red rows"',
      hint: 'encoded = pd.get_dummies(df, columns=["color"])', sol: 'import pandas as pd\n\ndf = pd.DataFrame({"size": [3, 5, 2, 4, 1], "color": ["red", "blue", "green", "red", "blue"]})\nencoded = pd.get_dummies(df, columns=["color"])\nprint(encoded)',
      why: 'Three colors become three columns. Each row has a 1 (True) in exactly one of them.' },
    { t: 'type', q: 'A column has 7 different categories. How many columns does one-hot encoding make from it?', ans: ['7'], ph: 'a number', why: 'One column per category. (Some setups drop one column, since it can be worked out from the others, which gives 6.)' },
    { t: 'mc', q: 'What does fitting a pipeline <code>make_pipeline(StandardScaler(), KNeighborsClassifier())</code> on X_train do?', a: ['Fits the scaler on X_train, scales X_train, then fits KNN on the result', 'Fits KNN, then the scaler', 'Scales the test set', 'Only fits the scaler'], c: 0,
      why: 'Each step is fitted in order on the training data, and predict applies the same steps to new data.' },
    { t: 'sort', q: 'Which preprocessing step fixes each problem?', bins: ['Standardize', 'One-hot encode', 'Fill missing values'],
      items: [['Income is in dollars, age in years, and KNN ignores age', 0], ['A "city" column holds text names', 1], ['Some heights are NaN', 2], ['Gradient descent zigzags because features have wildly different ranges', 0], ['A "day of week" column has values Mon to Sun', 1]],
      why: 'Ranges call for scaling, categories for one-hot columns, and blanks for filling.' },
    { t: 'type', q: 'Round 1 style: min-max scaling maps x to (x − min) ÷ (max − min). A feature ranges from 20 to 70. What is the scaled value of 45?', ans: ['0.5', '.5', '1/2'], ph: 'a number', why: '(45 − 20) ÷ (70 − 20) = 25 ÷ 50 = 0.5.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Why does KNN need scaled features?', a: ['It uses distances, so a feature with a big range dominates', 'It cannot read decimals', 'It is a tree', 'It does not; scaling never matters'], c: 0 },
    { q: 'Which set should StandardScaler be fitted on?', a: ['The training set only', 'The test set', 'All the data', 'Neither'], c: 0 },
    { q: 'One-hot encoding turns a 4-category column into how many columns?', a: ['4', '1', '2', '16'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '5.2', title: 'Cross-Validation and Tuning', tagline: 'Score a model on several folds, use a validation set, and search for the best hyperparameters',
  goal: 'Estimate a model\'s performance with k-fold cross-validation, explain training, validation and test sets, and tune hyperparameters with a loop and with GridSearchCV.',
  learn: [
    { h: 'One split is not enough', html: `<p>A single train/test split can be lucky or unlucky. <b>k-fold cross-validation</b> splits the data into k folds, trains k times (each time testing on a different fold) and averages the k scores.</p>
      <p><code>cross_val_score(model, X, y, cv=5)</code> returns the 5 scores. Report their <b>mean</b> (and look at the spread).</p>`,
      run: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\n\nscores = cross_val_score(KNeighborsClassifier(n_neighbors=5), X, y, cv=5)\nprint(scores.round(3))\nprint("mean:", scores.mean().round(3), " std:", scores.std().round(3))' },
    { h: 'Train, validation and test', html: `<p>Choosing a hyperparameter (k, max_depth, alpha) by looking at test scores leaks the test set into your choice. The fix:</p>
      <ul><li><b>Training set</b>: fit the model.</li><li><b>Validation set</b> (or cross-validation on the training set): compare hyperparameters.</li><li><b>Test set</b>: one final score, at the very end.</li></ul>`,
      run: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nfor depth in range(1, 7):\n    s = cross_val_score(DecisionTreeClassifier(max_depth=depth, random_state=0), X, y, cv=5)\n    print("max_depth", depth, "cv mean", s.mean().round(3))' },
    { h: 'Grid search', html: `<p><code>GridSearchCV</code> tries every combination in a grid of hyperparameters with cross-validation and keeps the best. After fitting, <code>best_params_</code> holds the winner and <code>best_score_</code> its mean CV score. The fitted search object then predicts with the best model.</p>
      <p>The number of fits is (number of combinations) × (folds), so grids grow fast.</p>`,
      run: IRIS + 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\n\ngrid = {"max_depth": [1, 2, 3, 4], "min_samples_leaf": [1, 5]}\nsearch = GridSearchCV(DecisionTreeClassifier(random_state=0), grid, cv=5)\nsearch.fit(X, y)\nprint(search.best_params_, round(search.best_score_, 3))\nprint("fits:", 4 * 2 * 5)' }
  ],
  vocab: [['cross-validation', 'scoring a model on several train/test splits and averaging', 'validación cruzada'],
    ['fold', 'one of the k equal parts the data is split into', 'pliegue (fold)'],
    ['validation set', 'data used to compare hyperparameters, separate from the test set', 'conjunto de validación'],
    ['hyperparameter', 'a setting chosen before training, like k or max_depth', 'hiperparámetro'],
    ['grid search', 'trying every combination of hyperparameter values', 'búsqueda en malla'],
    ['best_params_', 'the winning hyperparameters after a grid search', 'mejores parámetros']],
  frames: ['Cross-validation is better than one split because ___.', 'The validation set is used for ___, and the test set for ___.', 'The grid search trains ___ models because ___.'],
  recap: 'k-fold cross-validation trains k times, testing on each fold once, and averages the scores. Compare hyperparameters with a validation set or cross-validation, and save the test set for one final score. GridSearchCV tries every combination; fits = combinations × folds.',
  challenges: [
    { t: 'type', q: '5-fold cross-validation gives scores 0.90, 0.80, 0.85, 0.95 and 0.90. What is the mean?', ans: ['0.88', '.88', '88%'], ph: 'a decimal', why: '(0.90 + 0.80 + 0.85 + 0.95 + 0.90) ÷ 5 = 4.40 ÷ 5 = 0.88.' },
    { t: 'mc', q: 'In 10-fold cross-validation, how many times is the model trained?', a: ['10', '1', '9', '100'], c: 0, why: 'Once per fold: each fold takes one turn as the test fold.' },
    { t: 'code', title: '5-fold scores', q: 'Store the 5-fold cross-validation scores of a <code>KNeighborsClassifier(n_neighbors=5)</code> on iris in <code>scores</code>, and their mean in <code>mean_score</code>.',
      start: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\n\nscores = \nmean_score = \nprint(scores, mean_score)\n',
      test: 'assert len(scores) == 5, f"scores has {len(scores)} values. Use cv=5"\nassert abs(mean_score - 0.97333) < 1e-4, f"mean_score is {mean_score}. Use scores.mean()"',
      hint: 'scores = cross_val_score(KNeighborsClassifier(n_neighbors=5), X, y, cv=5), then scores.mean()',
      sol: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\n\nscores = cross_val_score(KNeighborsClassifier(n_neighbors=5), X, y, cv=5)\nmean_score = scores.mean()\nprint(scores, mean_score)',
      why: 'The five fold scores range from about 0.93 to 1.0, and their mean is about 0.973.' },
    { t: 'code', title: 'Report the mean', q: 'This reports the <b>best</b> fold, which is too optimistic. Fix it so <code>result</code> is the mean of the fold scores.',
      start: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nscores = cross_val_score(DecisionTreeClassifier(max_depth=3, random_state=0), X, y, cv=5)\nresult = scores.max()\nprint(result)\n',
      test: 'assert abs(result - scores.mean()) < 1e-9, f"result is {result}. Use scores.mean()"', hint: 'result = scores.mean()',
      sol: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nscores = cross_val_score(DecisionTreeClassifier(max_depth=3, random_state=0), X, y, cv=5)\nresult = scores.mean()\nprint(result)',
      why: 'The point of cross-validation is a fair average. Picking the best fold brings back the luck you were trying to remove.' },
    { t: 'mc', q: 'You compare 20 values of k by their test-set accuracy and report the best one. Why is that score too optimistic?', a: ['The test set was used to choose k, so it is no longer unseen', 'k must be odd', 'Test sets are always too small', 'It is not optimistic'], c: 0,
      why: 'With enough tries, one k gets lucky on that test set. Choose with validation data; report the test score once.' },
    { t: 'code', title: 'Pick a depth with CV', q: 'For <code>max_depth</code> from 1 to 6, compute the mean 5-fold CV score of a <code>DecisionTreeClassifier(random_state=0)</code>. Store the depth with the highest mean in <code>best_depth</code> (the smallest if tied).',
      start: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nbest_depth = None\nbest = 0\nfor depth in range(1, 7):\n    s = cross_val_score(DecisionTreeClassifier(max_depth=depth, random_state=0), X, y, cv=5).mean()\n    # keep the best depth\n\nprint(best_depth, best)\n',
      test: 'assert best_depth == 4, f"best_depth is {best_depth}. Inside the loop: if s > best, update best and best_depth."',
      hint: 'if s > best: best = s and best_depth = depth',
      sol: IRIS + 'from sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nbest_depth = None\nbest = 0\nfor depth in range(1, 7):\n    s = cross_val_score(DecisionTreeClassifier(max_depth=depth, random_state=0), X, y, cv=5).mean()\n    if s > best:\n        best = s\n        best_depth = depth\n\nprint(best_depth, best)',
      why: 'Depth 1 underfits (about 0.67), the score rises to about 0.967 at depth 4, then levels off. Deeper is not always better.' },
    { t: 'type', q: 'A grid search tries 4 values of max_depth and 3 values of min_samples_leaf with 5-fold cross-validation. How many models does it train (not counting the final refit)?', ans: ['60'], ph: 'a number',
      near: ['^12$', 'That is the number of combinations. Each one is trained once per fold.'], why: '4 × 3 = 12 combinations, each trained 5 times: 60 fits.' },
    { t: 'code', title: 'Grid search', q: 'Use <code>GridSearchCV</code> with 5-fold CV to find the best <code>n_neighbors</code> from [1, 3, 5, 7, 9, 11] for KNN on iris. Store the winning k in <code>best_k</code>.',
      start: IRIS + 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\n\nsearch = \nsearch.fit(X, y)\nbest_k = \nprint(best_k, search.best_score_)\n',
      test: 'from sklearn.model_selection import GridSearchCV as _G\nfrom sklearn.neighbors import KNeighborsClassifier as _K\n_s = _G(_K(), {"n_neighbors": [1, 3, 5, 7, 9, 11]}, cv=5).fit(X, y)\nassert best_k == _s.best_params_["n_neighbors"], f"best_k is {best_k}. Use search.best_params_[\\"n_neighbors\\"]"',
      hint: 'search = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5, 7, 9, 11]}, cv=5), then best_k = search.best_params_["n_neighbors"]',
      sol: IRIS + 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\n\nsearch = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5, 7, 9, 11]}, cv=5)\nsearch.fit(X, y)\nbest_k = search.best_params_["n_neighbors"]\nprint(best_k, search.best_score_)',
      why: 'GridSearchCV runs the loop from the last challenge for you, with cross-validation, and keeps the best setting.' },
    { t: 'sort', q: 'Which set is each job for?', bins: ['Training set', 'Validation set', 'Test set'],
      items: [['Fitting the model\'s weights', 0], ['Choosing between k = 3 and k = 7', 1], ['The one final score you report', 2], ['Picking the best max_depth', 1], ['Learning the scaler\'s mean and std', 0]],
      why: 'Train fits, validation chooses, test reports once.' },
    { t: 'order', q: 'Put the steps of an honest tuning process in order.',
      items: ['Split off a test set and put it aside', 'Tune hyperparameters with cross-validation on the training set', 'Refit the best model on the whole training set', 'Score that model once on the test set'],
      why: 'The test set stays untouched until the single final check.' },
    { t: 'mc', q: 'Two models have mean CV scores of 0.90 and 0.91. The first has fold scores close together; the second swings from 0.75 to 1.0. Which is the safer choice?', a: ['The first: nearly as good and much more stable', 'The second: its mean is higher', 'Neither can be compared', 'The one trained first'], c: 0,
      why: 'A 0.01 difference is within noise, and a big spread means the second model\'s results depend heavily on which data it gets.' },
    { t: 'type', q: 'Round 1 style: 600 examples, 4-fold cross-validation. How many examples are in each training split?', ans: ['450'], ph: 'a number', why: 'Each fold has 150 examples. Three folds train: 3 × 150 = 450.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does cv=5 in cross_val_score mean?', a: ['Split into 5 folds and train 5 times', 'Train 5 different models', 'Use 5 features', 'Keep 5% for testing'], c: 0 },
    { q: 'Which set should NOT be used to choose a hyperparameter?', a: ['The test set', 'The validation set', 'Cross-validation folds of the training set', 'None of them'], c: 0 },
    { q: 'A grid has 6 combinations and cv=3. How many fits?', a: ['18', '9', '6', '3'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '5.3', title: 'Regularization and Curves', tagline: 'Fit curves with polynomial features, see overfitting, and control it with Ridge and Lasso',
  goal: 'Fit non-linear patterns with polynomial features, recognize overfitting from too high a degree, and use Ridge (L2) and Lasso (L1) regularization to keep weights small or zero.',
  learn: [
    { h: 'Curves from a linear model', html: `<p>A straight line cannot fit y = x². But if you add x² as a new feature, linear regression can: ŷ = w₁x + w₂x² + b. <code>PolynomialFeatures(degree=2)</code> adds those powers for you.</p>
      <p>A higher degree bends more. Too high, and the curve wiggles through every training point and fails on new data: overfitting again.</p>`,
      run: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\nx = np.linspace(-3, 3, 20).reshape(-1, 1)\ny = x.ravel() ** 2\nline = LinearRegression().fit(x, y)\ncurve = make_pipeline(PolynomialFeatures(degree=2), LinearRegression()).fit(x, y)\nprint("line R2: ", round(line.score(x, y), 3))\nprint("curve R2:", round(curve.score(x, y), 3))' },
    { h: 'Regularization: a penalty for big weights', html: `<p>Overfit models often have huge weights. <b>Regularization</b> adds a penalty to the loss so the model prefers small weights:</p>
      <ul><li><b>Ridge</b> (L2): loss + α × (sum of squared weights). Shrinks every weight toward 0.</li>
      <li><b>Lasso</b> (L1): loss + α × (sum of absolute weights). Pushes some weights to <b>exactly 0</b>, so it also picks features.</li></ul>
      <p><b>α</b> (alpha) sets the strength: 0 means no penalty; bigger means simpler models. It is a hyperparameter, so tune it with cross-validation.</p>`,
      run: LASSO + 'from sklearn.linear_model import LinearRegression, Ridge, Lasso\n\nfor model in [LinearRegression(), Ridge(alpha=10), Lasso(alpha=0.1)]:\n    model.fit(X, y)\n    print(type(model).__name__.ljust(16), model.coef_.round(2))' },
    { h: 'Bias and variance', html: `<p>Two ways to be wrong:</p>
      <ul><li><b>High bias</b> (underfitting): the model is too simple. Training and test errors are both high.</li>
      <li><b>High variance</b> (overfitting): the model is too flexible. Training error is low, test error is high.</li></ul>
      <p>More complexity lowers bias but raises variance. Regularization, more data and simpler models fight variance; more features and more flexible models fight bias.</p>`,
      run: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\nrng = np.random.default_rng(1)\nx = rng.uniform(-3, 3, 30).reshape(-1, 1)\ny = x.ravel() ** 2 + rng.normal(0, 1, 30)\nx_tr, y_tr, x_te, y_te = x[:20], y[:20], x[20:], y[20:]\nfor d in [1, 2, 12]:\n    m = make_pipeline(PolynomialFeatures(degree=d), LinearRegression()).fit(x_tr, y_tr)\n    print("degree", d, "train R2", round(m.score(x_tr, y_tr), 2), "test R2", round(m.score(x_te, y_te), 2))' }
  ],
  vocab: [['polynomial features', 'new features made from powers of old ones, like x² and x³', 'características polinómicas'],
    ['regularization', 'a penalty on large weights that keeps models simpler', 'regularización'],
    ['Ridge (L2)', 'regularization with the sum of squared weights; shrinks all weights', 'Ridge (L2)'],
    ['Lasso (L1)', 'regularization with the sum of absolute weights; sets some weights to 0', 'Lasso (L1)'],
    ['alpha', 'the strength of the regularization penalty', 'alfa (fuerza de regularización)'],
    ['bias', 'error from a model that is too simple', 'sesgo'],
    ['variance', 'error from a model that changes too much with the training data', 'varianza']],
  frames: ['Degree ___ underfits because ___.', 'Lasso set ___ weights to zero, which means ___.', 'To reduce variance, I would ___.'],
  recap: 'PolynomialFeatures lets linear models fit curves, but a high degree overfits. Ridge (L2) shrinks weights and Lasso (L1) sets some to exactly 0; alpha sets the strength and is tuned with cross-validation. Underfitting is high bias; overfitting is high variance.',
  challenges: [
    { t: 'type', q: 'PolynomialFeatures(degree=2) is applied to one feature x (without the constant column). Which columns come out? Type them separated by commas.', ans: ['re:^x\\s*,\\s*x\\s*(\\^|\\*\\*)?\\s*2$', 're:^x\\s*,\\s*x²$'], ph: 'like a, b', why: 'x and x². With include_bias=True (the default) there is also a column of 1s.' },
    { t: 'code', title: 'Fit a curve', q: 'A straight line fits this data badly. Build a pipeline of <code>PolynomialFeatures(degree=2)</code> and <code>LinearRegression</code>, fit it, and store its R² on the same data in <code>r2</code>.',
      start: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\nx = np.linspace(-3, 3, 20).reshape(-1, 1)\ny = 2 * x.ravel() ** 2 - x.ravel() + 1\nmodel = \nr2 = \nprint(r2)\n',
      test: 'assert r2 > 0.9999, f"r2 is {r2}. Use make_pipeline(PolynomialFeatures(degree=2), LinearRegression()), fit on x and y, then model.score(x, y)"',
      hint: 'model = make_pipeline(PolynomialFeatures(degree=2), LinearRegression()).fit(x, y); r2 = model.score(x, y)',
      sol: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\nx = np.linspace(-3, 3, 20).reshape(-1, 1)\ny = 2 * x.ravel() ** 2 - x.ravel() + 1\nmodel = make_pipeline(PolynomialFeatures(degree=2), LinearRegression()).fit(x, y)\nr2 = model.score(x, y)\nprint(r2)',
      why: 'The data is exactly a degree-2 curve, so with x² as a feature the linear model fits it perfectly (R² = 1).' },
    { t: 'code', title: 'Steps in the wrong order', q: 'This pipeline crashes because the steps are in the wrong order. Fix it so the features are made first and the model comes last.',
      start: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\nx = np.linspace(-3, 3, 20).reshape(-1, 1)\ny = x.ravel() ** 2\nmodel = make_pipeline(LinearRegression(), PolynomialFeatures(degree=2))\nmodel.fit(x, y)\nprint(model.score(x, y))\n',
      test: 'assert model.score(x, y) > 0.9999, "The pipeline should fit the curve perfectly"', hint: 'make_pipeline(PolynomialFeatures(degree=2), LinearRegression())',
      sol: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\nx = np.linspace(-3, 3, 20).reshape(-1, 1)\ny = x.ravel() ** 2\nmodel = make_pipeline(PolynomialFeatures(degree=2), LinearRegression())\nmodel.fit(x, y)\nprint(model.score(x, y))',
      why: 'Every step but the last must transform data; only the last step is the model. Transform, then predict.' },
    { t: 'mc', q: 'A degree-12 polynomial has training R² = 0.99 and test R² = −3. What is happening?', a: ['Overfitting (high variance)', 'Underfitting (high bias)', 'A perfect model', 'The test set is too big'], c: 0,
      why: 'It wiggles through the training points and goes wild between and beyond them.' },
    { t: 'mc', q: 'Which regularization can set weights to exactly zero and so drop features?', a: ['Lasso (L1)', 'Ridge (L2)', 'Both, equally', 'Neither'], c: 0,
      why: 'The L1 penalty has a corner at 0, so the best weight is often exactly 0. L2 only shrinks weights toward 0.' },
    { t: 'code', title: 'Lasso picks features', q: 'Only features 0 and 2 matter in this data. Fit <code>Lasso(alpha=0.1)</code> and store how many of its 5 weights are exactly 0 in <code>n_zero</code>.',
      start: LASSO + 'from sklearn.linear_model import Lasso\n\nmodel = \nn_zero = \nprint(model.coef_, n_zero)\n',
      test: 'assert n_zero == 3, f"n_zero is {n_zero}. Fit Lasso(alpha=0.1), then count (model.coef_ == 0).sum()"', hint: 'model = Lasso(alpha=0.1).fit(X, y); n_zero = (model.coef_ == 0).sum()',
      sol: LASSO + 'from sklearn.linear_model import Lasso\n\nmodel = Lasso(alpha=0.1).fit(X, y)\nn_zero = (model.coef_ == 0).sum()\nprint(model.coef_, n_zero)',
      why: 'Lasso keeps the two useful features (with slightly shrunken weights) and zeroes the three that are only noise.' },
    { t: 'code', title: 'Ridge shrinks', q: 'Store the length (norm) of the weight vector of plain <code>LinearRegression</code> in <code>w_plain</code> and of <code>Ridge(alpha=10)</code> in <code>w_ridge</code>.',
      start: LASSO + 'from sklearn.linear_model import LinearRegression, Ridge\n\nplain = LinearRegression().fit(X, y)\nridge = Ridge(alpha=10).fit(X, y)\nw_plain = \nw_ridge = \nprint(w_plain, w_ridge)\n',
      test: 'import numpy as np\nassert abs(w_plain - np.linalg.norm(plain.coef_)) < 1e-9, "Use np.linalg.norm(plain.coef_)"\nassert abs(w_ridge - np.linalg.norm(ridge.coef_)) < 1e-9, "Use np.linalg.norm(ridge.coef_)"\nassert w_ridge < w_plain',
      hint: 'np.linalg.norm(plain.coef_) and np.linalg.norm(ridge.coef_)', sol: LASSO + 'from sklearn.linear_model import LinearRegression, Ridge\n\nplain = LinearRegression().fit(X, y)\nridge = Ridge(alpha=10).fit(X, y)\nw_plain = np.linalg.norm(plain.coef_)\nw_ridge = np.linalg.norm(ridge.coef_)\nprint(w_plain, w_ridge)',
      why: 'The L2 penalty pulls the weights toward 0, so the Ridge weight vector is shorter (about 3.15 instead of 3.56).' },
    { t: 'sort', q: 'Does each change mostly fight high bias (underfitting) or high variance (overfitting)?', bins: ['Fights bias', 'Fights variance'],
      items: [['Add more training data', 1], ['Increase Lasso\'s alpha', 1], ['Add polynomial features', 0], ['Limit a tree\'s max_depth', 1], ['Use a more flexible model', 0]],
      why: 'More data, stronger penalties and simpler models reduce variance. More features and flexibility reduce bias.' },
    { t: 'type', q: 'Ridge uses the penalty α × (sum of squared weights). With α = 2 and weights 3 and −1, what is the penalty?', ans: ['20', '20.0'], ph: 'a number', why: '2 × (3² + (−1)²) = 2 × 10 = 20.' },
    { t: 'order', q: 'Put the lines in order to fit a regularized curve.',
      items: ['<code>from sklearn.pipeline import make_pipeline</code>', '<code>model = make_pipeline(PolynomialFeatures(degree=3), StandardScaler(), Ridge(alpha=1))</code>', '<code>model.fit(X_train, y_train)</code>', '<code>print(model.score(X_test, y_test))</code>'],
      why: 'Make features, scale them (penalties treat all weights the same, so scale matters), then the regularized model.' },
    { t: 'mc', q: 'What happens to a Ridge model as alpha gets very large?', a: ['The weights shrink toward 0 and the model underfits', 'The model overfits more', 'Nothing changes', 'The weights grow'], c: 0,
      why: 'A huge penalty makes any nonzero weight expensive, so the model predicts close to the average.' },
    { t: 'type', q: 'Round 1 style: Lasso uses α × (sum of absolute weights). With α = 0.5 and weights 4, 0, −6, what is the penalty?', ans: ['5', '5.0'], ph: 'a number', why: '0.5 × (4 + 0 + 6) = 0.5 × 10 = 5.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does PolynomialFeatures let a linear model do?', a: ['Fit curves', 'Classify images', 'Scale features', 'Cluster data'], c: 0 },
    { q: 'Which is true of Lasso?', a: ['It can set weights to exactly 0', 'It never changes the weights', 'It only works for classification', 'It squares the weights'], c: 0 },
    { q: 'Low training error, high test error is a sign of:', a: ['High variance', 'High bias', 'Perfect fit', 'Too little complexity'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '5.4', title: 'Clustering and PCA', tagline: 'Unsupervised learning: group data with k-means and shrink many features to a few with PCA',
  goal: 'Explain unsupervised learning, run k-means and choose k with the elbow method, and reduce dimensions with PCA while reading the explained variance.',
  learn: [
    { h: 'Learning without labels', html: `<p>In <b>unsupervised learning</b> there is no y. The model looks for structure in X alone: groups of similar examples (<b>clustering</b>) or a simpler description of the data (<b>dimensionality reduction</b>).</p>
      <p><b>k-means</b> finds k clusters: (1) pick k starting centers, (2) assign each point to its nearest center, (3) move each center to the mean of its points, (4) repeat until nothing changes.</p>`,
      run: 'from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\nimport numpy as np\n\nX, _ = make_blobs(n_samples=150, centers=3, random_state=0)\nkm = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)\nprint("cluster sizes:", np.bincount(km.labels_))\nprint("centers:\\n", km.cluster_centers_.round(2))' },
    { h: 'Choosing k: the elbow', html: `<p>k-means always finds k clusters, even if the data has a different number. <b>Inertia</b> is the sum of squared distances from points to their centers: lower is tighter. It always drops as k grows, so look for the <b>elbow</b>, where adding a cluster stops helping much.</p>`,
      run: 'from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\n\nX, _ = make_blobs(n_samples=150, centers=3, random_state=0)\nfor k in range(1, 7):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)\n    print(k, round(km.inertia_))' },
    { h: 'PCA: fewer features, most of the information', html: `<p><b>Principal component analysis</b> finds new axes (principal components) along which the data varies most. Keeping the first few components shrinks many features to a few while keeping most of the variance. It is used to visualize data in 2D, speed up models and remove noise.</p>
      <p><code>explained_variance_ratio_</code> says what fraction of the variance each component keeps. Scale features first, since PCA is about variance.</p>`,
      run: 'from sklearn.datasets import load_iris\nfrom sklearn.decomposition import PCA\n\nX, y = load_iris(return_X_y=True)\npca = PCA(n_components=2)\nX2 = pca.fit_transform(X)\nprint(X.shape, "->", X2.shape)\nprint(pca.explained_variance_ratio_.round(3), "total", pca.explained_variance_ratio_.sum().round(3))' }
  ],
  vocab: [['unsupervised learning', 'finding structure in data that has no labels', 'aprendizaje no supervisado'],
    ['clustering', 'grouping similar examples together', 'agrupamiento (clustering)'],
    ['k-means', 'a clustering method that moves k centers to the means of their points', 'k-medias'],
    ['centroid', 'the center (mean) of a cluster', 'centroide'],
    ['inertia', 'sum of squared distances from points to their cluster centers', 'inercia'],
    ['PCA', 'principal component analysis: new axes that keep the most variance', 'análisis de componentes principales'],
    ['explained variance', 'the fraction of the data\'s variance a component keeps', 'varianza explicada']],
  frames: ['k-means is unsupervised because ___.', 'I chose k = ___ because the elbow ___.', 'Two components keep ___% of the variance, so ___.'],
  recap: 'Unsupervised learning finds structure without labels. k-means assigns points to the nearest of k centers and moves each center to the mean of its points; choose k at the elbow of the inertia curve. PCA keeps the directions of most variance; explained_variance_ratio_ shows how much each keeps.',
  challenges: [
    { t: 'sort', q: 'Supervised or unsupervised?', bins: ['Supervised', 'Unsupervised'],
      items: [['Group customers by shopping habits, with no labels', 1], ['Predict house prices from past sales', 0], ['Reduce 50 features to 2 for a plot', 1], ['Classify emails as spam using labeled examples', 0], ['Find topics in a pile of unlabeled news articles', 1]],
      why: 'If the examples come with right answers, it is supervised.' },
    { t: 'order', q: 'Put the steps of k-means in order.',
      items: ['Pick k starting centers', 'Assign every point to its nearest center', 'Move each center to the mean of its assigned points', 'Repeat the last two steps until the centers stop moving'],
      why: 'Assign, update, repeat. It always converges, though not always to the best clustering, which is why n_init tries several starts.' },
    { t: 'type', q: 'A cluster has the points (1, 2), (3, 4) and (5, 0). What is its centroid? Type it like (x, y).', ans: ['re:^\\(?\\s*3(\\.0)?\\s*,\\s*2(\\.0)?\\s*\\)?$'], ph: '(x, y)', why: 'Average each coordinate: x = (1 + 3 + 5) ÷ 3 = 3 and y = (2 + 4 + 0) ÷ 3 = 2.' },
    { t: 'code', title: 'Centroid by hand', q: 'Store the centroid (mean point) of <code>pts</code> in <code>center</code> as a NumPy array of two numbers.',
      start: 'import numpy as np\n\npts = np.array([[1, 2], [3, 4], [5, 0], [7, 6]])\ncenter = \nprint(center)\n',
      test: 'import numpy as np\nassert np.allclose(center, [4, 3]), f"center is {center}. Average down the rows: pts.mean(axis=0)"', hint: 'pts.mean(axis=0)',
      sol: 'import numpy as np\n\npts = np.array([[1, 2], [3, 4], [5, 0], [7, 6]])\ncenter = pts.mean(axis=0)\nprint(center)',
      why: 'axis=0 averages each column: x = 16 ÷ 4 = 4 and y = 12 ÷ 4 = 3. This is the update step of k-means.' },
    { t: 'code', title: 'k-means', q: 'Run <code>KMeans(n_clusters=3, n_init=10, random_state=0)</code> on the blobs, and store the number of points in each cluster in <code>sizes</code>, smallest first.',
      start: 'from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\nimport numpy as np\n\nX, _ = make_blobs(n_samples=150, centers=3, random_state=0)\nkm = \nsizes = \nprint(sizes)\n',
      test: 'assert list(sizes) == [48, 50, 52], f"sizes is {list(sizes)}. Use sorted(np.bincount(km.labels_))"', hint: 'km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X); sizes = sorted(np.bincount(km.labels_))',
      sol: 'from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\nimport numpy as np\n\nX, _ = make_blobs(n_samples=150, centers=3, random_state=0)\nkm = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)\nsizes = sorted(np.bincount(km.labels_))\nprint(sizes)',
      why: 'The blobs were made as three groups of 50, and k-means recovers them almost exactly (48, 50 and 52).' },
    { t: 'mc', q: 'Inertia for k = 1 to 6 is 942, 476, 263, 212, 174, 151. Where is the elbow?', a: ['k = 3', 'k = 1', 'k = 6', 'There is none'], c: 0,
      why: 'The big drops end at k = 3 (476 → 263). After that each extra cluster helps much less.' },
    { t: 'code', title: 'Elbow list', q: 'Store the inertia of k-means for k = 1 to 6 in the list <code>inertias</code> (use <code>n_init=10, random_state=0</code>).',
      start: 'from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\n\nX, _ = make_blobs(n_samples=150, centers=3, random_state=0)\ninertias = []\nfor k in range(1, 7):\n    pass   # fit k-means with k clusters and append its inertia_\n\nprint([round(v) for v in inertias])\n',
      test: 'assert len(inertias) == 6, f"inertias has {len(inertias)} values"\nassert [round(v) for v in inertias] == [942, 476, 263, 212, 174, 151], f"Got {[round(v) for v in inertias]}"',
      hint: 'inertias.append(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_)',
      sol: 'from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\n\nX, _ = make_blobs(n_samples=150, centers=3, random_state=0)\ninertias = []\nfor k in range(1, 7):\n    inertias.append(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_)\n\nprint([round(v) for v in inertias])',
      why: 'Inertia always falls as k grows. The shape of the fall, not the lowest value, tells you k.' },
    { t: 'code', title: 'PCA to 2D', q: 'Reduce iris to 2 principal components. Store the reduced data in <code>X2</code> and the total fraction of variance the two components keep in <code>kept</code>.',
      start: 'from sklearn.datasets import load_iris\nfrom sklearn.decomposition import PCA\n\nX, y = load_iris(return_X_y=True)\npca = \nX2 = \nkept = \nprint(X2.shape, kept)\n',
      test: 'assert X2.shape == (150, 2), f"X2 has shape {X2.shape}. Use PCA(n_components=2).fit_transform(X)"\nassert abs(kept - 0.9777) < 1e-3, f"kept is {kept}. Sum pca.explained_variance_ratio_"',
      hint: 'pca = PCA(n_components=2); X2 = pca.fit_transform(X); kept = pca.explained_variance_ratio_.sum()',
      sol: 'from sklearn.datasets import load_iris\nfrom sklearn.decomposition import PCA\n\nX, y = load_iris(return_X_y=True)\npca = PCA(n_components=2)\nX2 = pca.fit_transform(X)\nkept = pca.explained_variance_ratio_.sum()\nprint(X2.shape, kept)',
      why: 'Four measurements shrink to two numbers per flower while keeping about 97.8% of the variance, enough to plot the species in 2D.' },
    { t: 'type', q: 'PCA components keep 60%, 25%, 10% and 5% of the variance. What is the smallest number of components that keeps at least 90%?', ans: ['3'], ph: 'a number', why: '60 + 25 = 85% is not enough; 60 + 25 + 10 = 95% is.' },
    { t: 'multi', q: 'Which statements about k-means are true? Choose all that apply.', a: ['You must choose k yourself', 'It needs labeled data', 'Different starting centers can give different results', 'Inertia always decreases as k increases'], c: [0, 2, 3],
      why: 'k-means is unsupervised, so no labels. k is your choice, the start matters (hence n_init), and more clusters always fit tighter.' },
    { t: 'mc', q: 'Why should features usually be scaled before PCA?', a: ['PCA follows variance, so a feature with a big range would dominate', 'PCA cannot read decimals', 'Scaling adds more components', 'It is never needed'], c: 0,
      why: 'Without scaling, a feature measured in thousands has far more variance than one measured in fractions, whatever its importance.' },
    { t: 'type', q: 'Round 1 style: k-means with k = 2 has centers at (0, 0) and (10, 0). Which center is the point (6, 3) assigned to? Type 1 for (0, 0) or 2 for (10, 0).', ans: ['2'], ph: '1 or 2',
      why: 'Squared distance to (0, 0) is 36 + 9 = 45; to (10, 0) it is 16 + 9 = 25. The second center is closer.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Which is an unsupervised task?', a: ['Grouping customers with no labels', 'Predicting prices from labeled sales', 'Classifying labeled images', 'Regression'], c: 0 },
    { q: 'In k-means, what is the update step?', a: ['Move each center to the mean of its points', 'Delete the smallest cluster', 'Add a new feature', 'Label every point by hand'], c: 0 },
    { q: 'What does explained_variance_ratio_ tell you?', a: ['How much of the variance each component keeps', 'How accurate a classifier is', 'The number of clusters', 'The learning rate'], c: 0 }
  ] } }
});
})(window.AIO);
