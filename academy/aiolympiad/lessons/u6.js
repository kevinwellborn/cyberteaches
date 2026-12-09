// AI Olympiad Classroom Edition · Unit 6: Trees, Ensembles and SVMs (intermediate level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js. How decision trees pick splits, random forests and boosting, support vector machines,
// and naive Bayes for text, with the hand calculations Round 1 asks for and scikit-learn to check them.
(function(AIO){

const CANCER = 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n';
const DOCS = 'docs = ["win money now", "meeting at noon", "win a free prize now",\n        "lunch meeting today", "free money free prize", "project meeting notes"]\nlabels = [1, 0, 1, 0, 1, 0]   # 1 = spam\n';

AIO.lesson({
  id: '6.1', title: 'How Trees Choose Splits', tagline: 'Gini impurity, entropy and information gain: the math a decision tree uses to pick each question',
  goal: 'Compute Gini impurity and entropy by hand, use them to compare splits, read a fitted tree with export_text, and interpret feature importances.',
  learn: [
    { h: 'Pure and impure groups', html: `<p>A decision tree wants each question to split the data into groups that are as <b>pure</b> as possible: ideally all one class.</p>
      <p><b>Gini impurity</b> = 1 − Σ pᵢ², where pᵢ is the fraction of class i in the group. A pure group has Gini 0. A 50/50 mix of two classes has Gini 1 − (0.25 + 0.25) = 0.5, the worst for two classes.</p>
      <p><b>Entropy</b> = −Σ pᵢ log₂ pᵢ is another measure: 0 for pure, 1 bit for a 50/50 mix of two classes.</p>`,
      run: 'import numpy as np\n\ndef gini(counts):\n    p = np.array(counts) / sum(counts)\n    return 1 - (p ** 2).sum()\n\ndef entropy(counts):\n    p = np.array(counts) / sum(counts)\n    p = p[p > 0]\n    return -(p * np.log2(p)).sum() + 0.0   # + 0.0 turns -0.0 into 0.0\n\nfor c in [[10, 0], [5, 5], [8, 2]]:\n    print(c, "gini", round(gini(c), 3), "entropy", round(entropy(c), 3))' },
    { h: 'Picking the best split', html: `<p>For every feature and every threshold, the tree computes the <b>weighted</b> impurity of the two children (each child\'s impurity times its share of the examples) and picks the split with the lowest. The drop from parent to children is the <b>information gain</b>.</p>
      <p>The tree repeats this in each child until it hits max_depth, the groups are pure, or they get too small.</p>`,
      run: 'import numpy as np\n\ndef gini(counts):\n    p = np.array(counts) / sum(counts)\n    return 1 - (p ** 2).sum()\n\nparent = [10, 10]\nsplit_a = ([9, 1], [1, 9])     # left child, right child\nsplit_b = ([6, 4], [4, 6])\nfor name, (l, r) in [("A", split_a), ("B", split_b)]:\n    n = sum(l) + sum(r)\n    w = sum(l) / n * gini(l) + sum(r) / n * gini(r)\n    print(name, "weighted gini", round(w, 3), "gain", round(gini(parent) - w, 3))' },
    { h: 'Reading a real tree', html: `<p><code>export_text</code> prints a fitted tree as text. <code>feature_importances_</code> adds up how much each feature reduced impurity across the tree: a quick way to see what the model relies on.</p>`,
      run: 'from sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n\nX, y = load_iris(return_X_y=True)\nnames = ["sepal_len", "sepal_wid", "petal_len", "petal_wid"]\ntree = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X, y)\nprint(export_text(tree, feature_names=names))\nprint(dict(zip(names, tree.feature_importances_.round(2).tolist())))' }
  ],
  vocab: [['impurity', 'how mixed the classes in a group are', 'impureza'],
    ['Gini impurity', '1 − sum of squared class fractions; 0 means pure', 'impureza de Gini'],
    ['entropy', '−sum of p·log₂p; 0 means pure, 1 bit for a 50/50 split of two classes', 'entropía'],
    ['information gain', 'how much a split lowers impurity', 'ganancia de información'],
    ['threshold', 'the cutoff in a question like "petal width ≤ 0.8?"', 'umbral'],
    ['leaf', 'an end node of a tree, where it makes a prediction', 'hoja'],
    ['feature importance', 'how much each feature reduced impurity across the tree', 'importancia de característica']],
  frames: ['This group has Gini ___ because ___.', 'Split ___ is better because its weighted impurity is ___.', 'The tree relies most on ___.'],
  recap: 'Trees pick the split with the lowest weighted impurity. Gini = 1 − Σp² and entropy = −Σ p log₂ p are both 0 for a pure group and highest for an even mix. Information gain is the parent\'s impurity minus the weighted children\'s. export_text shows the questions and feature_importances_ what the tree uses.',
  challenges: [
    { t: 'type', q: 'A group has 6 cats and 2 dogs. What is its Gini impurity? Give a decimal.', ans: ['0.375', '.375', '3/8'], ph: 'a decimal', why: 'p = 0.75 and 0.25. 1 − (0.5625 + 0.0625) = 0.375.' },
    { t: 'mc', q: 'What is the entropy of a group that is half class A and half class B?', a: ['1 bit', '0', '0.5', '2 bits'], c: 0, why: '−(0.5 log₂ 0.5 + 0.5 log₂ 0.5) = −(−0.5 − 0.5) = 1.' },
    { t: 'code', title: 'Gini by hand', q: 'Finish <code>gini(counts)</code> so it returns 1 minus the sum of the squared class fractions.',
      start: 'import numpy as np\n\ndef gini(counts):\n    p = np.array(counts) / sum(counts)\n    return 0   # replace 0 with the formula\n\nprint(gini([10, 0]), gini([5, 5]), gini([6, 2]))\n',
      test: 'assert abs(gini([10, 0])) < 1e-9, "A pure group should have Gini 0"\nassert abs(gini([5, 5]) - 0.5) < 1e-9, f"gini([5, 5]) is {gini([5, 5])}"\nassert abs(gini([6, 2]) - 0.375) < 1e-9\nassert abs(gini([2, 2, 2, 2]) - 0.75) < 1e-9, "It should work for any number of classes"',
      hint: 'return 1 - (p ** 2).sum()', sol: 'import numpy as np\n\ndef gini(counts):\n    p = np.array(counts) / sum(counts)\n    return 1 - (p ** 2).sum()\n\nprint(gini([10, 0]), gini([5, 5]), gini([6, 2]))',
      why: 'Squaring the fractions rewards groups dominated by one class. Four equal classes give 1 − 4 × 0.0625 = 0.75.' },
    { t: 'code', title: 'Entropy has a bug', q: 'This entropy crashes or gives nan for a pure group because log₂(0) is undefined. Fix it so classes with 0 examples are skipped.',
      start: 'import numpy as np\n\ndef entropy(counts):\n    p = np.array(counts) / sum(counts)\n    return -(p * np.log2(p)).sum()\n\nprint(entropy([5, 5]), entropy([8, 0]))\n',
      test: 'import numpy as np\nassert abs(entropy([5, 5]) - 1) < 1e-9\nassert entropy([8, 0]) == 0 or abs(entropy([8, 0])) < 1e-9, f"entropy([8, 0]) is {entropy([8, 0])}. Keep only p > 0 before the log."\nassert abs(entropy([2, 2, 4]) - 1.5) < 1e-9',
      hint: 'Add p = p[p > 0] before the return line.', sol: 'import numpy as np\n\ndef entropy(counts):\n    p = np.array(counts) / sum(counts)\n    p = p[p > 0]\n    return -(p * np.log2(p)).sum()\n\nprint(entropy([5, 5]), entropy([8, 0]))',
      why: 'By convention 0 × log 0 counts as 0, so empty classes are simply left out. A pure group has entropy 0.' },
    { t: 'code', title: 'Compare two splits', q: 'Using <code>gini</code>, store the weighted Gini impurity of split A in <code>wa</code> and of split B in <code>wb</code>. Each child counts in proportion to its size.',
      start: 'import numpy as np\n\ndef gini(counts):\n    p = np.array(counts) / sum(counts)\n    return 1 - (p ** 2).sum()\n\ndef weighted(left, right):\n    n = sum(left) + sum(right)\n    return 0   # replace 0 with the weighted impurity\n\nwa = weighted([9, 1], [1, 9])\nwb = weighted([6, 4], [4, 6])\nprint(wa, wb)\n',
      test: 'assert abs(wa - 0.18) < 1e-9, f"wa is {wa}. Add sum(left)/n * gini(left) and sum(right)/n * gini(right)."\nassert abs(wb - 0.48) < 1e-9, f"wb is {wb}"\nassert abs(weighted([4, 0], [2, 6]) - 0.25) < 1e-9, "Check the weights when the children have different sizes"',
      hint: 'return sum(left) / n * gini(left) + sum(right) / n * gini(right)',
      sol: 'import numpy as np\n\ndef gini(counts):\n    p = np.array(counts) / sum(counts)\n    return 1 - (p ** 2).sum()\n\ndef weighted(left, right):\n    n = sum(left) + sum(right)\n    return sum(left) / n * gini(left) + sum(right) / n * gini(right)\n\nwa = weighted([9, 1], [1, 9])\nwb = weighted([6, 4], [4, 6])\nprint(wa, wb)',
      why: 'Split A makes two nearly pure children (0.18), split B barely helps (0.48, close to the parent\'s 0.5). The tree picks A.' },
    { t: 'type', q: 'A parent node has Gini 0.5. The best split gives a weighted Gini of 0.2. What is the information gain (Gini decrease)?', ans: ['0.3', '.3'], ph: 'a decimal', why: '0.5 − 0.2 = 0.3.' },
    { t: 'mc', q: 'In the printed iris tree, the first question is "petal_wid <= 0.80". What does that tell you?', a: ['Petal width separates the classes best at the top', 'Petal width is always 0.8', 'The other features were deleted', 'The tree has only one leaf'], c: 0,
      why: 'The root split is the single question with the lowest weighted impurity over all features and thresholds.' },
    { t: 'code', title: 'Most important feature', q: 'Fit <code>DecisionTreeClassifier(max_depth=3, random_state=0)</code> on the breast cancer data and store the <b>index</b> of its most important feature in <code>top</code>.',
      start: CANCER + 'from sklearn.tree import DecisionTreeClassifier\nimport numpy as np\n\ntree = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\ntop = \nprint(top, tree.feature_importances_.round(2))\n',
      test: 'import numpy as np\nassert top == int(np.argmax(tree.feature_importances_)), f"top is {top}. Use np.argmax(tree.feature_importances_)"',
      hint: 'top = np.argmax(tree.feature_importances_)', sol: CANCER + 'from sklearn.tree import DecisionTreeClassifier\nimport numpy as np\n\ntree = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\ntop = np.argmax(tree.feature_importances_)\nprint(top, tree.feature_importances_.round(2))',
      why: 'argmax gives the position of the largest importance. Importances add up to 1 across all features.' },
    { t: 'order', q: 'Put the steps a decision tree follows at each node in order.',
      items: ['Try every feature and threshold as a question', 'Compute the weighted impurity of the two children for each', 'Keep the question with the lowest weighted impurity', 'Repeat in each child until a stopping rule is met'],
      why: 'Greedy search: the best question here and now, then the same in each branch.' },
    { t: 'sort', q: 'Is each group pure (impurity 0) or impure?', bins: ['Pure', 'Impure'],
      items: [['12 spam, 0 not spam', 0], ['3 cats, 3 dogs', 1], ['0 class A, 7 class B', 0], ['9 red, 1 blue', 1], ['5 apples', 0]],
      why: 'Any group with only one class has impurity 0.' },
    { t: 'multi', q: 'Which stop a decision tree from growing too deep? Choose all that apply.', a: ['max_depth', 'min_samples_leaf', 'Scaling the features', 'Using more features'], c: [0, 1],
      why: 'max_depth caps the number of questions and min_samples_leaf refuses leaves that are too small. Scaling does not change a tree.' },
    { t: 'type', q: 'Round 1 style: a node holds 4 examples of class A and 12 of class B. What is its Gini impurity? Give a decimal.', ans: ['0.375', '.375', '3/8'], ph: 'a decimal', why: 'p = 0.25 and 0.75, so 1 − (0.0625 + 0.5625) = 0.375. Same as 6 and 2: only the fractions matter.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is the Gini impurity of a pure group?', a: ['0', '0.5', '1', 'It depends on the size'], c: 0 },
    { q: 'How does a tree choose a split?', a: ['Lowest weighted impurity of the children', 'At random', 'The feature with the biggest numbers', 'Alphabetical order'], c: 0 },
    { q: 'What does feature_importances_ show?', a: ['How much each feature reduced impurity in the tree', 'The scaled features', 'The test accuracy', 'The number of leaves'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '6.2', title: 'Random Forests and Boosting', tagline: 'Combine many trees: bagging and random forests vote, boosting learns from mistakes',
  goal: 'Explain bootstrap samples, bagging and majority voting, train a random forest and a gradient boosting model, and contrast how forests and boosting combine trees.',
  learn: [
    { h: 'Many trees beat one', html: `<p>One deep tree overfits: change a few training examples and it changes a lot (high variance). An <b>ensemble</b> trains many models and combines them.</p>
      <p><b>Bagging</b> (bootstrap aggregating): train each tree on a <b>bootstrap sample</b>, drawn from the training set <b>with replacement</b> (same size, some rows repeated, some left out). Then the trees <b>vote</b>. A <b>random forest</b> also lets each split consider only a random subset of features, so the trees differ even more.</p>`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nrows = np.arange(10)\nsample = rng.choice(rows, size=10, replace=True)   # a bootstrap sample\nprint("sample:", np.sort(sample))\nprint("left out:", sorted(set(rows.tolist()) - set(sample.tolist())))\n\nvotes = np.array([1, 0, 1, 1, 0, 1, 1])             # 7 trees vote on one example\nprint("forest says:", np.bincount(votes).argmax())' },
    { h: 'A forest in scikit-learn', html: `<p><code>RandomForestClassifier(n_estimators=100)</code> builds 100 trees. More trees never overfit more; they just cost more time. Forests rarely need scaling and work well with little tuning, which makes them a strong default for table data.</p>`,
      run: CANCER + 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\ntree = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)\nforest = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\nprint("one tree:", round(tree.score(X_test, y_test), 3))\nprint("forest:  ", round(forest.score(X_test, y_test), 3))' },
    { h: 'Boosting: learn from mistakes', html: `<p><b>Boosting</b> builds trees one after another. Each new, small tree focuses on what the ensemble so far gets wrong: <b>AdaBoost</b> gives misclassified examples more weight; <b>gradient boosting</b> fits each new tree to the remaining errors (the gradient of the loss).</p>
      <p>Bagging trains trees independently and reduces variance; boosting trains them in sequence and reduces bias. Gradient-boosted trees (XGBoost, LightGBM) win many competitions on table data.</p>`,
      run: CANCER + 'from sklearn.ensemble import GradientBoostingClassifier\n\ngb = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3, random_state=0)\ngb.fit(X_train, y_train)\nprint("gradient boosting:", round(gb.score(X_test, y_test), 3))' }
  ],
  vocab: [['ensemble', 'a group of models whose predictions are combined', 'ensamble'],
    ['bootstrap sample', 'a sample of the same size drawn with replacement', 'muestra bootstrap'],
    ['bagging', 'training models on bootstrap samples and letting them vote', 'bagging (agregación bootstrap)'],
    ['random forest', 'bagged trees that also use random feature subsets at each split', 'bosque aleatorio'],
    ['majority vote', 'the class most models predict', 'voto mayoritario'],
    ['boosting', 'training models in sequence, each fixing the mistakes of the ones before', 'boosting'],
    ['n_estimators', 'the number of trees in an ensemble', 'número de estimadores']],
  frames: ['A forest beats one tree because ___.', 'Bagging trains trees ___, while boosting trains them ___.', 'This bootstrap sample left out ___.'],
  recap: 'Ensembles combine many models. Bagging trains trees on bootstrap samples (drawn with replacement) and lets them vote; random forests also pick random features at each split, which lowers variance. Boosting trains small trees in sequence, each correcting the errors so far, which lowers bias.',
  challenges: [
    { t: 'mc', q: 'What does "with replacement" mean in a bootstrap sample?', a: ['A row can be picked more than once', 'Every row is picked exactly once', 'Rows are replaced by random numbers', 'The test set replaces the training set'], c: 0,
      why: 'After a row is drawn, it goes back in the pool, so it can be drawn again. Some rows appear twice and some not at all.' },
    { t: 'type', q: '9 trees vote on an email: 5 say spam and 4 say not spam. What does the forest predict?', ans: ['spam', '1'], ph: 'spam or not spam', why: 'Majority vote: 5 beats 4.' },
    { t: 'code', title: 'Majority vote', q: 'Each row of <code>votes</code> holds 5 trees\' predictions for one example. Store the forest\'s prediction for each example (the most common vote) in <code>final</code>.',
      start: 'import numpy as np\n\nvotes = np.array([[1, 0, 1, 1, 0],\n                  [0, 0, 1, 0, 0],\n                  [2, 2, 1, 2, 0]])\nfinal = \nprint(final)\n',
      test: 'assert list(final) == [1, 0, 2], f"final is {list(final)}. For each row, np.bincount(row).argmax()"',
      hint: 'final = np.array([np.bincount(row).argmax() for row in votes])', sol: 'import numpy as np\n\nvotes = np.array([[1, 0, 1, 1, 0],\n                  [0, 0, 1, 0, 0],\n                  [2, 2, 1, 2, 0]])\nfinal = np.array([np.bincount(row).argmax() for row in votes])\nprint(final)',
      why: 'np.bincount counts each class and argmax picks the most common one: 1, 0 and 2.' },
    { t: 'code', title: 'Bootstrap sample', q: 'Draw a bootstrap sample of the 10 row numbers (same size, <b>with replacement</b>) with the given generator. Store it in <code>sample</code> and the number of rows it left out in <code>n_out</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nrows = np.arange(10)\nsample = rng.choice(rows, size=10, replace=False)\nn_out = 10 - len(set(sample))\nprint(np.sort(sample), n_out)\n',
      test: 'import numpy as np\n_s = np.random.default_rng(0).choice(np.arange(10), size=10, replace=True)\nassert list(sample) == list(_s), "Use replace=True: a bootstrap sample can repeat rows"\nassert n_out == 10 - len(set(_s)), f"n_out is {n_out}"',
      hint: 'replace=True', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nrows = np.arange(10)\nsample = rng.choice(rows, size=10, replace=True)\nn_out = 10 - len(set(sample))\nprint(np.sort(sample), n_out)',
      why: 'Without replacement, a same-size sample is just the data shuffled. With replacement, about a third of the rows are left out each time, which is what makes the trees differ.' },
    { t: 'code', title: 'Forest vs tree', q: 'Store the test accuracy of a single <code>DecisionTreeClassifier(random_state=0)</code> in <code>acc_tree</code> and of <code>RandomForestClassifier(n_estimators=100, random_state=0)</code> in <code>acc_forest</code>.',
      start: CANCER + 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\nacc_tree = \nacc_forest = \nprint(acc_tree, acc_forest)\n',
      test: 'from sklearn.tree import DecisionTreeClassifier as _T\nfrom sklearn.ensemble import RandomForestClassifier as _F\nassert abs(acc_tree - _T(random_state=0).fit(X_train, y_train).score(X_test, y_test)) < 1e-9, "acc_tree: fit the tree on the training set, score on the test set"\nassert abs(acc_forest - _F(n_estimators=100, random_state=0).fit(X_train, y_train).score(X_test, y_test)) < 1e-9, "acc_forest: n_estimators=100, random_state=0"\nassert acc_forest > acc_tree',
      hint: 'DecisionTreeClassifier(random_state=0).fit(X_train, y_train).score(X_test, y_test), and the same with RandomForestClassifier(n_estimators=100, random_state=0)',
      sol: CANCER + 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\nacc_tree = DecisionTreeClassifier(random_state=0).fit(X_train, y_train).score(X_test, y_test)\nacc_forest = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train).score(X_test, y_test)\nprint(acc_tree, acc_forest)',
      why: 'The single tree scores about 0.91 and the forest about 0.96: averaging many different trees cancels much of their individual overfitting.' },
    { t: 'sort', q: 'Bagging (random forest) or boosting?', bins: ['Bagging', 'Boosting'],
      items: [['Trees are trained independently, in any order', 0], ['Each new tree focuses on the previous mistakes', 1], ['Mainly reduces variance', 0], ['Mainly reduces bias', 1], ['AdaBoost and gradient boosting', 1]],
      why: 'Bagging = parallel and averaging. Boosting = sequential and correcting.' },
    { t: 'mc', q: 'Why does a random forest pick a random subset of features at each split?', a: ['So the trees are less alike and their errors cancel better', 'To make each tree more accurate on its own', 'Because trees cannot use all features', 'To scale the features'], c: 0,
      why: 'If every tree used the same strong feature at the top, they would make the same mistakes. Randomness makes them disagree usefully.' },
    { t: 'code', title: 'Gradient boosting', q: 'Train <code>GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3, random_state=0)</code> and store its test accuracy in <code>acc</code>.',
      start: CANCER + 'from sklearn.ensemble import GradientBoostingClassifier\n\ngb = \nacc = \nprint(acc)\n',
      test: 'from sklearn.ensemble import GradientBoostingClassifier as _G\n_a = _G(n_estimators=100, learning_rate=0.1, max_depth=3, random_state=0).fit(X_train, y_train).score(X_test, y_test)\nassert abs(acc - _a) < 1e-9, f"acc is {acc}. Fit on the training set and score on the test set."',
      hint: 'gb = GradientBoostingClassifier(...).fit(X_train, y_train); acc = gb.score(X_test, y_test)',
      sol: CANCER + 'from sklearn.ensemble import GradientBoostingClassifier\n\ngb = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3, random_state=0).fit(X_train, y_train)\nacc = gb.score(X_test, y_test)\nprint(acc)',
      why: 'About 0.977 here. learning_rate shrinks each tree\'s contribution, like the step size in gradient descent.' },
    { t: 'type', q: 'A bootstrap sample of size n is drawn from n rows. For large n, about what fraction of rows is never picked? Give a decimal to 2 places.', ans: ['0.37', '.37', '0.368', '37%', '1/e'], ph: 'a decimal',
      why: 'Each row is missed with probability (1 − 1/n)ⁿ ≈ 1/e ≈ 0.37. Those left-out rows ("out-of-bag") can be used to test each tree for free.' },
    { t: 'order', q: 'Put the steps of building a random forest in order.',
      items: ['Draw a bootstrap sample of the training set', 'Grow a tree on it, using a random subset of features at each split', 'Repeat for every tree in the forest', 'Predict by majority vote of the trees'],
      why: 'Sample, grow, repeat, vote.' },
    { t: 'mc', q: 'You add more and more trees to a random forest. What happens to overfitting?', a: ['It does not get worse; accuracy levels off', 'It gets much worse', 'The forest turns into one tree', 'Accuracy keeps rising forever'], c: 0,
      why: 'Averaging more independent-ish trees only steadies the vote. Extra trees cost time, not accuracy. (Boosting is different: too many rounds can overfit.)' },
    { t: 'type', q: 'Round 1 style: 5 independent models are each right 70% of the time. A majority vote needs at least 3 right. If you are told exactly 4 are right, does the vote get it right? Type yes or no.', ans: ['yes', 'y'], ph: 'yes or no', why: '4 of 5 is a majority, so the ensemble answers correctly even though one model is wrong.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is a bootstrap sample?', a: ['A same-size sample drawn with replacement', 'The test set', 'The first half of the data', 'A sample with no repeats'], c: 0 },
    { q: 'How does boosting build its trees?', a: ['In sequence, each fixing earlier mistakes', 'All at once, independently', 'From the test set', 'By deleting features'], c: 0 },
    { q: 'Which mainly reduces variance?', a: ['Bagging / random forests', 'Boosting', 'A deeper single tree', 'Removing the test set'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '6.3', title: 'Support Vector Machines', tagline: 'The widest street between classes, support vectors, the C setting, and kernels for curved boundaries',
  goal: 'Explain the maximum-margin idea and support vectors, classify a point with w · x + b by hand, use C to trade margin for mistakes, and use an RBF kernel for data a straight line cannot split.',
  learn: [
    { h: 'The widest street', html: `<p>Many lines can separate two classes. A <b>support vector machine</b> picks the one with the widest <b>margin</b>: the widest empty "street" between the classes. The points on the edges of the street are the <b>support vectors</b>; only they decide the boundary.</p>
      <p>A linear SVM predicts with the sign of <b>w · x + b</b>: positive is one class, negative the other.</p>`,
      run: 'from sklearn.datasets import make_blobs\nfrom sklearn.svm import SVC\n\nX, y = make_blobs(n_samples=40, centers=2, random_state=6)\nsvm = SVC(kernel="linear", C=1000).fit(X, y)\nprint("support vectors:", len(svm.support_vectors_), "of", len(X))\nprint("w =", svm.coef_.round(2), " b =", svm.intercept_.round(2))' },
    { h: 'Soft margins and C', html: `<p>Real data overlaps, so SVMs allow some points inside the street or on the wrong side. <b>C</b> sets the penalty for those mistakes:</p>
      <ul><li><b>Large C</b>: few mistakes allowed, narrow street, risk of overfitting.</li><li><b>Small C</b>: wider street, more mistakes tolerated, smoother boundary.</li></ul>
      <p>SVMs use distances, so <b>scale the features first</b>.</p>`,
      run: CANCER + 'from sklearn.svm import SVC\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nprint("raw:   ", round(SVC().fit(X_train, y_train).score(X_test, y_test), 3))\nfor C in [0.01, 1, 100]:\n    m = make_pipeline(StandardScaler(), SVC(C=C)).fit(X_train, y_train)\n    print("scaled, C =", C, round(m.score(X_test, y_test), 3))' },
    { h: 'Kernels: curved boundaries', html: `<p>Some data cannot be split by a straight line, like one class in a ring around the other. The <b>kernel trick</b> lets an SVM act as if the data were mapped into more dimensions where a flat boundary works, without computing the mapping. The <b>RBF</b> (radial basis function) kernel is the usual choice; <code>gamma</code> sets how wiggly the boundary can be.</p>`,
      run: 'from sklearn.datasets import make_circles\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.svm import SVC\n\nX, y = make_circles(n_samples=200, noise=0.1, factor=0.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor k in ["linear", "rbf"]:\n    print(k, round(SVC(kernel=k).fit(X_train, y_train).score(X_test, y_test), 3))' }
  ],
  vocab: [['support vector machine', 'a classifier that finds the widest margin between classes', 'máquina de vectores de soporte'],
    ['margin', 'the width of the empty street between the classes', 'margen'],
    ['support vectors', 'the training points on the edge of the margin that fix the boundary', 'vectores de soporte'],
    ['hyperplane', 'a flat boundary: a line in 2D, a plane in 3D', 'hiperplano'],
    ['C', 'the penalty for points inside the margin or misclassified', 'parámetro C'],
    ['kernel', 'a similarity function that lets an SVM draw curved boundaries', 'kernel (núcleo)'],
    ['RBF kernel', 'the radial basis function kernel, based on distance', 'kernel RBF']],
  frames: ['The support vectors are ___ because ___.', 'A smaller C makes the margin ___.', 'A linear kernel fails here because ___.'],
  recap: 'An SVM finds the boundary with the widest margin; only the support vectors on its edges matter. A linear SVM predicts with the sign of w · x + b. C trades margin width for training mistakes, features must be scaled, and kernels like RBF draw curved boundaries.',
  challenges: [
    { t: 'type', q: 'A linear SVM has w = [2, −1] and b = −3. Is the point x = [4, 1] on the positive or negative side? Type positive or negative.', ans: ['positive', '+', 'pos'], ph: 'positive or negative', why: 'w · x + b = 8 − 1 − 3 = 4 > 0, so positive.' },
    { t: 'mc', q: 'Which training points decide where an SVM\'s boundary goes?', a: ['Only the support vectors on the edge of the margin', 'All points equally', 'The points farthest from the boundary', 'The test points'], c: 0,
      why: 'Move any other point (without crossing the street) and the boundary does not change.' },
    { t: 'code', title: 'Predict by hand', q: 'Store the predicted class of each point in <code>preds</code>: 1 if w · x + b &gt; 0, else 0. Use one NumPy expression, no loop.',
      start: 'import numpy as np\n\nw = np.array([2, -1])\nb = -3\nX = np.array([[4, 1], [1, 2], [3, 3], [0, -5]])\npreds = \nprint(preds)\n',
      test: 'assert "for " not in _code, "Try it without a loop: X @ w + b gives every score at once"\nassert list(preds) == [1, 0, 0, 1], f"preds is {list(preds)}. Use (X @ w + b > 0).astype(int)"',
      hint: '(X @ w + b > 0).astype(int)', sol: 'import numpy as np\n\nw = np.array([2, -1])\nb = -3\nX = np.array([[4, 1], [1, 2], [3, 3], [0, -5]])\npreds = (X @ w + b > 0).astype(int)\nprint(preds)',
      why: 'The scores are 4, −3, 0 and 2. Exactly 0 sits on the boundary and counts as 0 here.' },
    { t: 'code', title: 'Count support vectors', q: 'Fit <code>SVC(kernel="linear", C=1000)</code> to the blobs and store the number of support vectors in <code>n_sv</code>.',
      start: 'from sklearn.datasets import make_blobs\nfrom sklearn.svm import SVC\n\nX, y = make_blobs(n_samples=40, centers=2, random_state=6)\nsvm = \nn_sv = \nprint(n_sv)\n',
      test: 'assert n_sv == 3, f"n_sv is {n_sv}. Use len(svm.support_vectors_)"', hint: 'svm = SVC(kernel="linear", C=1000).fit(X, y); n_sv = len(svm.support_vectors_)',
      sol: 'from sklearn.datasets import make_blobs\nfrom sklearn.svm import SVC\n\nX, y = make_blobs(n_samples=40, centers=2, random_state=6)\nsvm = SVC(kernel="linear", C=1000).fit(X, y)\nn_sv = len(svm.support_vectors_)\nprint(n_sv)',
      why: 'Only 3 of the 40 points touch the margin. The other 37 could move freely without changing the model.' },
    { t: 'mc', q: 'What does a very large C do to a soft-margin SVM?', a: ['It allows almost no training mistakes, so the margin narrows and it may overfit', 'It makes the margin very wide', 'It removes all support vectors', 'It switches to a kernel'], c: 0,
      why: 'C is the cost of each violation. A huge cost forces the boundary to bend around every training point.' },
    { t: 'code', title: 'Scale before SVM', q: 'SVMs need scaled features. Store the test accuracy of a pipeline with <code>StandardScaler</code> and <code>SVC()</code> in <code>acc</code>.',
      start: CANCER + 'from sklearn.svm import SVC\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = SVC().fit(X_train, y_train)\nacc = model.score(X_test, y_test)\nprint(acc)\n',
      test: 'assert abs(acc - 0.97660) < 1e-4, f"acc is {acc}. Use make_pipeline(StandardScaler(), SVC())"', hint: 'model = make_pipeline(StandardScaler(), SVC()).fit(X_train, y_train)',
      sol: CANCER + 'from sklearn.svm import SVC\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(StandardScaler(), SVC()).fit(X_train, y_train)\nacc = model.score(X_test, y_test)\nprint(acc)',
      why: 'Without scaling, the features measured in the thousands dominate the distances (about 0.924). Scaled, it reaches about 0.977.' },
    { t: 'code', title: 'Rings need a kernel', q: 'A straight line cannot split these rings. Store the test accuracy of <code>SVC(kernel="linear")</code> in <code>acc_lin</code> and of <code>SVC(kernel="rbf")</code> in <code>acc_rbf</code>.',
      start: 'from sklearn.datasets import make_circles\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.svm import SVC\n\nX, y = make_circles(n_samples=200, noise=0.1, factor=0.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nacc_lin = \nacc_rbf = \nprint(acc_lin, acc_rbf)\n',
      test: 'assert acc_lin < 0.7, f"acc_lin is {acc_lin}. Fit SVC(kernel=\\"linear\\") and score it on the test set."\nassert acc_rbf > 0.95, f"acc_rbf is {acc_rbf}. Fit SVC(kernel=\\"rbf\\")"',
      hint: 'SVC(kernel="linear").fit(X_train, y_train).score(X_test, y_test), then the same with "rbf"',
      sol: 'from sklearn.datasets import make_circles\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.svm import SVC\n\nX, y = make_circles(n_samples=200, noise=0.1, factor=0.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nacc_lin = SVC(kernel="linear").fit(X_train, y_train).score(X_test, y_test)\nacc_rbf = SVC(kernel="rbf").fit(X_train, y_train).score(X_test, y_test)\nprint(acc_lin, acc_rbf)',
      why: 'The linear SVM is about as good as guessing (about 0.52). The RBF kernel draws a circle-shaped boundary and gets them all.' },
    { t: 'sort', q: 'Wider margin or narrower margin?', bins: ['Wider margin', 'Narrower margin'],
      items: [['Make C smaller', 0], ['Make C larger', 1], ['Tolerate more training mistakes', 0], ['Force every training point onto the right side', 1]],
      why: 'Small C = cheap mistakes = wide, forgiving street.' },
    { t: 'type', q: 'The margin of a linear SVM has width 2 ÷ ‖w‖. If w = [3, 4], what is the margin width? Give a decimal.', ans: ['0.4', '.4', '2/5'], ph: 'a decimal', why: '‖w‖ = √(9 + 16) = 5, so the width is 2 ÷ 5 = 0.4. Smaller weights mean a wider street.' },
    { t: 'mc', q: 'What does the kernel trick let an SVM do?', a: ['Draw curved boundaries by working as if in more dimensions, without computing them', 'Train without any data', 'Skip scaling', 'Use only one feature'], c: 0,
      why: 'The kernel computes similarities as if the data had been mapped to a richer space, where a flat boundary can separate it.' },
    { t: 'order', q: 'Put the lines in order to train a well-set-up SVM.',
      items: ['<code>from sklearn.svm import SVC</code>', '<code>model = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1))</code>', '<code>model.fit(X_train, y_train)</code>', '<code>print(model.score(X_test, y_test))</code>'],
      why: 'Import, build a pipeline that scales first, fit, score.' },
    { t: 'type', q: 'Round 1 style: a linear SVM has w = [1, 2, −1] and b = 0.5. What is the score w · x + b for x = [2, 0, 3]?', ans: ['-0.5', '−0.5', '-.5'], ph: 'a number', why: '2 + 0 − 3 + 0.5 = −0.5, so the point is just on the negative side.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What are support vectors?', a: ['Training points on the edge of the margin', 'All the test points', 'The weights', 'Points far from the boundary'], c: 0 },
    { q: 'Why scale features before an SVM?', a: ['It uses distances, so big-range features dominate', 'SVMs cannot read integers', 'It adds support vectors', 'It is not needed'], c: 0 },
    { q: 'Which kernel can separate a ring around a center?', a: ['RBF', 'Linear', 'None', 'Only a tree can'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '6.4', title: 'Naive Bayes and Text', tagline: 'Bayes\' rule, turning text into word counts, and a spam filter that learns from examples',
  goal: 'Apply Bayes\' rule by hand, turn documents into word-count vectors with CountVectorizer, explain the naive independence assumption and smoothing, and train a MultinomialNB spam filter.',
  learn: [
    { h: 'Bayes\' rule', html: `<p><b>Bayes\' rule</b> flips a conditional probability: <b>P(A | B) = P(B | A) × P(A) ÷ P(B)</b>.</p>
      <p>Spam example: 20% of email is spam. "Free" appears in 60% of spam and 5% of normal email. Then P(free) = 0.6 × 0.2 + 0.05 × 0.8 = 0.16, and P(spam | free) = 0.6 × 0.2 ÷ 0.16 = 0.75.</p>`,
      run: 'p_spam = 0.2\np_free_given_spam = 0.6\np_free_given_ham = 0.05\np_free = p_free_given_spam * p_spam + p_free_given_ham * (1 - p_spam)\nprint("P(free) =", p_free)\nprint("P(spam | free) =", p_free_given_spam * p_spam / p_free)' },
    { h: 'Text becomes numbers', html: `<p>A <b>bag of words</b> ignores word order and counts how often each word appears. <code>CountVectorizer</code> learns the <b>vocabulary</b> (one column per word) and turns each document into a row of counts. Most entries are 0, so the result is stored as a <b>sparse</b> matrix.</p>`,
      run: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nprint(vec.get_feature_names_out())\nprint(X.toarray()[4])     # counts for "free money free prize"' },
    { h: 'The naive part', html: `<p><b>Naive Bayes</b> scores each class with P(class) × P(word₁ | class) × P(word₂ | class) × … and picks the higher. It is "naive" because it assumes the words are <b>independent</b> given the class, which is false but works surprisingly well.</p>
      <p>A word never seen in spam would give P = 0 and wipe out the whole product, so <b>Laplace smoothing</b> adds 1 to every count (<code>alpha=1</code> in MultinomialNB).</p>`,
      run: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nnb = MultinomialNB().fit(X, labels)\nnew = ["free money today", "team meeting at noon"]\nprint(nb.predict(vec.transform(new)))\nprint(nb.predict_proba(vec.transform(new)).round(2))' }
  ],
  vocab: [['Bayes\' rule', 'P(A | B) = P(B | A) × P(A) ÷ P(B)', 'regla de Bayes'],
    ['prior', 'the probability of a class before seeing the evidence, like P(spam)', 'probabilidad a priori'],
    ['posterior', 'the probability after seeing the evidence, like P(spam | free)', 'probabilidad a posteriori'],
    ['bag of words', 'a document represented by its word counts, ignoring order', 'bolsa de palabras'],
    ['vocabulary', 'the list of words that become columns', 'vocabulario'],
    ['naive assumption', 'treating features as independent given the class', 'supuesto ingenuo'],
    ['Laplace smoothing', 'adding 1 to every count so no probability is 0', 'suavizado de Laplace']],
  frames: ['P(spam | ___) is ___ because ___.', 'The vocabulary has ___ words, so each document becomes ___.', 'Smoothing matters here because ___.'],
  recap: 'Bayes\' rule: P(A | B) = P(B | A) × P(A) ÷ P(B). CountVectorizer turns documents into word-count vectors over a vocabulary. Naive Bayes multiplies the prior by each word\'s probability given the class, assuming independence, and Laplace smoothing keeps unseen words from zeroing the product.',
  challenges: [
    { t: 'type', q: 'P(spam) = 0.5, P(free | spam) = 0.4 and P(free) = 0.25. What is P(spam | free)?', ans: ['0.8', '.8', '4/5', '80%'], ph: 'a decimal', why: '0.4 × 0.5 ÷ 0.25 = 0.2 ÷ 0.25 = 0.8.' },
    { t: 'code', title: 'Bayes by hand', q: '1% of people have a condition. A test is positive for 90% of people who have it and 5% of people who do not. Store P(positive) in <code>p_pos</code> and P(condition | positive) in <code>p_cond</code>.',
      start: 'p_c = 0.01\np_pos_given_c = 0.90\np_pos_given_not = 0.05\np_pos = \np_cond = \nprint(p_pos, p_cond)\n',
      test: 'assert abs(p_pos - 0.0585) < 1e-9, f"p_pos is {p_pos}. Add both ways to test positive: 0.9 × 0.01 + 0.05 × 0.99"\nassert abs(p_cond - 0.009 / 0.0585) < 1e-9, f"p_cond is {p_cond}. Use p_pos_given_c * p_c / p_pos"',
      hint: 'p_pos = p_pos_given_c * p_c + p_pos_given_not * (1 - p_c); p_cond = p_pos_given_c * p_c / p_pos',
      sol: 'p_c = 0.01\np_pos_given_c = 0.90\np_pos_given_not = 0.05\np_pos = p_pos_given_c * p_c + p_pos_given_not * (1 - p_c)\np_cond = p_pos_given_c * p_c / p_pos\nprint(p_pos, p_cond)',
      why: 'Only about 15% of positives really have the condition: the condition is so rare that false alarms outnumber true cases. This is the base-rate effect.' },
    { t: 'mc', q: 'Why is naive Bayes called "naive"?', a: ['It assumes the features are independent given the class', 'It was invented by beginners', 'It ignores the prior', 'It cannot handle text'], c: 0,
      why: 'Words like "free" and "prize" are clearly related, but naive Bayes multiplies their probabilities as if they were not. It still works well.' },
    { t: 'code', title: 'Build a vocabulary', q: 'Use <code>CountVectorizer</code> on <code>docs</code>. Store the number of words in its vocabulary in <code>n_words</code> and the count matrix (as a regular array) in <code>counts</code>.',
      start: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\n\nvec = CountVectorizer()\nX = \nn_words = \ncounts = \nprint(n_words, counts.shape)\n',
      test: 'assert n_words == 12, f"n_words is {n_words}. Use len(vec.vocabulary_) after fit_transform"\nassert counts.shape == (6, 12), f"counts has shape {counts.shape}. Use X.toarray()"\nassert counts[4].sum() == 4, "\\"free money free prize\\" has 4 words"',
      hint: 'X = vec.fit_transform(docs); n_words = len(vec.vocabulary_); counts = X.toarray()',
      sol: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nn_words = len(vec.vocabulary_)\ncounts = X.toarray()\nprint(n_words, counts.shape)',
      why: '12 different words (CountVectorizer skips one-letter words like "a" by default), so each of the 6 documents becomes a row of 12 counts.' },
    { t: 'type', q: 'Bag of words with the vocabulary [free, money, win]: what is the count vector for "win win money"? Type it like [a, b, c].', ans: ['re:^\\[?\\s*0[\\s,]+1[\\s,]+2\\s*\\]?$'], ph: '[a, b, c]', why: 'free 0 times, money once, win twice: [0, 1, 2].' },
    { t: 'code', title: 'Spam filter', q: 'Train a <code>MultinomialNB</code> on the word counts and store its predictions for the two new messages in <code>preds</code>.',
      start: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nnb = \nnew = ["free money today", "team meeting at noon"]\npreds = \nprint(preds)\n',
      test: 'assert list(preds) == [1, 0], f"preds is {list(preds)}. Fit MultinomialNB on X and labels, then predict vec.transform(new)"\nassert "vec.transform(new)" in _code.replace(" ", "") or "vec.transform([" in _code, "Turn the new messages into counts with vec.transform (not fit_transform)"',
      hint: 'nb = MultinomialNB().fit(X, labels); preds = nb.predict(vec.transform(new))',
      sol: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nnb = MultinomialNB().fit(X, labels)\nnew = ["free money today", "team meeting at noon"]\npreds = nb.predict(vec.transform(new))\nprint(preds)',
      why: '"free" and "money" appear only in spam, while "meeting" and "noon" appear only in normal email. New text uses transform so it gets the same columns.' },
    { t: 'code', title: 'Refit by mistake', q: 'This crashes because the new messages get a <b>new</b> vocabulary with different columns. Fix it so they use the vocabulary learned from the training docs.',
      start: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nnb = MultinomialNB().fit(X, labels)\nX_new = vec.fit_transform(["win a prize", "notes from the meeting"])\npreds = nb.predict(X_new)\nprint(preds)\n',
      test: 'assert list(preds) == [1, 0], f"preds is {list(preds)}"\nassert X_new.shape[1] == 12, "X_new should have the 12 training columns"', hint: 'X_new = vec.transform([...])',
      sol: DOCS + 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nvec = CountVectorizer()\nX = vec.fit_transform(docs)\nnb = MultinomialNB().fit(X, labels)\nX_new = vec.transform(["win a prize", "notes from the meeting"])\npreds = nb.predict(X_new)\nprint(preds)',
      why: 'Same rule as the scaler: fit on training data, only transform new data. Words not in the training vocabulary (like "from") are ignored.' },
    { t: 'mc', q: 'The word "lottery" never appeared in any normal email in training. Without smoothing, what happens to P(normal | message) for a message containing "lottery"?', a: ['It becomes 0, no matter what the other words say', 'It doubles', 'Nothing changes', 'It becomes 1'], c: 0,
      why: 'One factor of 0 makes the whole product 0. Laplace smoothing adds 1 to each count so unseen words get a small, non-zero probability.' },
    { t: 'sort', q: 'Prior, likelihood or posterior?', bins: ['Prior', 'Likelihood', 'Posterior'],
      items: [['P(spam), before reading the email', 0], ['P("free" | spam)', 1], ['P(spam | the email\'s words)', 2], ['20% of all email is spam', 0], ['P(positive test | has the condition)', 1]],
      why: 'Prior = before evidence, likelihood = evidence given the class, posterior = class given the evidence.' },
    { t: 'order', q: 'Put the steps of a naive Bayes spam filter in order.',
      items: ['Turn the training emails into word counts with fit_transform', 'Fit MultinomialNB on the counts and labels', 'Turn a new email into counts with transform', 'Predict the class with the higher posterior'],
      why: 'Learn the vocabulary and word probabilities from training data, then apply them to new text.' },
    { t: 'type', q: 'With Laplace smoothing (add 1), a word appeared 3 times in spam. Spam has 20 words in total and the vocabulary has 10 words. What is P(word | spam) = (3 + 1) ÷ (20 + 10)? Give a fraction or decimal.', ans: ['4/30', '2/15', 're:^0?\\.13\\d*$'], ph: 'a fraction', why: '(3 + 1) ÷ (20 + 10) = 4 ÷ 30 ≈ 0.133. Adding the vocabulary size to the bottom keeps the probabilities summing to 1.' },
    { t: 'type', q: 'Round 1 style: P(A) = 0.3, P(B | A) = 0.5, P(B | not A) = 0.1. What is P(A | B)? Give a fraction or decimal.', ans: ['15/22', 're:^0?\\.68\\d*$'], ph: 'a fraction',
      why: 'P(B) = 0.5 × 0.3 + 0.1 × 0.7 = 0.22. P(A | B) = 0.15 ÷ 0.22 = 15/22 ≈ 0.68.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Bayes\' rule computes P(A | B) as:', a: ['P(B | A) × P(A) ÷ P(B)', 'P(A) + P(B)', 'P(A) × P(B)', 'P(B | A) − P(A)'], c: 0 },
    { q: 'What does CountVectorizer produce?', a: ['A matrix of word counts, one column per vocabulary word', 'A list of sentences', 'A trained classifier', 'Word meanings'], c: 0 },
    { q: 'Why use transform, not fit_transform, on new text?', a: ['To keep the same vocabulary columns as training', 'It is faster', 'fit_transform deletes words', 'There is no difference'], c: 0 }
  ] } }
});
})(window.AIO);
