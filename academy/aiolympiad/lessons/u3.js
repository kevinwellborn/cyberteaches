// AI Olympiad Classroom Edition · Unit 3: The Math Behind ML. All writing is original CyberTeaches content.
// Same format as lessons/u1.js. This unit leans toward the USAAIO Round 1 non-coding part: many challenges are quick
// math questions answered without a computer, with NumPy code challenges to check the same ideas.
(function(AIO){

AIO.lesson({
  id: '3.1', title: 'Vectors and Matrices', tagline: 'Vectors, the dot product, length, matrices and predictions for a whole dataset',
  goal: 'Add and scale vectors, compute dot products and lengths, read matrix shapes, and use a matrix times a vector to make predictions for every example at once.',
  learn: [
    { h: 'A vector is a list of numbers', html: `<p>In machine learning, each example is described by a <b>vector</b>: a list of numbers, one per feature. A student might be <code>[hours studied, hours slept, practice tests]</code> = <code>[5, 8, 2]</code>.</p>
      <ul><li><b>Add</b> two vectors item by item: [1, 2] + [3, 4] = [4, 6].</li>
      <li><b>Scale</b> a vector by multiplying every item: 3 × [1, 2] = [3, 6].</li>
      <li>The <b>length</b> (norm) of [3, 4] is √(3² + 4²) = 5, from the Pythagorean theorem.</li></ul>`,
      run: 'import numpy as np\n\na = np.array([1, 2])\nb = np.array([3, 4])\nprint(a + b)\nprint(3 * a)\nprint(np.sqrt((b ** 2).sum()))\nprint(np.linalg.norm(b))' },
    { h: 'The dot product', html: `<p>The <b>dot product</b> multiplies matching items and adds the results: [1, 2, 3] · [4, 5, 6] = 1·4 + 2·5 + 3·6 = 32.</p>
      <p>It is the heart of most models. A linear model gives each feature a <b>weight</b>, and its prediction is the dot product of the weights and the features, plus a bias: <b>ŷ = w · x + b</b>.</p>
      <p>In NumPy: <code>np.dot(w, x)</code> or <code>w @ x</code>. Careful: <code>w * x</code> only multiplies item by item and gives back an array.</p>`,
      run: 'import numpy as np\n\nw = np.array([4, 1, 6])     # weights: how much each feature matters\nx = np.array([5, 8, 2])     # one student: hours studied, slept, practice tests\nb = 30                      # bias\nprint(w * x)                # item by item\nprint(np.dot(w, x))         # the dot product\nprint(w @ x + b)            # predicted score' },
    { h: 'Matrices: a whole dataset', html: `<p>A <b>matrix</b> is a grid of numbers, with a shape of (rows, columns). A dataset is a matrix <b>X</b> with <b>one row per example</b> and one column per feature.</p>
      <p><b>X @ w</b> takes the dot product of every row with w, so it gives a prediction for <b>every example at once</b>. The shapes must fit: a (4, 2) matrix times a vector of length 2 gives 4 predictions.</p>
      <p>The <b>transpose</b> <code>X.T</code> swaps rows and columns: shape (4, 2) becomes (2, 4).</p>`,
      run: 'import numpy as np\n\n# 4 houses: size (100 sq ft), bedrooms\nX = np.array([[10, 2],\n              [15, 3],\n              [20, 3],\n              [25, 4]])\nw = np.array([18, 10])\nb = 40\nprint(X.shape)\nprint(X @ w + b)    # a predicted price for every house\nprint(X.T.shape)' }
  ],
  vocab: [['vector', 'a list of numbers, like the features of one example', 'vector'],
    ['dot product', 'multiply matching items of two vectors and add the results', 'producto punto'],
    ['weight', 'a number that says how much a feature matters to a model', 'peso'],
    ['bias', 'the number a linear model adds after the dot product (b in w · x + b)', 'sesgo (término independiente)'],
    ['norm (length)', 'how long a vector is: the square root of the sum of its squared items', 'norma (longitud)'],
    ['matrix', 'a grid of numbers with rows and columns', 'matriz'],
    ['shape', 'the size of a matrix as (rows, columns)', 'forma (dimensiones)'],
    ['transpose', 'swap the rows and columns of a matrix', 'transpuesta']],
  frames: ['The dot product of ___ and ___ is ___ because ___.', 'This matrix has shape ___, so it holds ___ examples with ___ features.', 'The model predicts ___ because w · x + b = ___.'],
  recap: 'A vector lists the features of one example. The dot product multiplies matching items and adds them, and a linear model predicts w · x + b. A matrix holds a whole dataset, one row per example, and X @ w gives a prediction for every row.',
  challenges: [
    { t: 'type', q: 'What is [1, 2] + [3, 4]? Type the vector.', ans: ['re:^[\\[(]?\\s*4\\s*[, ]\\s*6\\s*[\\])]?$'], ph: 'for example [0, 0]',
      near: ['^\\[?1, ?2, ?3, ?4\\]?$', 'That joins the lists. Vector addition adds matching items.'],
      why: 'Add matching items: 1 + 3 = 4 and 2 + 4 = 6, so the answer is [4, 6].' },
    { t: 'type', q: 'What is the dot product [1, 2, 3] · [4, 5, 6]?', ans: ['32', '32.0'], ph: 'a number',
      near: ['^\\[?4', 'That multiplies item by item. Now add the products together.'], hint: '1·4 + 2·5 + 3·6',
      why: '1·4 + 2·5 + 3·6 = 4 + 10 + 18 = 32.' },
    { t: 'mc', q: 'What is the length (norm) of the vector [3, 4]?', a: ['5', '7', '12', '25'], c: 0,
      no: { 1: '3 + 4 adds the items. Length uses squares and a square root.', 3: '25 is 3² + 4². Take the square root.' },
      why: '√(3² + 4²) = √25 = 5. It is the Pythagorean theorem.' },
    { t: 'code', title: 'Dot product went wrong', q: '<code>total</code> should be the dot product of a and b, one number, but it prints an array. Fix it.',
      start: 'import numpy as np\n\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\ntotal = a * b\nprint(total)\n',
      test: 'import numpy as np\nassert np.ndim(total) == 0, f"total is {total}, an array. Use np.dot(a, b), a @ b or (a * b).sum()"\nassert total == 32, f"total is {total}, but the dot product is 32"',
      hint: 'np.dot(a, b) or a @ b', sol: 'import numpy as np\n\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\ntotal = np.dot(a, b)\nprint(total)',
      why: 'a * b multiplies item by item ([4 10 18]). The dot product also adds them up: 32.' },
    { t: 'code', title: 'Weighted score', q: 'A model predicts a test score as w · x + b. Store the prediction for this student in <code>score</code>.',
      start: 'import numpy as np\n\nw = np.array([4, 1, 6])     # weights\nx = np.array([5, 8, 2])     # hours studied, hours slept, practice tests\nb = 30\nscore = \nprint(score)\n',
      test: 'assert score == 70, f"score is {score}. Compute np.dot(w, x) + b"',
      hint: 'np.dot(w, x) + b', sol: 'import numpy as np\n\nw = np.array([4, 1, 6])\nx = np.array([5, 8, 2])\nb = 30\nscore = np.dot(w, x) + b\nprint(score)',
      why: '4·5 + 1·8 + 6·2 = 40, plus the bias 30, is 70. Every linear model, and every neuron in a neural network, starts with this calculation.' },
    { t: 'mc', q: 'A matrix X has shape (3, 2). w is a vector of length 2. What is the shape of X @ w?', a: ['A vector of length 3', 'A vector of length 2', 'A (2, 3) matrix', 'It cannot be computed'], c: 0,
      why: 'Each of the 3 rows is dotted with w, giving one number per row: a vector of length 3.' },
    { t: 'sort', q: 'Can you compute A @ v? The number of columns of A must match the length of v.', bins: ['Works', 'Shapes do not fit'],
      items: [['A is (2, 3), v has length 3', 0], ['A is (2, 3), v has length 2', 1], ['A is (4, 2), v has length 2', 0], ['A is (3, 3), v has length 3', 0], ['A is (2, 5), v has length 3', 1]],
      why: 'A @ v dots every row of A with v, so each row must be as long as v: the number of columns must equal the length of v.' },
    { t: 'code', title: 'Predict every house', q: 'Use one matrix-vector product to store a predicted price for <b>every</b> house in <code>preds</code>: X @ w + b. No loop.',
      start: 'import numpy as np\n\n# size (100 sq ft), bedrooms\nX = np.array([[10, 2],\n              [15, 3],\n              [20, 3],\n              [25, 4]])\nw = np.array([18, 10])\nb = 40\npreds = \nprint(preds)\n',
      test: 'import numpy as np\nassert "for " not in _code, "Do it with X @ w, without a loop"\nassert np.allclose(preds, [240, 340, 430, 530]), f"preds is {preds}. Compute X @ w + b"',
      hint: 'preds = X @ w + b', sol: 'import numpy as np\n\nX = np.array([[10, 2],\n              [15, 3],\n              [20, 3],\n              [25, 4]])\nw = np.array([18, 10])\nb = 40\npreds = X @ w + b\nprint(preds)',
      why: 'X @ w dots each row (one house) with the weights. This is how models predict for thousands of examples at once.' },
    { t: 'type', q: 'A matrix has shape (2, 5). What is the shape of its transpose? Type it like (rows, columns).', ans: ['(5, 2)', '(5,2)', '5, 2', '5,2', '5 x 2', '5x2'], ph: '(rows, columns)',
      why: 'The transpose swaps rows and columns, so (2, 5) becomes (5, 2).' },
    { t: 'code', title: 'Vector length', q: 'Store the length (norm) of <code>v</code> in <code>length</code>. Use the formula √(sum of squares), or np.linalg.norm.',
      start: 'import numpy as np\n\nv = np.array([2, 3, 6])\nlength = \nprint(length)\n',
      test: 'assert abs(length - 7) < 1e-9, f"length is {length}. Square each item, add them, then take the square root."',
      hint: 'np.sqrt((v ** 2).sum())', sol: 'import numpy as np\n\nv = np.array([2, 3, 6])\nlength = np.sqrt((v ** 2).sum())\nprint(length)',
      why: '2² + 3² + 6² = 4 + 9 + 36 = 49, and √49 = 7.' },
    { t: 'order', q: 'Put the lines in order to predict prices for a whole dataset.',
      items: ['<code>import numpy as np</code>', '<code>X = np.array([[10, 2], [15, 3]])</code>', '<code>w = np.array([18, 10])</code>', '<code>preds = X @ w + 40</code>', '<code>print(preds)</code>'],
      why: 'Import NumPy, make the data matrix and the weights, multiply, then print. X and w must both exist before X @ w.' },
    { t: 'type', q: 'Round 1 style, no computer: what is [2, −1, 3] · [4, 5, 1]?', ans: ['6', '6.0'], ph: 'a number',
      hint: 'Watch the sign: −1 · 5 is −5.', near: ['^16$', 'Check the sign of the middle product.'],
      why: '2·4 + (−1)·5 + 3·1 = 8 − 5 + 3 = 6.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is [2, 3] · [4, 1]?', a: ['11', '[8, 3]', '10', '24'], c: 0 },
    { q: 'A dataset matrix X has shape (500, 8). What does each row hold?', a: ['One example with 8 features', 'One feature for 500 examples', '8 examples', 'The weights'], c: 0 },
    { q: 'In ŷ = w · x + b, what does a large weight on a feature mean?', a: ['That feature changes the prediction a lot', 'That feature is missing', 'The bias is zero', 'The model is broken'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '3.2', title: 'Probability and Statistics', tagline: 'Chance, AND and NOT, conditional probability, Bayes and simulation',
  goal: 'Compute simple probabilities, complements and independent AND events, read conditional probability from a table, use Bayes-style reasoning like a spam filter, and check answers by simulation.',
  learn: [
    { h: 'Probability basics', html: `<p>A <b>probability</b> is a number from 0 (never) to 1 (always). When every outcome is equally likely:</p>
      <p style="text-align:center"><b>P(event) = favorable outcomes ÷ total outcomes</b></p>
      <ul><li>Rolling an even number on a die: 3 ÷ 6 = 1/2.</li>
      <li><b>NOT</b> (the complement): P(not A) = 1 − P(A). If P(rain) = 0.3, then P(no rain) = 0.7.</li>
      <li><b>AND</b> for <b>independent</b> events (one does not affect the other): multiply. Two coins both heads: 1/2 × 1/2 = 1/4.</li></ul>
      <p>The <b>expected value</b> is the long-run average: each outcome times its probability, added up. A fair die averages 3.5.</p>` },
    { h: 'Conditional probability', html: `<p><b>P(A | B)</b> means "the probability of A, given that B happened". You only look at the cases where B is true.</p>
      <p>Out of 100 emails, 30 are spam. 24 of the spam emails contain the word "free", and 7 of the 70 normal emails do too.</p>
      <ul><li>P(free | spam) = 24 ÷ 30 = 0.8</li>
      <li>P(spam | free) = 24 ÷ (24 + 7) = 24 ÷ 31 ≈ 0.77</li></ul>
      <p>These two are <b>not</b> the same. Flipping the condition around is what <b>Bayes' rule</b> does, and it is how a spam filter turns word counts into a spam probability.</p>`,
      scene: { table: [['', 'Has "free"', 'No "free"', 'Total'], ['Spam', '24', '6', '30'], ['Not spam', '7', '63', '70'], ['Total', '31', '69', '100']] } },
    { h: 'Check it by simulation', html: `<p>When the math is tricky, let the computer try it thousands of times. <code>np.random.randint(1, 7, size=10000)</code> rolls a die 10,000 times. The fraction of sixes gets close to 1/6 ≈ 0.167. This is the <b>law of large numbers</b>.</p>
      <p><code>np.random.seed(0)</code> makes the "random" numbers the same every run, so results can be checked.</p>`,
      run: 'import numpy as np\n\nnp.random.seed(0)\nrolls = np.random.randint(1, 7, size=10000)\nprint((rolls == 6).mean())          # close to 1/6\nprint(rolls.mean())                  # close to 3.5\ncoins = np.random.randint(0, 2, size=(10000, 2))\nprint((coins.sum(axis=1) == 2).mean())   # both heads: close to 1/4' }
  ],
  vocab: [['probability', 'a number from 0 to 1 for how likely something is', 'probabilidad'],
    ['outcome', 'one possible result, like rolling a 4', 'resultado'],
    ['complement', 'the event that A does not happen: P(not A) = 1 − P(A)', 'complemento'],
    ['independent', 'when one event does not change the chance of the other', 'independiente'],
    ['conditional probability', 'the probability of A given that B happened, written P(A | B)', 'probabilidad condicional'],
    ['Bayes\' rule', 'a way to turn P(B | A) into P(A | B)', 'regla de Bayes'],
    ['expected value', 'the long-run average result', 'valor esperado'],
    ['simulation', 'using a computer to try something many times at random', 'simulación']],
  frames: ['The probability is ___ out of ___, which is ___.', 'P(___ | ___) means ___.', 'These events are independent because ___.'],
  recap: 'Probability is favorable outcomes over total outcomes. P(not A) = 1 − P(A), and independent AND events multiply. P(A | B) looks only at the cases where B happened, and it is not the same as P(B | A). Simulation checks answers by trying thousands of times.',
  challenges: [
    { t: 'type', q: 'You roll a fair six-sided die. What is the probability of an even number? Type a fraction or decimal.', ans: ['1/2', '0.5', '.5', '3/6', '50%'], ph: 'like 1/4 or 0.25',
      hint: 'The even numbers are 2, 4 and 6.', why: '3 even outcomes out of 6: 3/6 = 1/2.' },
    { t: 'mc', q: 'You flip two fair coins. What is the probability that both land heads?', a: ['1/4', '1/2', '1/3', '2'], c: 0,
      no: { 1: 'That is for one coin. Both events must happen, so multiply.' },
      why: 'The flips are independent, so multiply: 1/2 × 1/2 = 1/4. The outcomes are HH, HT, TH and TT, and only one is HH.' },
    { t: 'type', q: 'The chance of rain tomorrow is 0.3. What is the chance it does <b>not</b> rain?', ans: ['0.7', '.7', '7/10', '70%'], ph: 'a decimal',
      why: 'P(not rain) = 1 − 0.3 = 0.7.' },
    { t: 'code', title: 'Probability from data', q: 'Store the fraction of emails labeled spam (1) in <code>p_spam</code>.',
      start: 'labels = [1, 0, 0, 1, 0, 0, 0, 1, 0, 0]   # 1 = spam\np_spam = \nprint(p_spam)\n',
      test: 'assert abs(p_spam - 0.3) < 1e-9, f"p_spam is {p_spam}. Count the 1s and divide by the number of emails."',
      hint: 'sum(labels) / len(labels)', sol: 'labels = [1, 0, 0, 1, 0, 0, 0, 1, 0, 0]\np_spam = sum(labels) / len(labels)\nprint(p_spam)',
      why: '3 of the 10 labels are spam, so p_spam is 0.3. Models estimate probabilities from data exactly like this.' },
    { t: 'code', title: 'Probability is zero?', q: 'This should print 0.25 but prints 0. Fix it.',
      start: 'n_spam = 50\nn_total = 200\np_spam = n_spam // n_total\nprint(p_spam)\n',
      test: 'assert abs(p_spam - 0.25) < 1e-9, f"p_spam is {p_spam}. // drops everything after the decimal point."',
      hint: 'Use / instead of //.', sol: 'n_spam = 50\nn_total = 200\np_spam = n_spam / n_total\nprint(p_spam)',
      why: '// is whole-number division, so 50 // 200 is 0. A probability needs regular division: 50 / 200 = 0.25.' },
    { t: 'type', scene: { table: [['', 'Has "free"', 'No "free"', 'Total'], ['Spam', '24', '6', '30'], ['Not spam', '7', '63', '70']] }, q: 'Using the table, what is P(has "free" | spam)?', ans: ['0.8', '.8', '4/5', '24/30', '80%'], ph: 'a fraction or decimal',
      hint: 'Look only at the spam row.', why: 'Among the 30 spam emails, 24 have "free": 24/30 = 0.8.' },
    { t: 'type', scene: { table: [['', 'Has "free"', 'No "free"', 'Total'], ['Spam', '24', '6', '30'], ['Not spam', '7', '63', '70']] }, q: 'Now flip it: what is P(spam | has "free")? A fraction is fine.', ans: ['24/31', 're:^0?\\.77\\d*$', 're:^77(\\.\\d+)?%$'], ph: 'a fraction or decimal',
      near: ['^(0?\\.8|4/5|24/30)$', 'That is P(free | spam). Now look only at the emails that have "free".'], hint: 'How many emails have "free" in total? 24 + 7.',
      why: '31 emails have "free", and 24 of them are spam: 24/31 ≈ 0.77. P(A | B) and P(B | A) are different numbers.' },
    { t: 'code', title: 'Conditional from a table', q: 'Store P(spam | has "free") in <code>p</code>: the fraction of emails with free = 1 that are spam.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "free": [1, 1, 0, 1, 0, 0, 1, 0, 1, 0],\n    "spam": [1, 1, 0, 0, 0, 1, 1, 0, 1, 0]\n})\np = \nprint(p)\n',
      test: 'assert abs(p - 0.8) < 1e-9, f"p is {p}. Keep only the rows with free == 1, then take the mean of spam."',
      hint: 'df[df["free"] == 1]["spam"].mean()', sol: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "free": [1, 1, 0, 1, 0, 0, 1, 0, 1, 0],\n    "spam": [1, 1, 0, 0, 0, 1, 1, 0, 1, 0]\n})\np = df[df["free"] == 1]["spam"].mean()\nprint(p)',
      why: 'Filtering to free == 1 is the "given" part. 4 of those 5 emails are spam, so p = 0.8. The mean of a 0/1 column is the fraction of 1s.' },
    { t: 'code', title: 'Simulate a die', q: 'Roll a die 10,000 times with NumPy and store the fraction of sixes in <code>p_six</code>. It should come out close to 1/6.',
      start: 'import numpy as np\n\nnp.random.seed(0)\nrolls = np.random.randint(1, 7, size=10000)\np_six = \nprint(p_six)\n',
      test: 'assert abs(p_six - 1/6) < 0.02, f"p_six is {p_six}. Use (rolls == 6).mean()"',
      hint: '(rolls == 6).mean()', sol: 'import numpy as np\n\nnp.random.seed(0)\nrolls = np.random.randint(1, 7, size=10000)\np_six = (rolls == 6).mean()\nprint(p_six)',
      why: 'rolls == 6 is a mask of True and False, and its mean is the fraction of sixes. With 10,000 rolls it lands very close to 1/6 ≈ 0.167.' },
    { t: 'mc', q: 'What is the expected value of one roll of a fair six-sided die?', a: ['3.5', '3', '6', '21'], c: 0,
      why: '(1 + 2 + 3 + 4 + 5 + 6) ÷ 6 = 21 ÷ 6 = 3.5. You can never roll 3.5, but it is the long-run average.' },
    { t: 'multi', q: 'Which pairs of events are <b>independent</b>? Choose all that apply.',
      a: ['Two flips of the same coin', 'Rolling a die and flipping a coin', 'Drawing two cards from a deck without putting the first one back', 'It is cloudy, and it rains', 'Your die roll and your friend\'s die roll'], c: [0, 1, 4],
      why: 'Coins and dice do not remember earlier results. Drawing without replacement changes the deck, and clouds make rain more likely, so those are not independent.' },
    { t: 'code', title: 'Expected value', q: 'A game: you win $10 with probability 0.2 and lose $3 with probability 0.8. Store the expected value in <code>ev</code>.',
      start: 'p_win = 0.2\np_lose = 0.8\nev = \nprint(round(ev, 2))   # round away tiny float noise\n',
      test: 'assert abs(ev - (-0.4)) < 1e-9, f"ev is {ev}. Multiply each result by its probability and add: 10 * 0.2 + (-3) * 0.8"',
      hint: '10 * p_win + (-3) * p_lose', sol: 'p_win = 0.2\np_lose = 0.8\nev = 10 * p_win + (-3) * p_lose\nprint(round(ev, 2))   # round away tiny float noise',
      why: '10 × 0.2 − 3 × 0.8 = 2 − 2.4 = −0.4. On average you lose 40 cents a game, so do not play!' }
  ],
  teacher: { classwork: { D: [
    { q: 'P(A) = 0.25. What is P(not A)?', a: ['0.75', '0.25', '1.25', '0'], c: 0 },
    { q: 'You roll two dice. What is the probability both show 6?', a: ['1/36', '1/6', '1/12', '2/6'], c: 0 },
    { q: 'What does P(spam | free) mean?', a: ['The chance an email is spam, given that it contains "free"', 'The chance an email contains "free", given that it is spam', 'The chance of spam and free together', 'The number of spam emails'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '3.3', title: 'Slopes and Gradient Descent', tagline: 'Slope, derivatives, loss and how a model learns by stepping downhill',
  goal: 'Find slopes and simple derivatives, explain loss as a function of a model\'s weights, and use gradient descent to find the weight with the lowest loss.',
  learn: [
    { h: 'Slope and the derivative', html: `<p>The <b>slope</b> of a line is rise over run: from (1, 2) to (3, 8), the slope is (8 − 2) ÷ (3 − 1) = 3.</p>
      <p>A curve has a different slope at every point. The <b>derivative</b> gives the slope at each x. Two rules cover a lot of Round 1:</p>
      <ul><li>The derivative of <b>x<sup>n</sup></b> is <b>n·x<sup>n−1</sup></b>. So x² has derivative 2x, and at x = 3 the slope is 6.</li>
      <li>Constants multiply through and sums split: 3x² + 2x has derivative 6x + 2.</li></ul>
      <p>You can also estimate a slope with a tiny step h: (f(x + h) − f(x)) ÷ h.</p>`,
      run: 'def f(x):\n    return x ** 2\n\nh = 0.0001\nfor x in [1, 2, 3]:\n    slope = (f(x + h) - f(x)) / h\n    print(x, round(slope, 3))   # close to 2x' },
    { h: 'Loss: how wrong is the model?', html: `<p>Training means picking weights that make the <b>loss</b> (the error, like MSE) as small as possible. Picture the loss as a valley: each weight value is a spot on the ground, and the height is the loss.</p>
      <p>The derivative of the loss tells you which way is uphill. A <b>positive</b> slope means the loss grows as w grows, so make w <b>smaller</b>. A negative slope means make w bigger.</p>` },
    { h: 'Gradient descent', html: `<p><b>Gradient descent</b> repeats one step:</p>
      <p style="text-align:center;font-size:19px"><b>w = w − learning_rate × slope</b></p>
      <ul><li>The minus sign moves <b>downhill</b>.</li>
      <li>The <b>learning rate</b> sets the step size. Too small: very slow. Too large: it jumps past the bottom and can blow up.</li></ul>
      <p>For loss(w) = (w − 3)², the slope is 2(w − 3). Run the loop and watch w slide to 3, where the loss is 0.</p>`,
      run: 'w = 0.0\nlr = 0.1\nfor step in range(25):\n    grad = 2 * (w - 3)       # slope of (w - 3) ** 2\n    w = w - lr * grad\n    if step % 5 == 0:\n        print(step, round(w, 4), round((w - 3) ** 2, 4))\nprint("final w:", round(w, 4))' }
  ],
  vocab: [['slope', 'rise over run: how fast a line goes up', 'pendiente'],
    ['derivative', 'the slope of a curve at a point', 'derivada'],
    ['loss', 'a number that measures how wrong a model is; training makes it small', 'pérdida'],
    ['gradient', 'the slope of the loss for each weight; it points uphill', 'gradiente'],
    ['gradient descent', 'repeatedly stepping the weights downhill to lower the loss', 'descenso de gradiente'],
    ['learning rate', 'the size of each gradient descent step', 'tasa de aprendizaje'],
    ['minimum', 'the lowest point of the loss', 'mínimo'],
    ['converge', 'settle down close to the answer', 'converger']],
  frames: ['The slope is positive, so I should make w ___.', 'The derivative of ___ is ___.', 'A learning rate that is too ___ makes ___.'],
  recap: 'Slope is rise over run, and the derivative is the slope of a curve (x^n gives n·x^(n−1)). Training lowers the loss. Gradient descent steps w = w − learning_rate × slope, downhill, again and again. Pick a learning rate that is not too small or too large.',
  challenges: [
    { t: 'type', q: 'What is the slope of the line through (1, 2) and (3, 8)?', ans: ['3', '3.0'], ph: 'a number',
      hint: '(8 − 2) ÷ (3 − 1)', why: 'Rise is 8 − 2 = 6, run is 3 − 1 = 2, so the slope is 6 ÷ 2 = 3.' },
    { t: 'mc', q: 'The derivative of f(x) = x² is 2x. What is the slope of f at x = 3?', a: ['6', '9', '3', '2'], c: 0,
      no: { 1: 'That is f(3), the height. The slope is the derivative.' },
      why: '2 × 3 = 6. The height at x = 3 is 9, but the slope there is 6.' },
    { t: 'mc', q: 'During training, the slope of the loss at the current weight w is <b>positive</b>. What should gradient descent do?', a: ['Make w smaller', 'Make w bigger', 'Keep w the same', 'Set w to 0'], c: 0,
      why: 'A positive slope means the loss goes up as w goes up. To go downhill, move w down. That is the minus sign in w − lr × slope.' },
    { t: 'code', title: 'Estimate a slope', q: 'Estimate the slope of f(x) = x² at x = 3 with a tiny step: (f(3 + h) − f(3)) ÷ h. Store it in <code>slope</code>.',
      start: 'def f(x):\n    return x ** 2\n\nh = 0.001\nslope = \nprint(slope)\n',
      test: 'assert abs(slope - 6) < 0.01, f"slope is {slope}. Compute (f(3 + h) - f(3)) / h"',
      hint: '(f(3 + h) - f(3)) / h', sol: 'def f(x):\n    return x ** 2\n\nh = 0.001\nslope = (f(3 + h) - f(3)) / h\nprint(slope)',
      why: 'The answer is about 6.001, very close to the exact derivative 2 × 3 = 6. Smaller h gets even closer.' },
    { t: 'code', title: 'Wrong direction', q: 'This gradient descent should find w = 3, but w runs off to a huge number. Fix the bug.',
      start: 'w = 0.0\nlr = 0.1\nfor step in range(100):\n    grad = 2 * (w - 3)\n    w = w + lr * grad\nprint(w)\n',
      test: 'assert abs(w - 3) < 0.01, f"w is {w}. Gradient descent steps against the slope."',
      hint: 'Downhill means subtracting: w = w - lr * grad', sol: 'w = 0.0\nlr = 0.1\nfor step in range(100):\n    grad = 2 * (w - 3)\n    w = w - lr * grad\nprint(w)',
      why: 'Adding the gradient climbs uphill, so the loss keeps growing. The minus sign is what makes it descent.' },
    { t: 'type', q: 'One step of gradient descent: w = 5, the slope is 4, and the learning rate is 0.1. What is the new w?', ans: ['4.6'], ph: 'a number',
      near: ['^5\\.4$', 'Gradient descent subtracts.'], hint: 'w − lr × slope = 5 − 0.1 × 4',
      why: '5 − 0.1 × 4 = 5 − 0.4 = 4.6.' },
    { t: 'mc', q: 'What usually happens when the learning rate is much too large?', a: ['The steps jump past the bottom, and the loss bounces around or blows up', 'Training becomes very slow but steady', 'The model becomes perfect', 'Nothing changes'], c: 0,
      why: 'Huge steps overshoot the minimum, land higher on the other side, and can grow every time.' },
    { t: 'code', title: 'Gradient descent', q: 'Minimize loss(w) = (w − 7)². Its slope is 2(w − 7). Start at w = 0 with learning rate 0.1, run 100 steps, and leave the answer in <code>w</code>.',
      start: 'w = 0.0\nlr = 0.1\nfor step in range(100):\n    grad = \n    w = \nprint(w)\n',
      test: 'assert abs(w - 7) < 1e-3, f"w is {w}. grad = 2 * (w - 7) and w = w - lr * grad"',
      hint: 'grad = 2 * (w - 7), then w = w - lr * grad', sol: 'w = 0.0\nlr = 0.1\nfor step in range(100):\n    grad = 2 * (w - 7)\n    w = w - lr * grad\nprint(w)',
      why: 'Each step moves w a fraction of the way toward 7, where the slope is 0 and the loss is lowest.' },
    { t: 'sort', q: 'Is each sign of a learning rate that is too small, or too large?', bins: ['Too small', 'Too large'],
      items: [['Thousands of steps and the loss has barely moved', 0], ['The loss goes up and up', 1], ['w bounces from one side of the valley to the other', 1], ['Tiny, careful steps that take forever', 0]],
      why: 'Too small: slow crawling. Too large: overshooting, bouncing, and sometimes blowing up.' },
    { t: 'order', q: 'Put the steps of gradient descent in order.',
      items: ['Start with a guess for the weight', 'Compute the slope (gradient) of the loss at that weight', 'Step the weight the opposite way: w = w − lr × slope', 'Repeat until the loss stops going down'],
      why: 'Guess, measure the slope, step downhill, repeat. Neural networks with billions of weights train with this same loop.' },
    { t: 'code', title: 'Learn a slope from data', q: 'Fit ŷ = w · x to the data. The slope of the MSE is <code>np.mean(2 * (w * x - y) * x)</code>. Run gradient descent so <code>w</code> ends close to the best value.',
      start: 'import numpy as np\n\nx = np.array([1, 2, 3, 4])\ny = np.array([2, 4, 6, 8])\nw = 0.0\nlr = 0.01\nfor step in range(200):\n    grad = \n    w = \nprint(w)\n',
      test: 'assert abs(w - 2) < 1e-3, f"w is {w}. grad = np.mean(2 * (w * x - y) * x) and w = w - lr * grad"',
      hint: 'grad = np.mean(2 * (w * x - y) * x), then w = w - lr * grad',
      sol: 'import numpy as np\n\nx = np.array([1, 2, 3, 4])\ny = np.array([2, 4, 6, 8])\nw = 0.0\nlr = 0.01\nfor step in range(200):\n    grad = np.mean(2 * (w * x - y) * x)\n    w = w - lr * grad\nprint(w)',
      why: 'The model learned w = 2 (y is exactly 2x) by stepping downhill on the MSE. This is machine learning: no one typed in the 2.' },
    { t: 'type', q: 'Round 1 style, no computer: f(x) = 3x² + 2x. What is the derivative (slope) at x = 1?', ans: ['8', '8.0'], ph: 'a number',
      hint: 'The derivative is 6x + 2.', near: ['^5$', 'That is f(1). Take the derivative first.'],
      why: 'The derivative is 6x + 2, and at x = 1 that is 8.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is the derivative of x³?', a: ['3x²', 'x²', '3x', 'x³/3'], c: 0 },
    { q: 'In gradient descent, why is there a minus sign in w − lr × slope?', a: ['To move downhill, against the slope', 'To make w negative', 'To make the learning rate smaller', 'It is a typo'], c: 0 },
    { q: 'What does the learning rate control?', a: ['The size of each step', 'The number of features', 'The data size', 'The final loss value'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '3.4', title: 'Measuring Error', tagline: 'MAE, MSE and RMSE, accuracy, the confusion matrix, precision and recall',
  goal: 'Score regression models with MAE, MSE and RMSE, score classifiers with accuracy, read a confusion matrix, and compute precision and recall, including when accuracy misleads.',
  learn: [
    { h: 'Errors for number predictions', html: `<p>For a model that predicts numbers (<b>regression</b>), the error for each example is y − ŷ.</p>
      <ul><li><b>MAE</b>, mean absolute error: the average of |y − ŷ|. Easy to read: "off by about this much".</li>
      <li><b>MSE</b>, mean squared error: the average of (y − ŷ)². Big misses count much more.</li>
      <li><b>RMSE</b>: √MSE, back in the same units as y.</li></ul>
      <p>Just averaging y − ŷ does not work: misses above and below cancel out.</p>`,
      run: 'import numpy as np\n\ny     = np.array([10, 20, 30, 40])\ny_hat = np.array([13, 19, 32, 38])\nerr = y - y_hat\nprint("plain average:", err.mean())          # cancels out!\nprint("MAE:", np.abs(err).mean())\nprint("MSE:", (err ** 2).mean())\nprint("RMSE:", np.sqrt((err ** 2).mean()))' },
    { h: 'Accuracy and the confusion matrix', html: `<p>For a model that picks a class (<b>classification</b>), <b>accuracy</b> is the fraction it gets right. But accuracy can fool you: if 99% of transactions are not fraud, a model that always says "not fraud" is 99% accurate and catches nothing.</p>
      <p>A <b>confusion matrix</b> counts the four kinds of answers for a yes/no model:</p>`,
      scene: { table: [['', 'Model says spam', 'Model says not spam'], ['Really spam', 'True positive (TP)', 'False negative (FN)'], ['Really not spam', 'False positive (FP)', 'True negative (TN)']] } },
    { h: 'Precision and recall', html: `<ul><li><b>Precision</b> = TP ÷ (TP + FP): when the model says spam, how often is it right?</li>
      <li><b>Recall</b> = TP ÷ (TP + FN): of all the real spam, how much did it catch?</li></ul>
      <p>A spam filter wants high precision (do not hide real email). A disease test wants high recall (do not miss sick people).</p>`,
      run: 'import numpy as np\n\ny_true = np.array([1, 1, 1, 0, 0, 0, 0, 1, 0, 0])   # 1 = spam\ny_pred = np.array([1, 1, 0, 0, 1, 0, 0, 1, 0, 0])\ntp = ((y_pred == 1) & (y_true == 1)).sum()\nfp = ((y_pred == 1) & (y_true == 0)).sum()\nfn = ((y_pred == 0) & (y_true == 1)).sum()\nprint("accuracy:", (y_true == y_pred).mean())\nprint("precision:", tp / (tp + fp))\nprint("recall:", tp / (tp + fn))' }
  ],
  vocab: [['regression', 'predicting a number, like a price', 'regresión'],
    ['classification', 'predicting a category, like spam or not spam', 'clasificación'],
    ['MAE', 'mean absolute error: the average size of the misses', 'error absoluto medio'],
    ['RMSE', 'root mean squared error: the square root of the MSE', 'raíz del error cuadrático medio'],
    ['accuracy', 'the fraction of predictions that are right', 'exactitud'],
    ['confusion matrix', 'a table counting true and false positives and negatives', 'matriz de confusión'],
    ['precision', 'of the examples the model called positive, the fraction that really are', 'precisión'],
    ['recall', 'of the real positives, the fraction the model found', 'exhaustividad (recall)']],
  frames: ['The MAE is ___, so the model is off by about ___.', 'Accuracy is misleading here because ___.', 'This model needs high ___ because ___.'],
  recap: 'For numbers, use MAE (average miss), MSE (punishes big misses) or RMSE (√MSE). For classes, accuracy is the fraction right, but it misleads when one class is rare. Precision = TP ÷ (TP + FP) and recall = TP ÷ (TP + FN).',
  challenges: [
    { t: 'type', q: 'A model\'s errors (y − ŷ) are 3, −1, 2 and −2. What is the MAE?', ans: ['2', '2.0'], ph: 'a number',
      near: ['^0(\\.5)?$', 'Take the absolute value of each error first.'], hint: 'Average 3, 1, 2 and 2.',
      why: 'The absolute errors are 3, 1, 2 and 2. Their average is 8 ÷ 4 = 2.' },
    { t: 'type', q: 'A model has an MSE of 16. What is its RMSE?', ans: ['4', '4.0'], ph: 'a number',
      why: 'RMSE = √MSE = √16 = 4.' },
    { t: 'mc', q: 'Two models make the same small errors, except model B has one huge miss. Which measure punishes B the most?', a: ['MSE', 'MAE', 'They punish it the same', 'Neither notices'], c: 0,
      why: 'MSE squares each error, so one big miss becomes enormous. MAE grows only in proportion.' },
    { t: 'code', title: 'Errors cancel out', q: 'This "average error" prints 0 even though every prediction is wrong. Fix it so <code>mae</code> is the mean absolute error.',
      start: 'import numpy as np\n\ny     = np.array([10, 20, 30, 40])\ny_hat = np.array([12, 18, 33, 37])\nmae = (y - y_hat).mean()\nprint(mae)\n',
      test: 'assert abs(mae - 2.5) < 1e-9, f"mae is {mae}. Take the absolute value of each error before averaging: np.abs(...)"',
      hint: 'np.abs(y - y_hat).mean()', sol: 'import numpy as np\n\ny     = np.array([10, 20, 30, 40])\ny_hat = np.array([12, 18, 33, 37])\nmae = np.abs(y - y_hat).mean()\nprint(mae)',
      why: 'The errors are −2, 2, −3 and 3, which cancel to 0. Absolute values make every miss count: the MAE is 2.5.' },
    { t: 'code', title: 'RMSE', q: 'Store the root mean squared error of these predictions in <code>rmse</code>.',
      start: 'import numpy as np\n\ny     = np.array([3, 5, 7, 9])\ny_hat = np.array([4, 5, 5, 9])\nrmse = \nprint(rmse)\n',
      test: 'import numpy as np\nassert abs(rmse - np.sqrt(1.25)) < 1e-9, f"rmse is {rmse}. Square the errors, average them, then take the square root."',
      hint: 'np.sqrt(((y - y_hat) ** 2).mean())', sol: 'import numpy as np\n\ny     = np.array([3, 5, 7, 9])\ny_hat = np.array([4, 5, 5, 9])\nrmse = np.sqrt(((y - y_hat) ** 2).mean())\nprint(rmse)',
      why: 'The squared errors are 1, 0, 4 and 0, so the MSE is 1.25 and the RMSE is about 1.12, in the same units as y.' },
    { t: 'type', q: 'A classifier gets 45 of 50 test emails right. What is its accuracy? Type a decimal or a percent.', ans: ['0.9', '.9', '90%', '9/10', '45/50'], ph: 'like 0.75',
      why: '45 ÷ 50 = 0.9, or 90%.' },
    { t: 'mc', q: 'In a dataset, 99% of credit card charges are not fraud. A model always answers "not fraud". What is its accuracy, and is it useful?',
      a: ['99%, and it is useless because it never catches fraud', '1%, and it is useless', '99%, and it is excellent', '50%, because there are two classes'], c: 0,
      why: 'It is right on every normal charge, so accuracy is 99%. But its recall for fraud is 0. With rare classes, check precision and recall too.' },
    { t: 'code', title: 'Accuracy', q: 'Store the fraction of predictions that match the true labels in <code>acc</code>.',
      start: 'import numpy as np\n\ny_true = np.array([1, 0, 1, 1, 0, 0, 1, 0])\ny_pred = np.array([1, 0, 0, 1, 0, 1, 1, 0])\nacc = \nprint(acc)\n',
      test: 'assert abs(acc - 0.75) < 1e-9, f"acc is {acc}. Use (y_true == y_pred).mean()"',
      hint: '(y_true == y_pred).mean()', sol: 'import numpy as np\n\ny_true = np.array([1, 0, 1, 1, 0, 0, 1, 0])\ny_pred = np.array([1, 0, 0, 1, 0, 1, 1, 0])\nacc = (y_true == y_pred).mean()\nprint(acc)',
      why: 'y_true == y_pred is True where the model is right. 6 of 8 match, so the accuracy is 0.75.' },
    { t: 'sort', q: 'A spam filter checks 4 emails. Sort each result.', bins: ['True positive', 'False positive', 'False negative', 'True negative'],
      items: [['Spam, and the filter flagged it', 0], ['A real email from your teacher, flagged as spam', 1], ['Spam that landed in your inbox', 2], ['A real email that stayed in your inbox', 3]],
      why: '"Positive" means the model said spam. True or false says whether the model was right.' },
    { t: 'code', title: 'Precision and recall', q: 'Count the true positives, false positives and false negatives, then store <code>precision</code> and <code>recall</code>.',
      start: 'import numpy as np\n\ny_true = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])\ny_pred = np.array([1, 1, 1, 0, 1, 0, 0, 0, 0, 0])\ntp = ((y_pred == 1) & (y_true == 1)).sum()\nfp = \nfn = \nprecision = \nrecall = \nprint(precision, recall)\n',
      test: 'assert abs(precision - 0.75) < 1e-9, f"precision is {precision}. It is tp / (tp + fp)"\nassert abs(recall - 0.75) < 1e-9, f"recall is {recall}. It is tp / (tp + fn)"',
      hint: 'fp = ((y_pred == 1) & (y_true == 0)).sum(), fn = ((y_pred == 0) & (y_true == 1)).sum()',
      sol: 'import numpy as np\n\ny_true = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])\ny_pred = np.array([1, 1, 1, 0, 1, 0, 0, 0, 0, 0])\ntp = ((y_pred == 1) & (y_true == 1)).sum()\nfp = ((y_pred == 1) & (y_true == 0)).sum()\nfn = ((y_pred == 0) & (y_true == 1)).sum()\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint(precision, recall)',
      why: 'TP = 3, FP = 1 and FN = 1. The filter is right 3 of the 4 times it says spam (precision 0.75), and it catches 3 of the 4 spam emails (recall 0.75).' },
    { t: 'type', q: 'Round 1 style: a model has TP = 8, FP = 2 and FN = 4. What is its precision?', ans: ['0.8', '.8', '4/5', '8/10', '80%'], ph: 'a decimal',
      near: ['^(0?\\.67|2/3|8/12)', 'That is recall. Precision uses false positives.'],
      why: 'Precision = 8 ÷ (8 + 2) = 0.8. (Recall would be 8 ÷ 12 ≈ 0.67.)' },
    { t: 'multi', q: 'For which models is high <b>recall</b> the most important? Choose all that apply.',
      a: ['A test that screens for a serious disease', 'A system that spots smoke in a building', 'A filter that decides which emails to hide from you', 'A model that recommends a funny video'], c: [0, 1],
      why: 'Missing a sick patient or a fire is very costly, so catch every real case (high recall). Hiding real email is the costly mistake for a spam filter, so it cares about precision.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Why is a plain average of (y − ŷ) a bad error measure?', a: ['Misses above and below cancel out', 'It is too hard to compute', 'It is always negative', 'It ignores small errors'], c: 0 },
    { q: 'Precision answers which question?', a: ['When the model says yes, how often is it right?', 'Of all the real yes cases, how many did it find?', 'How fast is the model?', 'How many features are there?'], c: 0 },
    { q: 'MSE is 25. What is the RMSE?', a: ['5', '25', '625', '12.5'], c: 0 }
  ] } }
});
})(window.AIO);
