// AI Olympiad Classroom Edition · Unit 7: Neural Networks (intermediate level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js. Neurons and activations, the forward pass and loss, backpropagation and the training loop,
// all built from scratch in NumPy so students see every number. Unit 8 then does the same work in PyTorch.
(function(AIO){

const SIG = 'import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n';
const OR4 = 'X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)\ny = np.array([0, 1, 1, 1], dtype=float)   # OR\n';
const XOR = 'X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)\ny = np.array([0, 1, 1, 0], dtype=float)   # XOR\n';
const MOONS = 'from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\n\nX, y = make_moons(n_samples=300, noise=0.25, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n';
const BCE = 'def bce(p, y):\n    p = np.clip(p, 1e-12, 1 - 1e-12)\n    return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))\n';
const LOOP = (upd) => SIG + BCE + '\n' + OR4 + 'w = np.zeros(2)\nb = 0.0\nlr = 1.0\nstart = bce(sigmoid(X @ w + b), y)\n\nfor step in range(500):\n    p = sigmoid(X @ w + b)\n    dz = p - y\n    dw = X.T @ dz / len(y)\n    db = dz.mean()\n' + upd + '\nloss = bce(sigmoid(X @ w + b), y)\nprint("loss went from", round(start, 3), "to", round(loss, 3))\nprint("predictions", (sigmoid(X @ w + b) > 0.5).astype(int))\n';
const XORNET = (dh) => SIG + '\n' + XOR + 'rng = np.random.default_rng(7)\nW1 = rng.normal(0, 1, (2, 4))\nb1 = np.zeros(4)\nW2 = rng.normal(0, 1, 4)\nb2 = 0.0\nlr = 0.5\n\nfor epoch in range(2000):\n    h = np.tanh(X @ W1 + b1)          # hidden layer, shape (4, 4)\n    p = sigmoid(h @ W2 + b2)          # output, shape (4,)\n    dz2 = (p - y) / len(y)\n    dW2 = h.T @ dz2\n    db2 = dz2.sum()\n' + dh + '    dW1 = X.T @ dh\n    db1 = dh.sum(axis=0)\n    W1 -= lr * dW1; b1 -= lr * db1\n    W2 -= lr * dW2; b2 -= lr * db2\n\npred = (p > 0.5).astype(int)\nprint(p.round(2), pred)\n';

AIO.lesson({
  id: '7.1', title: 'Neurons and Activations', tagline: 'A weighted sum, a bias and a squashing function: the building block of every neural network',
  goal: 'Compute a neuron\'s output by hand, use the step, sigmoid, tanh and ReLU activations, build logic gates from single neurons, and explain why XOR needs a hidden layer.',
  learn: [
    { h: 'One artificial neuron', html: `<p>A neuron takes inputs x₁, x₂, …, multiplies each by a <b>weight</b>, adds them up and adds a <b>bias</b>: z = w · x + b. Then it passes z through an <b>activation function</b> f to get its output a = f(z).</p>
      <p>The weights say how much each input matters, and the bias shifts the point where the neuron "turns on". Training a network means finding good weights and biases.</p>`,
      run: 'import numpy as np\n\nx = np.array([2, 3])        # inputs\nw = np.array([0.5, -1])     # weights\nb = 1                       # bias\n\nz = np.dot(w, x) + b        # 0.5*2 + (-1)*3 + 1\nprint("z =", z)\nprint("step output:", int(z > 0))\nprint("sigmoid output:", round(1 / (1 + np.exp(-z)), 3))' },
    { h: 'Activation functions', html: `<p>The activation decides what the neuron sends on:</p>
      <ul><li><b>step</b>: 1 if z &gt; 0, else 0. The original perceptron. Its slope is 0 almost everywhere, so it cannot be trained with gradients.</li>
      <li><b>sigmoid</b>: 1 / (1 + e⁻ᶻ), squashes any number into (0, 1). sigmoid(0) = 0.5. Good for a probability output.</li>
      <li><b>tanh</b>: squashes into (−1, 1), centered at 0.</li>
      <li><b>ReLU</b>: max(0, z). Simple and fast, the default for hidden layers today.</li></ul>`,
      run: 'import numpy as np\n\nz = np.array([-2.0, -1.0, 0.0, 1.0, 2.0])\nprint("z       ", z)\nprint("step    ", (z > 0).astype(int))\nprint("sigmoid ", (1 / (1 + np.exp(-z))).round(3))\nprint("tanh    ", np.tanh(z).round(3))\nprint("relu    ", np.maximum(0, z))' },
    { h: 'Logic gates, and the XOR problem', html: `<p>With weights [1, 1] and a step activation, a single neuron becomes an <b>AND</b> gate when b = −1.5 and an <b>OR</b> gate when b = −0.5. Each neuron draws one straight line and says which side a point is on.</p>
      <p><b>XOR</b> (1 when exactly one input is 1) cannot be split by one straight line, so no single neuron can do it: it is not <b>linearly separable</b>. Stack a <b>hidden layer</b> of neurons in front and the network can draw several lines and combine them. That is why depth matters.</p>`,
      run: 'import numpy as np\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nw = np.array([1, 1])\nfor name, b in [("AND", -1.5), ("OR", -0.5)]:\n    out = (X @ w + b > 0).astype(int)\n    print(name, out)\nprint("XOR wants", [0, 1, 1, 0], "and no single line gives it")' }
  ],
  vocab: [['neuron', 'computes a weighted sum of its inputs plus a bias, then applies an activation', 'neurona'],
    ['weight', 'a number that scales one input; learned in training', 'peso'],
    ['bias', 'a number added to the weighted sum; shifts where the neuron turns on', 'sesgo'],
    ['activation function', 'the function applied to z, such as sigmoid or ReLU', 'función de activación'],
    ['sigmoid', '1 / (1 + e⁻ᶻ); outputs a number between 0 and 1', 'sigmoide'],
    ['ReLU', 'max(0, z); the usual hidden-layer activation', 'ReLU (unidad lineal rectificada)'],
    ['linearly separable', 'two classes that one straight line (or flat plane) can split', 'linealmente separable']],
  frames: ['This neuron computes z = ___, so its output is ___.', '___ is a good activation for ___ because ___.', 'XOR needs a hidden layer because ___.'],
  recap: 'A neuron computes z = w · x + b and outputs f(z). Sigmoid squashes into (0, 1), tanh into (−1, 1), and ReLU keeps positives and zeroes negatives. One neuron draws one straight line, so it can do AND and OR but not XOR. Without activations, stacked layers collapse into one linear function, so the nonlinearity is what gives a network its power.',
  challenges: [
    { t: 'type', q: 'A neuron has inputs x = [1, 2], weights w = [3, −1] and bias b = 0.5. What is z = w · x + b?', ans: ['1.5', '3/2'], ph: 'a number', why: '3 × 1 + (−1) × 2 + 0.5 = 3 − 2 + 0.5 = 1.5.' },
    { t: 'mc', q: 'What is ReLU(−3)?', a: ['0', '−3', '3', '1'], c: 0, why: 'ReLU(z) = max(0, z), so any negative input becomes 0.' },
    { t: 'code', title: 'Write sigmoid', q: 'Finish <code>sigmoid(z)</code> so it returns 1 / (1 + e⁻ᶻ). It should also work on a whole NumPy array.',
      start: 'import numpy as np\n\ndef sigmoid(z):\n    return 0   # replace 0 with the formula\n\nprint(sigmoid(0), sigmoid(np.array([-2.0, 0.0, 2.0])))\n',
      test: 'import numpy as np\nassert abs(sigmoid(0) - 0.5) < 1e-9, f"sigmoid(0) is {sigmoid(0)}. It should be 0.5"\nassert abs(sigmoid(2) - 0.8807970779778823) < 1e-9, "Check the sign: use np.exp(-z)"\nr = sigmoid(np.array([-1.0, 0.0, 1.0]))\nassert np.shape(r) == (3,), "Use np.exp so it works on arrays"\nassert abs(r[0] + r[2] - 1) < 1e-9',
      hint: 'return 1 / (1 + np.exp(-z))', sol: 'import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\nprint(sigmoid(0), sigmoid(np.array([-2.0, 0.0, 2.0])))',
      why: 'np.exp works element by element, so the same function handles one number or a million. Notice sigmoid(−z) = 1 − sigmoid(z).' },
    { t: 'mc', q: 'A network stacks three layers but uses no activation functions. What can it represent?', a: ['Only a linear function, the same as one layer', 'Any curve at all', 'Only XOR', 'Nothing: it crashes'], c: 0,
      why: 'A linear function of a linear function is still linear. The nonlinear activations are what let depth add power.' },
    { t: 'code', title: 'ReLU has a bug', q: 'This ReLU should keep positive numbers and turn negatives into 0, but it does the opposite. Fix it.',
      start: 'import numpy as np\n\ndef relu(z):\n    return np.minimum(0, z)\n\nprint(relu(np.array([-2.0, 0.0, 3.0])))\n',
      test: 'import numpy as np\nr = relu(np.array([-2.0, 0.0, 3.0]))\nassert list(r) == [0, 0, 3], f"relu([-2, 0, 3]) gave {r.tolist()}. It should give [0, 0, 3]"\nassert relu(np.array([5.5]))[0] == 5.5',
      hint: 'Swap np.minimum for np.maximum.', sol: 'import numpy as np\n\ndef relu(z):\n    return np.maximum(0, z)\n\nprint(relu(np.array([-2.0, 0.0, 3.0])))',
      why: 'np.maximum(0, z) compares element by element and keeps the larger value. Do not confuse it with np.max, which finds the single largest value.' },
    { t: 'mc', q: 'Which activation always outputs a number between 0 and 1, so it can be read as a probability?', a: ['sigmoid', 'ReLU', 'tanh', 'no activation (identity)'], c: 0,
      why: 'Sigmoid maps every real number into (0, 1). tanh goes from −1 to 1, and ReLU has no upper limit.' },
    { t: 'code', title: 'Build an AND gate', q: 'The neuron below has weights [1, 1] and a step activation. Choose the bias <code>b</code> so it outputs 1 only when <b>both</b> inputs are 1.',
      start: 'import numpy as np\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nw = np.array([1, 1])\nb = 0   # choose a better bias\n\nout = (X @ w + b > 0).astype(int)\nprint(out)\n',
      test: 'assert list(out) == [0, 0, 0, 1], f"out is {out.tolist()}. AND should give [0, 0, 0, 1]. Try a bias between -2 and -1."',
      hint: 'With b = −1.5, the sum is above 0 only when both inputs are 1.', sol: 'import numpy as np\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nw = np.array([1, 1])\nb = -1.5\n\nout = (X @ w + b > 0).astype(int)\nprint(out)',
      why: 'The input sums are 0, 1, 1 and 2. Any bias between −2 and −1 puts only the sum 2 above zero. A bias of −0.5 would give OR.' },
    { t: 'sort', q: 'Can a single neuron do each gate, or does it need a hidden layer?', bins: ['One neuron can do it', 'Needs a hidden layer'],
      items: [['AND', 0], ['OR', 0], ['XOR (exactly one input is 1)', 1], ['NAND (not both)', 0], ['XNOR (both inputs the same)', 1]],
      why: 'AND, OR and NAND are linearly separable. XOR and XNOR put matching corners on opposite sides, so no single line splits them.' },
    { t: 'order', q: 'Put the steps a neuron follows in order.',
      items: ['Multiply each input by its weight', 'Add up the products', 'Add the bias to get z', 'Apply the activation function to z'],
      why: 'Weighted sum, plus bias, then the activation: a = f(w · x + b).' },
    { t: 'multi', q: 'Which are true about ReLU? Choose all that apply.', a: ['It returns max(0, z)', 'It outputs 0 for any negative input', 'Its output is always between 0 and 1', 'It is the same as the step function'], c: [0, 1],
      why: 'ReLU passes positive values through unchanged, so it has no upper limit. The step function outputs only 0 or 1.' },
    { t: 'code', title: 'One neuron, many inputs', q: 'Each row of <code>X</code> is one example. Compute the sigmoid neuron\'s output for <b>all four rows at once</b> and store it in <code>a</code>. Use <code>X @ w + b</code>.',
      start: SIG + '\nX = np.array([[1.0, 2.0], [0.0, 0.0], [-1.0, 3.0], [2.0, -1.0]])\nw = np.array([0.5, -0.25])\nb = 0.1\n\na = 0   # one output per row\nprint(np.round(a, 3))\n',
      test: 'import numpy as np\nassert np.shape(a) == (4,), f"a should have one value per row, shape (4,), not {np.shape(a)}"\nassert np.allclose(a, 1 / (1 + np.exp(-(X @ w + b)))), "Use a = sigmoid(X @ w + b)"',
      hint: 'a = sigmoid(X @ w + b)', sol: SIG + '\nX = np.array([[1.0, 2.0], [0.0, 0.0], [-1.0, 3.0], [2.0, -1.0]])\nw = np.array([0.5, -0.25])\nb = 0.1\n\na = sigmoid(X @ w + b)\nprint(np.round(a, 3))',
      why: 'X @ w does every dot product in one step, one per row. A sigmoid neuron like this is exactly logistic regression.' },
    { t: 'type', q: 'Round 1 style: a ReLU neuron has weights [2, −3], bias 1 and input [4, 2]. What is its output?', ans: ['3'], ph: 'a number', why: 'z = 2 × 4 + (−3) × 2 + 1 = 8 − 6 + 1 = 3, and ReLU(3) = 3.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does a neuron compute before its activation?', a: ['w · x + b', 'x − w', 'The mean of the inputs', 'The largest input'], c: 0 },
    { q: 'What is sigmoid(0)?', a: ['0.5', '0', '1', '−1'], c: 0 },
    { q: 'Why can one neuron not compute XOR?', a: ['XOR is not linearly separable', 'XOR needs ReLU', 'XOR has too many inputs', 'Neurons cannot output 0'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '7.2', title: 'Forward Pass and Loss', tagline: 'Layers as matrix multiplies, counting parameters, softmax and cross-entropy',
  goal: 'Run a forward pass through a two-layer network with matrix shapes that line up, count a network\'s parameters, turn scores into probabilities with softmax, and measure mistakes with cross-entropy and MSE.',
  learn: [
    { h: 'A layer is a matrix multiply', html: `<p>A layer of many neurons is one matrix multiply: <b>H = f(X @ W + b)</b>.</p>
      <ul><li>X has shape (n, inputs): one row per example.</li><li>W has shape (inputs, neurons): one column per neuron.</li><li>b has one bias per neuron, and the result H has shape (n, neurons).</li></ul>
      <p>The inner sizes must match: (n, 4) @ (4, 8) gives (n, 8). Running the data through every layer to the output is the <b>forward pass</b>.</p>`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(5, 4))       # 5 examples, 4 features\nW1 = rng.normal(size=(4, 8)); b1 = np.zeros(8)\nW2 = rng.normal(size=(8, 3)); b2 = np.zeros(3)\n\nH = np.maximum(0, X @ W1 + b1)    # hidden layer, ReLU\nscores = H @ W2 + b2              # one score per class\nprint("H", H.shape, " scores", scores.shape)' },
    { h: 'Counting parameters', html: `<p>A layer from <i>m</i> inputs to <i>k</i> neurons has m × k weights and k biases: <b>m·k + k</b> parameters. Add the layers up for the whole network.</p>
      <p>A 4 → 8 → 3 network has (4·8 + 8) + (8·3 + 3) = 40 + 27 = 67. Round 1 likes this question, so practice the formula.</p>`,
      run: 'sizes = [4, 8, 3]\ntotal = 0\nfor m, k in zip(sizes[:-1], sizes[1:]):\n    print(f"{m} -> {k}: {m * k} weights + {k} biases")\n    total += m * k + k\nprint("total", total)' },
    { h: 'Softmax and cross-entropy', html: `<p>For classification the last layer gives one score (a <b>logit</b>) per class. <b>Softmax</b> turns them into probabilities: eᶻⁱ / Σ eᶻʲ. They are all positive and add up to 1.</p>
      <p><b>Cross-entropy loss</b> is −log(probability given to the true class): near 0 when the model is confident and right, large when it is confident and wrong. For regression, use <b>mean squared error</b> instead.</p>`,
      run: 'import numpy as np\n\nz = np.array([2.0, 1.0, 0.1])\np = np.exp(z) / np.exp(z).sum()\nprint("probabilities", p.round(3), "sum", p.sum().round(3))\nfor true in [0, 2]:\n    print("true class", true, "loss", round(-np.log(p[true]), 3))' }
  ],
  vocab: [['layer', 'a group of neurons that all read the same inputs', 'capa'],
    ['hidden layer', 'a layer between the input and the output', 'capa oculta'],
    ['forward pass', 'running inputs through every layer to get the output', 'propagación hacia adelante'],
    ['parameters', 'all the weights and biases a network learns', 'parámetros'],
    ['logits', 'the raw scores from the last layer, before softmax', 'logits'],
    ['softmax', 'turns scores into probabilities that add up to 1', 'softmax'],
    ['cross-entropy', '−log of the probability given to the true class', 'entropía cruzada']],
  frames: ['X has shape ___ and W has shape ___, so X @ W has shape ___.', 'This layer has ___ parameters because ___.', 'The loss is high because the model gave the true class ___.'],
  recap: 'A layer computes f(X @ W + b), and the shapes must line up: (n, m) @ (m, k) gives (n, k). A layer from m inputs to k neurons has m·k + k parameters. Softmax turns logits into probabilities, and cross-entropy is −log of the true class\'s probability. Use MSE for regression.',
  challenges: [
    { t: 'type', q: 'A layer connects 10 inputs to 5 neurons, each with a bias. How many parameters does it have?', ans: ['55'], ph: 'a whole number', why: '10 × 5 = 50 weights plus 5 biases = 55.' },
    { t: 'mc', q: 'X has shape (32, 4) and W has shape (4, 8). What is the shape of X @ W?', a: ['(32, 8)', '(4, 4)', '(32, 4)', '(8, 32)'], c: 0, why: 'The inner 4s match and disappear: (32, 4) @ (4, 8) gives (32, 8), one row per example and one column per neuron.' },
    { t: 'code', title: 'Write softmax', q: 'Finish <code>softmax(z)</code>. Subtract the largest score first, so huge scores do not overflow: e = np.exp(z − z.max()), then divide by e.sum().',
      start: 'import numpy as np\n\ndef softmax(z):\n    z = np.array(z, dtype=float)\n    return z   # replace with softmax\n\nprint(softmax([2.0, 1.0, 0.1]).round(3))\n',
      test: 'import numpy as np\np = softmax([2.0, 1.0, 0.1])\nassert abs(p.sum() - 1) < 1e-9, f"The probabilities add up to {p.sum()}, not 1"\nassert np.allclose(softmax([0, 0]), [0.5, 0.5])\nbig = softmax([1000.0, 1001.0])\nassert not np.isnan(big).any(), "softmax([1000, 1001]) gave nan. Subtract z.max() before np.exp"\nassert np.allclose(big, softmax([0.0, 1.0]))',
      hint: 'e = np.exp(z - z.max())\n    return e / e.sum()', sol: 'import numpy as np\n\ndef softmax(z):\n    z = np.array(z, dtype=float)\n    e = np.exp(z - z.max())\n    return e / e.sum()\n\nprint(softmax([2.0, 1.0, 0.1]).round(3))',
      why: 'Adding the same number to every score does not change softmax, so subtracting the max is free and keeps np.exp from overflowing to infinity.' },
    { t: 'code', title: 'The forward pass crashes', q: 'This forward pass stops with a shape error. X has shape (5, 4) and W1 has shape (4, 8). Fix the line that computes <code>H</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(5, 4))\nW1 = rng.normal(size=(4, 8)); b1 = np.zeros(8)\nW2 = rng.normal(size=(8, 3)); b2 = np.zeros(3)\n\nH = np.maximum(0, W1 @ X + b1)\nscores = H @ W2 + b2\nprint(scores.shape)\n',
      test: 'import numpy as np\nassert H.shape == (5, 8), f"H has shape {H.shape}"\nassert np.allclose(H, np.maximum(0, X @ W1 + b1))\nassert scores.shape == (5, 3)',
      hint: 'Examples go first: X @ W1, not W1 @ X.', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(5, 4))\nW1 = rng.normal(size=(4, 8)); b1 = np.zeros(8)\nW2 = rng.normal(size=(8, 3)); b2 = np.zeros(3)\n\nH = np.maximum(0, X @ W1 + b1)\nscores = H @ W2 + b2\nprint(scores.shape)',
      why: '(4, 8) @ (5, 4) has inner sizes 8 and 5, which do not match. (5, 4) @ (4, 8) does. When a shape error appears, write the shapes next to each other.' },
    { t: 'code', title: 'Cross-entropy for a batch', q: 'Each row of <code>p</code> holds one example\'s class probabilities and <code>y</code> holds the true classes. Store the <b>mean</b> cross-entropy, the average of −log(p of the true class), in <code>loss</code>.',
      start: 'import numpy as np\n\np = np.array([[0.7, 0.2, 0.1],\n              [0.1, 0.8, 0.1],\n              [0.3, 0.3, 0.4]])\ny = np.array([0, 1, 0])\n\nrows = np.arange(len(y))\nloss = 0   # use p[rows, y]\nprint(round(loss, 4))\n',
      test: 'import numpy as np\nexpect = -np.mean(np.log([0.7, 0.8, 0.3]))\nassert abs(loss - expect) < 1e-9, f"loss is {loss}. Take -np.log(p[rows, y]) and average it"',
      hint: 'loss = -np.log(p[rows, y]).mean()', sol: 'import numpy as np\n\np = np.array([[0.7, 0.2, 0.1],\n              [0.1, 0.8, 0.1],\n              [0.3, 0.3, 0.4]])\ny = np.array([0, 1, 0])\n\nrows = np.arange(len(y))\nloss = -np.log(p[rows, y]).mean()\nprint(round(loss, 4))',
      why: 'p[rows, y] picks the true-class probability in each row: 0.7, 0.8 and 0.3. The third example is wrong, so it adds the most loss.' },
    { t: 'type', q: 'A model gives the true class a probability of 0.25. What is the cross-entropy loss, using the natural log? Round to two decimals.', ans: ['1.39', 're:^1\\.3[89]\\d*$'], ph: 'a decimal', why: '−ln(0.25) = ln 4 ≈ 1.386, so 1.39.' },
    { t: 'mc', q: 'Why does a classifier apply softmax to its last layer?', a: ['To turn the scores into probabilities that add up to 1', 'To make the network train faster', 'To remove negative inputs', 'To pick the learning rate'], c: 0,
      why: 'Cross-entropy needs probabilities, and softmax makes every score positive and normalizes them to sum to 1.' },
    { t: 'code', title: 'Count the parameters', q: 'Finish <code>n_params(sizes)</code>. It gets the layer sizes, such as [4, 8, 3], and returns the total number of weights and biases.',
      start: 'def n_params(sizes):\n    total = 0\n    for m, k in zip(sizes[:-1], sizes[1:]):\n        total += 0   # add this layer\'s weights and biases\n    return total\n\nprint(n_params([4, 8, 3]), n_params([784, 128, 10]))\n',
      test: 'assert n_params([4, 8, 3]) == 67, f"n_params([4, 8, 3]) is {n_params([4, 8, 3])}, not 67"\nassert n_params([784, 128, 10]) == 101770\nassert n_params([2, 1]) == 3',
      hint: 'total += m * k + k', sol: 'def n_params(sizes):\n    total = 0\n    for m, k in zip(sizes[:-1], sizes[1:]):\n        total += m * k + k\n    return total\n\nprint(n_params([4, 8, 3]), n_params([784, 128, 10]))',
      why: 'A 784 → 128 → 10 digit classifier already has 101,770 parameters. Nearly all of them are in the first layer, where the inputs are many.' },
    { t: 'order', q: 'Put the steps of a forward pass through a two-layer classifier in order.',
      items: ['Compute X @ W1 + b1', 'Apply ReLU to get the hidden layer H', 'Compute H @ W2 + b2 to get the logits', 'Apply softmax to get class probabilities', 'Compute the cross-entropy loss against the true labels'],
      why: 'Input, hidden layer, logits, probabilities, loss. Backpropagation then walks these steps in reverse.' },
    { t: 'sort', q: 'Which loss fits each task?', bins: ['Mean squared error', 'Cross-entropy'],
      items: [['Predict a house price', 0], ['Read a handwritten digit (0 to 9)', 1], ['Predict tomorrow\'s temperature', 0], ['Spam or not spam', 1], ['Name the animal in a photo', 1]],
      why: 'Numbers on a scale are regression (MSE). Picking a class is classification (cross-entropy on softmax or sigmoid outputs).' },
    { t: 'multi', q: 'Which of these make the cross-entropy loss for one example larger? Choose all that apply.', a: ['The true class gets a lower probability', 'The model is confident and wrong', 'The model gives the true class probability 1', 'Every logit goes up by the same amount'], c: [0, 1],
      why: 'Loss is −log(p true): it grows as p true shrinks. Probability 1 gives loss 0, and shifting every logit by the same amount leaves softmax unchanged.' },
    { t: 'type', q: 'Round 1 style: a network has 3 inputs, one hidden layer of 4 neurons and 2 outputs, with biases everywhere. How many parameters does it have?', ans: ['26'], ph: 'a whole number', why: '(3 × 4 + 4) + (4 × 2 + 2) = 16 + 10 = 26.' }
  ],
  teacher: { classwork: { D: [
    { q: 'How many parameters does a layer from 6 inputs to 2 neurons have?', a: ['14', '12', '8', '6'], c: 0 },
    { q: 'What do softmax outputs add up to?', a: ['1', '0', 'The number of classes', 'It depends on the input'], c: 0 },
    { q: 'When is cross-entropy loss close to 0?', a: ['When the true class gets probability near 1', 'When all classes are equally likely', 'When the logits are negative', 'Never'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '7.3', title: 'Backpropagation', tagline: 'The chain rule, run backward: how a network finds the slope of the loss for every weight',
  goal: 'Use the chain rule to find gradients by hand, compute the derivatives of sigmoid and ReLU, find the gradients of a single neuron, check gradients numerically, and describe how backpropagation moves through the layers.',
  learn: [
    { h: 'The chain rule', html: `<p>Training needs the <b>gradient</b>: how much the loss changes when each weight changes a little. The loss depends on a weight through a chain: w → z → a → loss.</p>
      <p>The <b>chain rule</b> multiplies the local slopes along the chain: <b>dL/dw = dL/da · da/dz · dz/dw</b>. Since z = w·x + b, dz/dw = x and dz/db = 1.</p>`,
      run: '# one linear neuron with squared error: a = w*x + b, L = (a - y)**2\nw, b, x, y = 2.0, 1.0, 3.0, 4.0\na = w * x + b               # 7\nL = (a - y) ** 2            # 9\ndL_da = 2 * (a - y)         # 6\nda_dw = x                   # 3\nprint("a =", a, " L =", L)\nprint("dL/dw =", dL_da * da_dw, " dL/db =", dL_da * 1)' },
    { h: 'Local derivatives, and checking them', html: `<p>Each activation has a simple slope: <b>sigmoid′(z) = s(1 − s)</b> where s = sigmoid(z), <b>ReLU′(z)</b> is 1 for z &gt; 0 and 0 otherwise, and <b>tanh′(z) = 1 − tanh(z)²</b>.</p>
      <p>A handy result: for a sigmoid output with binary cross-entropy loss, the slopes cancel nicely and <b>dL/dz = a − y</b>.</p>
      <p>To check any gradient, nudge the input: <b>(f(x + h) − f(x − h)) / 2h</b> for a tiny h. If it matches your formula, the formula is right. This is called a <b>gradient check</b>.</p>`,
      run: 'import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\nz, h = 0.5, 1e-5\nformula = sigmoid(z) * (1 - sigmoid(z))\nnumeric = (sigmoid(z + h) - sigmoid(z - h)) / (2 * h)\nprint("formula", round(formula, 6), " numeric", round(numeric, 6))' },
    { h: 'Backward through the layers', html: `<p><b>Backpropagation</b> runs the forward pass, saves every layer\'s values, then walks backward from the loss. Each layer turns the gradient it receives into gradients for its own weights and passes a gradient to the layer before:</p>
      <ul><li>dW2 = Hᵀ @ dZ2 and db2 = sum of dZ2 over the examples</li><li>dH = dZ2 @ W2ᵀ, then multiply by the activation\'s slope to get dZ1</li></ul>
      <p>Every gradient has the same shape as the thing it belongs to, so each weight gets one number that says which way to move.</p>`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(6, 3)); y = rng.integers(0, 2, 6)\nW1 = rng.normal(size=(3, 4)); W2 = rng.normal(size=4)\n\nH = np.tanh(X @ W1)                      # forward\np = 1 / (1 + np.exp(-(H @ W2)))\ndz2 = (p - y) / len(y)                   # backward: a - y\ndW2 = H.T @ dz2\ndZ1 = np.outer(dz2, W2) * (1 - H ** 2)   # tanh slope\ndW1 = X.T @ dZ1\nprint("W1", W1.shape, "dW1", dW1.shape, "| W2", W2.shape, "dW2", dW2.shape)' }
  ],
  vocab: [['gradient', 'the slopes of the loss with respect to every parameter', 'gradiente'],
    ['derivative', 'the slope of a function at a point', 'derivada'],
    ['chain rule', 'the slope through a chain of functions is the product of the local slopes', 'regla de la cadena'],
    ['backpropagation', 'computing all the gradients by applying the chain rule backward from the loss', 'retropropagación'],
    ['gradient check', 'comparing a formula with (f(x + h) − f(x − h)) / 2h', 'verificación del gradiente'],
    ['vanishing gradient', 'gradients that shrink layer after layer until early layers barely learn', 'gradiente que se desvanece']],
  frames: ['By the chain rule, dL/dw = ___ × ___.', 'The gradient for ___ is 0 because ___.', 'My gradient check gave ___, which matches ___.'],
  recap: 'The chain rule multiplies local slopes: dL/dw = dL/da · da/dz · dz/dw, with dz/dw = x. sigmoid′ = s(1 − s), ReLU′ is 1 or 0, and with sigmoid plus cross-entropy dL/dz = a − y. Backpropagation saves the forward values, then walks backward layer by layer. Check any gradient with (f(x + h) − f(x − h)) / 2h.',
  challenges: [
    { t: 'type', q: 'What is the slope of sigmoid at z = 0? Use sigmoid′(z) = s(1 − s). Give a decimal.', ans: ['0.25', '.25', '1/4'], ph: 'a decimal', why: 's = 0.5, so 0.5 × (1 − 0.5) = 0.25. That is the steepest sigmoid ever gets.' },
    { t: 'mc', q: 'What is the derivative of ReLU at z = −2?', a: ['0', '1', '−2', '−1'], c: 0, why: 'For negative z, ReLU is flat at 0, so its slope is 0. A neuron stuck there gets no gradient.' },
    { t: 'code', title: 'Slope of sigmoid', q: 'Finish <code>sigmoid_grad(z)</code> so it returns s × (1 − s), where s = sigmoid(z).',
      start: SIG + '\ndef sigmoid_grad(z):\n    s = sigmoid(z)\n    return 0   # replace 0\n\nprint(sigmoid_grad(0), sigmoid_grad(2))\n',
      test: 'import numpy as np\nassert abs(sigmoid_grad(0) - 0.25) < 1e-9, f"sigmoid_grad(0) is {sigmoid_grad(0)}, not 0.25"\nh = 1e-5\nfor z in [-3.0, 0.7, 2.0]:\n    num = (sigmoid(z + h) - sigmoid(z - h)) / (2 * h)\n    assert abs(sigmoid_grad(z) - num) < 1e-6, f"At z = {z} the slope should be about {num:.4f}"',
      hint: 'return s * (1 - s)', sol: SIG + '\ndef sigmoid_grad(z):\n    s = sigmoid(z)\n    return s * (1 - s)\n\nprint(sigmoid_grad(0), sigmoid_grad(2))',
      why: 'The slope is at most 0.25 and gets tiny for big |z|. Multiply many of those together in a deep network and the gradient vanishes, one reason ReLU took over.' },
    { t: 'code', title: 'Numerical gradient', q: 'Finish <code>num_grad(f, x)</code> so it returns (f(x + h) − f(x − h)) / (2h). You can use it to check any gradient formula.',
      start: 'import numpy as np\n\ndef num_grad(f, x, h=1e-5):\n    return 0   # replace 0\n\nprint(num_grad(lambda t: t ** 2, 3.0))\n',
      test: 'import numpy as np\nassert abs(num_grad(lambda t: t ** 2, 3.0) - 6) < 1e-6, f"The slope of t**2 at 3 should be 6, not {num_grad(lambda t: t ** 2, 3.0)}"\nassert abs(num_grad(np.sin, 0.0) - 1) < 1e-6\nassert abs(num_grad(lambda t: 5 * t + 2, -4.0) - 5) < 1e-6',
      hint: 'return (f(x + h) - f(x - h)) / (2 * h)', sol: 'import numpy as np\n\ndef num_grad(f, x, h=1e-5):\n    return (f(x + h) - f(x - h)) / (2 * h)\n\nprint(num_grad(lambda t: t ** 2, 3.0))',
      why: 'Looking at both sides of x (a centered difference) is far more accurate than (f(x + h) − f(x)) / h. It is slow for millions of weights, so it is used to check, not to train.' },
    { t: 'type', q: 'y = 3u and u = x². By the chain rule, what is dy/dx at x = 2?', ans: ['12'], ph: 'a number', why: 'dy/du = 3 and du/dx = 2x = 4, so dy/dx = 3 × 4 = 12.' },
    { t: 'code', title: 'A gradient with a bug', q: 'For a = w·x + b and L = (a − y)², the gradient is dL/dw = 2(a − y) · x. The code forgot one factor of the chain rule. Fix <code>dw</code>.',
      start: 'w, b, x, y = 2.0, 1.0, 3.0, 4.0\n\ndef loss(w):\n    return (w * x + b - y) ** 2\n\na = w * x + b\ndw = 2 * (a - y)\nprint("dw =", dw)\n',
      test: 'h = 1e-5\nnum = (loss(w + h) - loss(w - h)) / (2 * h)\nassert abs(dw - num) < 1e-4, f"dw is {dw} but a gradient check gives {num:.3f}. Multiply by dz/dw = x"',
      hint: 'dw = 2 * (a - y) * x', sol: 'w, b, x, y = 2.0, 1.0, 3.0, 4.0\n\ndef loss(w):\n    return (w * x + b - y) ** 2\n\na = w * x + b\ndw = 2 * (a - y) * x\nprint("dw =", dw)',
      why: 'The last link of the chain is dz/dw = x. The gradient check catches the missing factor right away: 18, not 6.' },
    { t: 'code', title: 'Gradient of a logistic neuron', q: 'For a sigmoid neuron with cross-entropy loss, dz = p − y. Store the weight gradient, the average over examples of x times dz, in <code>dw</code>. Use <code>X.T @ dz / n</code>.',
      start: SIG + BCE + '\nX = np.array([[1.0, 2.0], [2.0, 0.5], [-1.0, 1.0], [0.5, -2.0]])\ny = np.array([1.0, 1.0, 0.0, 0.0])\nw = np.array([0.1, -0.2]); b = 0.0\nn = len(y)\n\np = sigmoid(X @ w + b)\ndz = p - y\ndw = 0   # replace 0\ndb = dz.mean()\nprint(dw, db)\n',
      test: 'import numpy as np\nassert np.shape(dw) == (2,), f"dw should have one value per weight, shape (2,), not {np.shape(dw)}"\nh = 1e-6\nfor j in range(2):\n    e = np.zeros(2); e[j] = h\n    num = (bce(sigmoid(X @ (w + e) + b), y) - bce(sigmoid(X @ (w - e) + b), y)) / (2 * h)\n    assert abs(dw[j] - num) < 1e-6, f"dw[{j}] should be about {num:.4f}. Use X.T @ dz / n"',
      hint: 'dw = X.T @ dz / n', sol: SIG + BCE + '\nX = np.array([[1.0, 2.0], [2.0, 0.5], [-1.0, 1.0], [0.5, -2.0]])\ny = np.array([1.0, 1.0, 0.0, 0.0])\nw = np.array([0.1, -0.2]); b = 0.0\nn = len(y)\n\np = sigmoid(X @ w + b)\ndz = p - y\ndw = X.T @ dz / n\ndb = dz.mean()\nprint(dw, db)',
      why: 'X.T @ dz adds up x times dz over all examples in one step. The test checked your answer against a numerical gradient of the real loss.' },
    { t: 'order', q: 'Put the steps of one round of backpropagation in order.',
      items: ['Run the forward pass and save each layer\'s values', 'Compute the gradient of the loss at the output', 'Move backward one layer at a time with the chain rule', 'Use the gradients to update every weight'],
      why: 'Forward, then the output gradient, then backward through the layers, then the update.' },
    { t: 'mc', q: 'Why does dW2 always have the same shape as W2?', a: ['Each weight needs its own gradient number to be updated', 'NumPy copies the shape by accident', 'It only works for square matrices', 'It does not; it is always a single number'], c: 0,
      why: 'The update is W2 −= lr × dW2, element by element, so the shapes must match.' },
    { t: 'sort', q: 'Is the gradient 0 or not 0?', bins: ['Gradient is 0', 'Gradient is not 0'],
      items: [['ReLU at z = −3', 0], ['ReLU at z = 2', 1], ['sigmoid at z = 0', 1], ['The step function at z = 1', 0], ['dz/dw for z = w·x + b when x = 0', 0]],
      why: 'Flat parts give 0. That is why the step function cannot be trained with gradients, and why an input of 0 teaches its weight nothing.' },
    { t: 'multi', q: 'Which are true about backpropagation? Choose all that apply.', a: ['It applies the chain rule from the loss back toward the inputs', 'It reuses values saved during the forward pass', 'It only works with the step activation', 'Very small gradients in early layers can make them learn slowly'], c: [0, 1, 3],
      why: 'The step function has zero slope, so it is the one activation backprop cannot use. Vanishing gradients are a real problem in deep networks.' },
    { t: 'type', q: 'Round 1 style: a sigmoid output neuron with cross-entropy loss outputs a = 0.8 for an example whose label is y = 1. What is dL/dz?', ans: ['-0.2', '−0.2', '-.2', '-1/5'], ph: 'a decimal', why: 'dL/dz = a − y = 0.8 − 1 = −0.2. The negative sign says increasing z would lower the loss.' }
  ],
  teacher: { classwork: { D: [
    { q: 'By the chain rule, dL/dw for z = w·x + b equals dL/dz times what?', a: ['x', 'b', 'w', '1'], c: 0 },
    { q: 'What is the derivative of ReLU when z > 0?', a: ['1', '0', 'z', 'It does not exist'], c: 0 },
    { q: 'What is a gradient check?', a: ['Comparing a gradient formula with a numerical slope', 'Checking the accuracy', 'Making gradients positive', 'Printing the weights'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '7.4', title: 'Training a Network', tagline: 'Forward, loss, backward, update: train a network that solves XOR, then use scikit-learn\'s MLPClassifier',
  goal: 'Write the gradient descent training loop, explain epochs, batches and the learning rate, train a hidden-layer network on XOR in NumPy, and train and tune scikit-learn\'s MLPClassifier.',
  learn: [
    { h: 'The training loop', html: `<p>Every network trains with the same loop: <b>forward pass → loss → backward pass → update</b>. The update moves each weight a small step downhill: <b>w ← w − lr · dw</b>, where lr is the <b>learning rate</b>.</p>
      <p>One pass over the whole training set is an <b>epoch</b>. Big datasets are split into <b>mini-batches</b>, with one update per batch, so 1,000 examples in batches of 100 give 10 updates per epoch.</p>`,
      run: LOOP('    w = w - lr * dw\n    b = b - lr * db\n') },
    { h: 'Solving XOR with a hidden layer', html: `<p>One neuron cannot do XOR, but a hidden layer of 4 tanh neurons can. The code below is a complete neural network in about 20 lines: forward pass, backpropagation and updates, repeated 2,000 times.</p>
      <p>Read the backward part next to Lesson 7.3: dz2 = p − y at the output, then dh = (dz2 ⊗ W2) × (1 − h²) for the tanh layer.</p>`,
      run: XORNET('    dh = np.outer(dz2, W2) * (1 - h ** 2)\n') },
    { h: 'MLPClassifier and overfitting', html: `<p>scikit-learn\'s <b>MLPClassifier</b> (multi-layer perceptron) does all of this for you. <code>hidden_layer_sizes=(16, 16)</code> means two hidden layers of 16 ReLU neurons. It trains with the Adam optimizer, a smarter kind of gradient descent.</p>
      <p>Too few neurons <b>underfit</b>. Too many, trained too long, can <b>overfit</b>: training loss keeps falling while validation loss rises. Fixes: <b>early stopping</b>, more data, or an L2 penalty (<code>alpha</code>).</p>`,
      run: MOONS + '\nfor sizes in [(2,), (16, 16)]:\n    net = MLPClassifier(hidden_layer_sizes=sizes, learning_rate_init=0.01, max_iter=2000, random_state=0)\n    net.fit(X_train, y_train)\n    print(sizes, "train", round(net.score(X_train, y_train), 3), "test", round(net.score(X_test, y_test), 3))' }
  ],
  vocab: [['learning rate', 'how big a step each update takes', 'tasa de aprendizaje'],
    ['epoch', 'one full pass over the training data', 'época'],
    ['mini-batch', 'a small group of examples used for one update', 'mini-lote'],
    ['training loop', 'forward, loss, backward, update, repeated', 'ciclo de entrenamiento'],
    ['MLP', 'multi-layer perceptron: a network of fully connected layers', 'perceptrón multicapa'],
    ['early stopping', 'stopping training when the validation score stops improving', 'parada temprana'],
    ['underfitting', 'a model too simple to capture the pattern', 'subajuste']],
  frames: ['Each step of the loop does ___, then ___.', 'The loss ___, so I should ___ the learning rate.', 'This model is overfitting because ___.'],
  recap: 'Training repeats forward, loss, backward and update, with w ← w − lr · dw. An epoch is one pass through the data, split into mini-batches. Too high a learning rate makes the loss jump or explode, and too low makes it crawl. A hidden layer lets a network solve XOR. MLPClassifier trains networks in one line, and early stopping, more data and alpha fight overfitting.',
  challenges: [
    { t: 'type', q: 'A weight is 2.0, its gradient is 0.5 and the learning rate is 0.1. What is the weight after one update, w − lr × dw?', ans: ['1.95'], ph: 'a decimal', why: '2.0 − 0.1 × 0.5 = 2.0 − 0.05 = 1.95.' },
    { t: 'mc', q: 'You have 1,000 training examples and a batch size of 100. How many updates happen in one epoch?', a: ['10', '100', '1,000', '1'], c: 0, why: '1,000 ÷ 100 = 10 batches, one update each.' },
    { t: 'code', title: 'Write the update', q: 'The loop computes the gradients <code>dw</code> and <code>db</code> but never changes the weights. Add the gradient descent updates for <code>w</code> and <code>b</code> so the neuron learns OR.',
      start: LOOP('    w = w   # update w\n    b = b   # update b\n'),
      test: 'import numpy as np\nassert loss < 0.1, f"The loss only got to {loss:.3f}. Use w = w - lr * dw and b = b - lr * db"\nassert list((sigmoid(X @ w + b) > 0.5).astype(int)) == [0, 1, 1, 1]',
      hint: 'w = w - lr * dw\n    b = b - lr * db', sol: LOOP('    w = w - lr * dw\n    b = b - lr * db\n'),
      why: 'Stepping against the gradient lowers the loss. After 500 steps the neuron gets all four OR cases right.' },
    { t: 'code', title: 'The loss goes up', q: 'This loop makes the loss <b>grow</b> instead of shrink. Fix the bug in the update lines.',
      start: LOOP('    w = w + lr * dw\n    b = b + lr * db\n'),
      test: 'assert loss < start, f"The loss went from {start:.3f} to {loss:.3f}. It should go down"\nassert loss < 0.1',
      hint: 'Gradient descent subtracts: w = w - lr * dw', sol: LOOP('    w = w - lr * dw\n    b = b - lr * db\n'),
      why: 'The gradient points uphill. Adding it climbs the loss, and subtracting it walks downhill.' },
    { t: 'type', q: 'Training loss keeps falling, but validation loss starts rising after epoch 30. What is the model doing? One word.', ans: ['overfitting', 'overfit', 're:^over-?fitting$'], ph: 'one word', why: 'It is memorizing the training data. Early stopping would keep the weights from around epoch 30.' },
    { t: 'mc', q: 'What usually happens when the learning rate is far too large?', a: ['The loss jumps around or blows up to nan', 'Training becomes very slow but steady', 'The network gets more neurons', 'Nothing changes'], c: 0,
      why: 'Steps that are too big overshoot the bottom of the valley and can keep growing.' },
    { t: 'code', title: 'Finish the XOR network', q: 'This network has everything except the gradient for the hidden layer, so its first layer never learns. Set <code>dh</code> to the gradient flowing into the tanh layer: <code>np.outer(dz2, W2) * (1 - h ** 2)</code>.',
      start: XORNET('    dh = 0 * h   # replace with the hidden-layer gradient\n'),
      test: 'import numpy as np\nassert list(pred) == [0, 1, 1, 0], f"pred is {pred.tolist()}. XOR should give [0, 1, 1, 0]. Use dh = np.outer(dz2, W2) * (1 - h ** 2)"',
      hint: 'dh = np.outer(dz2, W2) * (1 - h ** 2)', sol: XORNET('    dh = np.outer(dz2, W2) * (1 - h ** 2)\n'),
      why: 'np.outer(dz2, W2) sends the output gradient back to each hidden neuron, and (1 − h²) is the tanh slope. With it, the hidden layer learns the two lines XOR needs.' },
    { t: 'code', title: 'Fix the underfitting network', q: 'A network with <code>hidden_layer_sizes=(2,)</code> underfits the moons data. Change it to <code>(16, 16)</code> and store the <b>test</b> accuracy in <code>acc</code>.',
      start: MOONS + '\nnet = MLPClassifier(hidden_layer_sizes=(2,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet.fit(X_train, y_train)\nacc = net.score(X_test, y_test)\nprint(acc)\n',
      test: 'assert net.hidden_layer_sizes in [(16, 16), [16, 16]], f"hidden_layer_sizes is {net.hidden_layer_sizes}. Use (16, 16)"\nassert abs(acc - net.score(X_test, y_test)) < 1e-12, "Store net.score(X_test, y_test) in acc"\nassert acc > 0.9, f"acc is {acc}"',
      hint: 'hidden_layer_sizes=(16, 16)', sol: MOONS + '\nnet = MLPClassifier(hidden_layer_sizes=(16, 16), learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet.fit(X_train, y_train)\nacc = net.score(X_test, y_test)\nprint(acc)',
      why: 'Two neurons can only bend the boundary a little. Two layers of 16 can follow the curved moons and score above 0.95.' },
    { t: 'order', q: 'Put the lines of a training loop in order.',
      items: ['for epoch in range(100):', 'p = forward(X)', 'loss = loss_fn(p, y)', 'grads = backward(p, y)', 'w = w - lr * grads'],
      why: 'Inside each epoch: forward, loss, backward, update.' },
    { t: 'sort', q: 'What should you do to the learning rate?', bins: ['Lower it', 'Raise it'],
      items: [['The loss explodes to nan', 0], ['The loss barely moves after many epochs', 1], ['The loss bounces up and down', 0], ['Training is steady but far too slow', 1]],
      why: 'Wild or exploding loss means steps that are too big. A slow, steady crawl means steps that are too small.' },
    { t: 'multi', q: 'Which help a neural network that is overfitting? Choose all that apply.', a: ['Early stopping', 'More training data', 'A larger L2 penalty (alpha in MLPClassifier)', 'Training for many more epochs'], c: [0, 1, 2],
      why: 'Training longer usually makes overfitting worse. Stopping early, more data and a penalty on big weights all help.' },
    { t: 'type', q: 'Round 1 style: you train on 60,000 images with a batch size of 64, and the last batch may be smaller. How many updates are in one epoch?', ans: ['938'], ph: 'a whole number', why: '60,000 ÷ 64 = 937.5, so 937 full batches plus one smaller batch: 938 updates.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is the gradient descent update?', a: ['w = w − lr × dw', 'w = w + lr × dw', 'w = dw', 'w = lr'], c: 0 },
    { q: 'What is an epoch?', a: ['One full pass over the training data', 'One weight update', 'One layer', 'The learning rate'], c: 0 },
    { q: 'What does early stopping do?', a: ['Stops when the validation score stops improving', 'Stops after one epoch', 'Removes neurons', 'Raises the learning rate'], c: 0 }
  ] } }
});
})(window.AIO);
