// AI Olympiad Classroom Edition · Unit 8: Deep Learning with PyTorch (advanced level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js. PyTorch does not run in the browser (Pyodide has no PyTorch build), so each lesson pairs
// browser challenges in NumPy, which build the same ideas by hand, with a Colab notebook (notebooks/unit8-lessonN.ipynb).
// "Colab check" challenges ask for a number a notebook cell prints; those cells avoid randomness so the answer is fixed.
(function(AIO){

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TORCH = code => `<p style="margin:10px 0 4px;font-size:.85em;color:#64748b">PyTorch (run it in the Colab notebook)</p><pre style="margin:0 0 12px;padding:12px 14px;border-radius:10px;background:#0F1733;color:#DCE4FF;font:14px/1.5 var(--f-mono, ui-monospace, monospace);overflow-x:auto;white-space:pre">${esc(code)}</pre>`;
const NB = n => 'https://colab.research.google.com/github/kevinwellborn/cyberteaches/blob/main/academy/aiolympiad/notebooks/unit8-lesson' + n + '.ipynb';
const COLAB = n => `<p><a href="${NB(n)}" target="_blank" rel="noopener" style="display:inline-block;padding:9px 14px;border-radius:10px;background:#C2410C;color:#fff;font-weight:700;text-decoration:none">Open the Lesson 8.${n} notebook in Colab ↗</a></p><p style="font-size:.9em">Colab already has PyTorch. Sign in with a Google account, then run each cell with Shift + Enter. If your school blocks the link, <a href="/academy/aiolympiad/notebooks/unit8-lesson${n}.ipynb" download>download the notebook</a> and use File → Upload notebook in Colab.</p>`;
const CHK = (n, k) => `<b>Colab check.</b> In the <a href="${NB(n)}" target="_blank" rel="noopener">Lesson 8.${n} notebook</a>, run the <b>Check ${k}</b> cell. `;
const SIG = 'import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n';
const LINE = 'import numpy as np\n\nrng = np.random.default_rng(0)\nx = np.linspace(-1, 1, 50)\ny = 3 * x + 1 + 0.1 * rng.normal(size=50)\n';
const VALUE = (mul) => 'class Value:\n    """A number that remembers how it was made, so it can do backprop."""\n    def __init__(self, data, parents=()):\n        self.data = data\n        self.grad = 0.0\n        self.parents = parents\n        self._backward = lambda: None\n\n    def __add__(self, other):\n        out = Value(self.data + other.data, (self, other))\n        def _backward():\n            self.grad += out.grad\n            other.grad += out.grad\n        out._backward = _backward\n        return out\n\n    def __mul__(self, other):\n        out = Value(self.data * other.data, (self, other))\n        def _backward():\n' + mul + '        out._backward = _backward\n        return out\n\n    def backward(self):\n        order, seen = [], set()\n        def visit(v):\n            if v not in seen:\n                seen.add(v)\n                for p in v.parents:\n                    visit(p)\n                order.append(v)\n        visit(self)\n        self.grad = 1.0\n        for v in reversed(order):\n            v._backward()\n\na, b, c = Value(2.0), Value(-3.0), Value(10.0)\nd = a * b + c\nd.backward()\nprint("d =", d.data, " grads:", a.grad, b.grad, c.grad)\n';
const GD = (upd) => LINE + '\nw, b = 0.0, 0.0\nlr = 0.1\nfor step in range(300):\n    err = w * x + b - y\n    dw = 2 * np.mean(err * x)\n    db = 2 * np.mean(err)\n' + upd + '\nprint("w", round(w, 2), "b", round(b, 2))\n';
const MOM = (upd) => 'w, v = 5.0, 0.0\nlr, beta = 0.1, 0.9\nhistory = []\nfor step in range(50):\n    g = 2 * w            # slope of f(w) = w ** 2\n' + upd + '    history.append(round(w, 4))\nprint(history[:3], "...", history[-1])\n';

AIO.lesson({
  id: '8.1', title: 'Tensors', tagline: 'PyTorch\'s arrays: NumPy you already know, plus GPUs and gradients',
  goal: 'Create PyTorch tensors and match them to NumPy arrays, use dim, reshape and unsqueeze, reason about broadcasting and dtypes, and move work to a GPU in Colab.',
  learn: [
    { h: 'Tensors are arrays with superpowers', html: `<p>Welcome to the advanced level. From here on, contest code uses <b>PyTorch</b>. Its core object, the <b>tensor</b>, is a NumPy array that can also run on a <b>GPU</b> and keep track of gradients for backpropagation.</p>
      <p>PyTorch does not run inside this page, so each lesson has two parts. You build the ideas in NumPy right here, and you run the PyTorch version in a Colab notebook. The Colab checks ask you to type what a notebook cell prints.</p>${COLAB(1)}${TORCH('import torch\n\na = torch.tensor([1, 2, 3])        # like np.array\nz = torch.zeros(2, 3)              # like np.zeros\nt = torch.arange(12).reshape(3, 4) # like np.arange(12).reshape(3, 4)\nprint(t.shape)                     # torch.Size([3, 4])')}`,
      run: 'import numpy as np\n\na = np.array([1, 2, 3])\nz = np.zeros((2, 3))\nt = np.arange(12).reshape(3, 4)\nprint(a, z.shape, t.shape)\nprint(t)' },
    { h: 'dim, reshape and broadcasting', html: `<p>Most names match NumPy. The big difference: where NumPy says <code>axis</code>, PyTorch says <code>dim</code>. <code>t.sum(dim=0)</code> adds down the columns.</p>
      <p><code>x.unsqueeze(1)</code> adds a dimension of size 1, like <code>x[:, None]</code> in NumPy, turning shape (3,) into (3, 1). Broadcasting then works exactly as in NumPy: sizes match or one of them is 1.</p>${TORCH('t.sum(dim=0)          # tensor([12, 15, 18, 21])\nx = torch.tensor([1.0, 2.0, 3.0])\nx.unsqueeze(1).shape  # torch.Size([3, 1])\nx.unsqueeze(1) + torch.tensor([10.0, 20.0])   # a 3 x 2 table')}`,
      run: 'import numpy as np\n\nt = np.arange(12).reshape(3, 4)\nprint(t.sum(axis=0))\nx = np.array([1.0, 2.0, 3.0])\nprint(x[:, None].shape)\nprint(x[:, None] + np.array([10.0, 20.0]))' },
    { h: 'dtypes and devices', html: `<p><code>torch.tensor([1, 2, 3])</code> holds whole numbers (<code>int64</code>), while <code>torch.tensor([1.0, 2.0])</code> holds <code>float32</code>. Networks want float32 features, so convert with <code>dtype=torch.float32</code> or <code>.float()</code>. Many operations, such as <code>mean()</code>, refuse integer tensors.</p>
      <p>To use a GPU, pick a device and move tensors (and later, models) to it with <code>.to(device)</code>. In Colab, choose Runtime → Change runtime type → T4 GPU.</p>${TORCH('X = torch.tensor(X_numpy, dtype=torch.float32)\ndevice = "cuda" if torch.cuda.is_available() else "cpu"\nX = X.to(device)\nback = X.cpu().numpy()   # back to NumPy')}`,
      run: 'import numpy as np\n\na = np.array([1, 2, 3])\nprint(a.dtype)\na[0] = 0.5          # silently becomes 0: the array holds whole numbers\nprint(a)\nb = np.array([1, 2, 3], dtype=float)\nb[0] = 0.5\nprint(b, b.dtype)' }
  ],
  vocab: [['tensor', 'PyTorch\'s array; like a NumPy array that can run on a GPU and track gradients', 'tensor'],
    ['dim', 'PyTorch\'s word for axis', 'dimensión'],
    ['unsqueeze', 'adds a dimension of size 1, like x[:, None]', 'unsqueeze (agregar dimensión)'],
    ['dtype', 'the kind of number a tensor stores, such as int64 or float32', 'tipo de dato'],
    ['float32', 'the standard decimal type for neural networks', 'float32'],
    ['GPU', 'a graphics chip that does many multiplications at once', 'GPU (unidad de procesamiento gráfico)'],
    ['device', 'where a tensor lives: "cpu" or "cuda"', 'dispositivo']],
  frames: ['In NumPy I would write ___; in PyTorch I write ___.', 'This tensor has shape ___ because ___.', 'I need .float() here because ___.'],
  recap: 'A tensor is a NumPy-style array that can run on a GPU and track gradients. Use dim where NumPy uses axis, unsqueeze where NumPy uses None, and the same broadcasting rules. Features should be float32. Move tensors to the GPU with .to(device). PyTorch runs in Colab, so practice NumPy here and PyTorch in the notebook.',
  challenges: [
    { t: 'mc', q: 'Which PyTorch call matches <code>np.array([1, 2, 3])</code>?', a: ['torch.tensor([1, 2, 3])', 'torch.array([1, 2, 3])', 'torch.list([1, 2, 3])', 'torch.numpy([1, 2, 3])'], c: 0, why: 'torch.tensor makes a tensor from a list, like np.array.' },
    { t: 'type', q: 'What is the shape of <code>torch.zeros(3, 4) @ torch.zeros(4, 5)</code>? Write it like (3, 3).', ans: ['(3, 5)', '3, 5', 're:^(torch\\.Size\\(\\[)?\\(?3, ?5\\)?(\\]\\))?$'], ph: '(rows, columns)', why: 'Matrix multiply rules are the same as NumPy: the inner 4s match, giving (3, 5).' },
    { t: 'code', title: 'Reshape and sum', q: 'Reshape <code>x</code> into 3 rows and 4 columns and store it in <code>m</code>. Then store the column sums (adding down each column) in <code>col</code>. In PyTorch this is <code>m.sum(dim=0)</code>.',
      start: 'import numpy as np\n\nx = np.arange(12)\nm = x        # reshape to 3 x 4\ncol = 0      # sum down the columns\nprint(m)\nprint(col)\n',
      test: 'import numpy as np\nassert np.shape(m) == (3, 4), f"m has shape {np.shape(m)}. Use x.reshape(3, 4)"\nassert np.array_equal(col, [12, 15, 18, 21]), f"col is {col}. Sum with axis=0"',
      hint: 'm = x.reshape(3, 4)\ncol = m.sum(axis=0)', sol: 'import numpy as np\n\nx = np.arange(12)\nm = x.reshape(3, 4)\ncol = m.sum(axis=0)\nprint(m)\nprint(col)',
      why: 'axis=0 (dim=0 in PyTorch) collapses the rows, leaving one total per column. The Colab check runs the same thing in PyTorch.' },
    { t: 'mc', q: 'Why does <code>torch.tensor([1, 2, 3]).mean()</code> give an error?', a: ['The tensor holds integers, and mean needs floating-point numbers', 'Tensors cannot be averaged', 'mean only works on a GPU', 'The list is too short'], c: 0,
      why: 'Write torch.tensor([1, 2, 3], dtype=torch.float32).mean() or call .float() first.' },
    { t: 'type', q: CHK(1, 1) + 'It sums a 3 × 4 tensor down each column and prints the last total. What does it print?', ans: ['21', '21.0'], ph: 'the printed number', why: 'The column sums are 12, 15, 18 and 21, the same as your NumPy answer.' },
    { t: 'code', title: 'The dtype bug', q: 'This code should set the first value to 0.5, but it prints 0. Fix it by creating the array with <code>dtype=float</code>. PyTorch has the same trap with integer tensors.',
      start: 'import numpy as np\n\na = np.array([1, 2, 3])\na[0] = 0.5\nprint(a)\n',
      test: 'assert a[0] == 0.5, f"a[0] is {a[0]}. Create the array with dtype=float"\nassert list(a[1:]) == [2, 3]',
      hint: 'a = np.array([1, 2, 3], dtype=float)', sol: 'import numpy as np\n\na = np.array([1, 2, 3], dtype=float)\na[0] = 0.5\nprint(a)',
      why: 'An integer array cannot hold 0.5, so it quietly drops the decimal. In PyTorch, use dtype=torch.float32 for features.' },
    { t: 'mc', q: 'In a Colab notebook, what does <code>device = "cuda" if torch.cuda.is_available() else "cpu"</code> do?', a: ['Uses the GPU if there is one, and the CPU otherwise', 'Installs a GPU', 'Always uses the CPU', 'Makes the code run twice'], c: 0,
      why: 'The same notebook then runs anywhere. Move tensors and models with .to(device).' },
    { t: 'code', title: 'Add a dimension and broadcast', q: 'Use broadcasting to build a table where row i, column j is <code>x[i] + y[j]</code>. Give <code>x</code> a new axis with <code>x[:, None]</code> (PyTorch: <code>x.unsqueeze(1)</code>) and store the result in <code>table</code>.',
      start: 'import numpy as np\n\nx = np.array([1, 2, 3])\ny = np.array([10, 20, 30, 40])\ntable = x + 0   # make this a 3 x 4 table\nprint(table)\n',
      test: 'import numpy as np\nassert np.shape(table) == (3, 4), f"table has shape {np.shape(table)}. Use x[:, None] + y"\nassert table[2, 3] == 43 and table[0, 0] == 11',
      hint: 'table = x[:, None] + y', sol: 'import numpy as np\n\nx = np.array([1, 2, 3])\ny = np.array([10, 20, 30, 40])\ntable = x[:, None] + y\nprint(table)',
      why: '(3, 1) and (4,) broadcast to (3, 4). Adding a size-1 dimension is how you line up tensors for broadcasting in both libraries.' },
    { t: 'order', q: 'Put the steps for getting data into a PyTorch model in order.',
      items: ['Load the data as a NumPy array', 'Convert it with torch.tensor(..., dtype=torch.float32)', 'Move it to the device with .to(device)', 'Pass it through the model'],
      why: 'NumPy, then a float32 tensor, then the GPU, then the model.' },
    { t: 'sort', q: 'Is each one NumPy or PyTorch?', bins: ['NumPy', 'PyTorch'],
      items: [['x.sum(axis=0)', 0], ['x.sum(dim=0)', 1], ['np.expand_dims(x, 0)', 0], ['x.unsqueeze(0)', 1], ['x.to("cuda")', 1]],
      why: 'axis and expand_dims are NumPy; dim, unsqueeze and .to(device) are PyTorch.' },
    { t: 'type', q: CHK(1, 2) + 'It adds <code>torch.ones(2, 3)</code> and <code>torch.arange(3)</code>, then prints the value in row 1, column 2. What does it print?', ans: ['3', '3.0'], ph: 'the printed number', why: 'arange(3) is [0, 1, 2], broadcast onto every row of ones, so each row is [1, 2, 3]. Row 1, column 2 is 3.' },
    { t: 'type', q: 'Round 1 style: a batch of images has shape (8, 3, 32, 32): 8 images, 3 color channels, 32 × 32 pixels. How many numbers does the tensor hold?', ans: ['24576', '24,576'], ph: 'a whole number', why: '8 × 3 × 32 × 32 = 8 × 3 × 1,024 = 24,576.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does PyTorch call NumPy\'s axis?', a: ['dim', 'dir', 'side', 'index'], c: 0 },
    { q: 'What dtype should features for a network usually be?', a: ['float32', 'int64', 'bool', 'string'], c: 0 },
    { q: 'What does x.unsqueeze(1) do to a tensor of shape (5,)?', a: ['Makes it (5, 1)', 'Makes it (1, 5)', 'Removes it', 'Sorts it'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '8.2', title: 'Autograd', tagline: 'PyTorch does backpropagation for you: requires_grad, backward() and .grad',
  goal: 'Use requires_grad, backward() and .grad to get slopes automatically, explain why gradients must be cleared, use torch.no_grad(), and build a tiny autograd engine in plain Python to see how it works.',
  learn: [
    { h: 'Gradients for free', html: `<p>In Unit 7 you wrote every gradient by hand. PyTorch\'s <b>autograd</b> does it for you. Mark a tensor with <code>requires_grad=True</code>, compute something from it, call <code>.backward()</code>, and the slope appears in <code>.grad</code>.</p>${COLAB(2)}${TORCH('x = torch.tensor(3.0, requires_grad=True)\ny = x ** 2 + 2 * x\ny.backward()\nprint(x.grad)      # tensor(8.) because dy/dx = 2x + 2')}<p>Here in the browser, check the same slope numerically.</p>`,
      run: 'f = lambda x: x ** 2 + 2 * x\nh = 1e-5\nprint("numerical slope at 3:", round((f(3 + h) - f(3 - h)) / (2 * h), 4))' },
    { h: 'The graph, zero_grad and no_grad', html: `<p>As you compute, PyTorch records a <b>computational graph</b> of every operation. <code>backward()</code> walks it in reverse, using the chain rule, exactly like Lesson 7.3.</p>
      <ul><li>Gradients <b>add up</b> each time you call backward(). Clear them every step with <code>optimizer.zero_grad()</code> (or <code>w.grad.zero_()</code>).</li>
      <li>Wrap code that should not be tracked, such as weight updates and evaluation, in <code>with torch.no_grad():</code>.</li></ul>
      <p>The code below builds a tiny autograd engine in plain Python: each number remembers its parents and how to pass gradients back.</p>`,
      run: VALUE('            self.grad += other.data * out.grad\n            other.grad += self.data * out.grad\n') },
    { h: 'Gradient descent with autograd', html: `<p>Put it together and fit a line. With autograd, the loop never writes a derivative: <code>loss.backward()</code> fills in <code>w.grad</code> and <code>b.grad</code>.</p>${TORCH('w = torch.zeros((), requires_grad=True)\nb = torch.zeros((), requires_grad=True)\nopt = torch.optim.SGD([w, b], lr=0.1)\nfor step in range(300):\n    loss = ((w * X + b - Y) ** 2).mean()\n    opt.zero_grad()\n    loss.backward()\n    opt.step()')}<p>The NumPy version below does the same thing with the gradients written out.</p>`,
      run: GD('    w = w - lr * dw\n    b = b - lr * db\n') }
  ],
  vocab: [['autograd', 'PyTorch\'s automatic gradient engine', 'autograd (diferenciación automática)'],
    ['requires_grad', 'tells PyTorch to track a tensor so it can compute its gradient', 'requires_grad'],
    ['backward()', 'runs backpropagation from a result and fills in .grad', 'backward()'],
    ['.grad', 'where a tensor\'s gradient is stored', '.grad'],
    ['computational graph', 'the record of operations autograd walks backward', 'grafo computacional'],
    ['zero_grad', 'clears old gradients so they do not add up', 'zero_grad'],
    ['no_grad', 'a block where PyTorch does not track operations', 'no_grad']],
  frames: ['After backward(), x.grad holds ___.', 'I call zero_grad() because ___.', 'I use torch.no_grad() when ___.'],
  recap: 'Set requires_grad=True, compute a result, call backward(), and read .grad. Autograd records a graph and applies the chain rule backward. Gradients add up, so clear them every step with zero_grad(). Use torch.no_grad() for updates and evaluation. Under the hood, each value just remembers its parents and how to pass gradients back.',
  challenges: [
    { t: 'type', q: 'x = torch.tensor(2.0, requires_grad=True) and y = x ** 3. After <code>y.backward()</code>, what is <code>x.grad</code>?', ans: ['12', '12.0', 'tensor(12.)'], ph: 'a number', why: 'dy/dx = 3x² = 3 × 4 = 12.' },
    { t: 'mc', q: 'What does <code>loss.backward()</code> do?', a: ['Computes the gradient of the loss for every tensor with requires_grad=True and stores it in .grad', 'Updates the weights', 'Undoes the last training step', 'Prints the loss'], c: 0,
      why: 'backward() only computes gradients. The optimizer\'s step() does the update.' },
    { t: 'type', q: CHK(2, 1) + 'It computes y = x² + 2x at x = 3 and calls backward(). What does it print?', ans: ['8', '8.0'], ph: 'the printed number', why: 'dy/dx = 2x + 2 = 8 at x = 3, the same as the numerical slope in the browser.' },
    { t: 'code', title: 'Gradients of a line fit', q: 'For the loss mean((w·x + b − y)²), the slopes are dw = 2·mean(err·x) and db = 2·mean(err). Fill in <code>dw</code> and <code>db</code>. This is the work autograd does for you.',
      start: LINE + '\nw, b = 0.5, 0.0\nerr = w * x + b - y\ndw = 0   # replace\ndb = 0   # replace\nprint(dw, db)\n',
      test: 'import numpy as np\nL = lambda w_, b_: np.mean((w_ * x + b_ - y) ** 2)\nh = 1e-6\nassert abs(dw - (L(w + h, b) - L(w - h, b)) / (2 * h)) < 1e-5, f"dw is {dw}. Use 2 * np.mean(err * x)"\nassert abs(db - (L(w, b + h) - L(w, b - h)) / (2 * h)) < 1e-5, f"db is {db}. Use 2 * np.mean(err)"',
      hint: 'dw = 2 * np.mean(err * x)\ndb = 2 * np.mean(err)', sol: LINE + '\nw, b = 0.5, 0.0\nerr = w * x + b - y\ndw = 2 * np.mean(err * x)\ndb = 2 * np.mean(err)\nprint(dw, db)',
      why: 'The test compared your formulas with numerical slopes, the same check PyTorch\'s own tests use for autograd.' },
    { t: 'type', q: CHK(2, 2) + 'It calls backward() twice on y = x² + 2x without clearing the gradient. What does it print?', ans: ['16', '16.0'], ph: 'the printed number', why: 'Gradients add up: 8 + 8 = 16. That is why every training step calls zero_grad().' },
    { t: 'mc', q: 'Why does every PyTorch training step call <code>optimizer.zero_grad()</code>?', a: ['Gradients add up across backward() calls, so old ones must be cleared', 'It sets the weights to 0', 'It makes the loss 0', 'It is only needed on a GPU'], c: 0,
      why: 'Without it, each step would use the sum of every past gradient.' },
    { t: 'code', title: 'Mixed-up updates', q: 'This line fit should end near w = 3 and b = 1, but the updates use the wrong gradients. Fix the bug.',
      start: GD('    w = w - lr * db\n    b = b - lr * dw\n'),
      test: 'assert abs(w - 3) < 0.1 and abs(b - 1) < 0.1, f"w = {w:.2f}, b = {b:.2f}. Each weight must use its own gradient"',
      hint: 'w uses dw and b uses db.', sol: GD('    w = w - lr * dw\n    b = b - lr * db\n'),
      why: 'Each parameter moves by its own slope. In PyTorch, optimizer.step() pairs every parameter with its own .grad, so this mistake cannot happen.' },
    { t: 'code', title: 'Build autograd: multiplication', q: 'This tiny autograd engine can add but not multiply yet. In <code>__mul__</code>, fill in the backward step: for out = a × b, a.grad gets b × out.grad and b.grad gets a × out.grad.',
      start: VALUE('            pass   # add to self.grad and other.grad\n'),
      test: 'assert d.data == 4.0\nassert a.grad == -3.0, f"a.grad is {a.grad}. It should be b.data * out.grad = -3"\nassert b.grad == 2.0, f"b.grad is {b.grad}. It should be a.data * out.grad = 2"\nassert c.grad == 1.0\nx = Value(3.0); y = x * x; y.backward()\nassert x.grad == 6.0, "Use += so a value used twice gets both gradients"',
      hint: 'self.grad += other.data * out.grad\n            other.grad += self.data * out.grad',
      sol: VALUE('            self.grad += other.data * out.grad\n            other.grad += self.data * out.grad\n'),
      why: 'This is the chain rule for multiplication. The += matters: x * x uses x twice, and its gradient is the sum, 2x = 6. PyTorch\'s autograd works the same way, for every operation.' },
    { t: 'order', q: 'Put the lines of a PyTorch training step in order.',
      items: ['pred = model(X)', 'loss = loss_fn(pred, y)', 'loss.backward()', 'optimizer.step()'],
      why: 'Forward, loss, gradients, update. zero_grad() goes before backward(), usually at the top of the step.' },
    { t: 'sort', q: 'Should PyTorch track gradients here?', bins: ['Track gradients', 'Use torch.no_grad()'],
      items: [['The forward pass of a training step', 0], ['Measuring test accuracy', 1], ['Making predictions for a demo', 1], ['Computing the loss you will call backward() on', 0], ['Updating weights by hand: w -= lr * w.grad', 1]],
      why: 'Track only what backward() needs. Evaluation and manual updates go inside no_grad, which also saves memory.' },
    { t: 'multi', q: 'Which are true about <code>.grad</code>? Choose all that apply.', a: ['backward() fills it in', 'It adds up across backward() calls until you clear it', 'Every tensor gets one, even without requires_grad', 'It has the same shape as its tensor'], c: [0, 1, 3],
      why: 'Only tensors with requires_grad=True get a gradient. Like dW in Unit 7, it matches its tensor\'s shape.' },
    { t: 'type', q: 'Round 1 style: f(w) = (3w − 6)². What is df/dw at w = 1?', ans: ['-18', '−18'], ph: 'a number', why: 'df/dw = 2(3w − 6) × 3. At w = 1: 2 × (−3) × 3 = −18.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Where does PyTorch store a gradient after backward()?', a: ['In the tensor\'s .grad', 'In the loss', 'In the optimizer', 'Nowhere'], c: 0 },
    { q: 'What happens if you never call zero_grad()?', a: ['Gradients keep adding up', 'Training is faster', 'The model resets', 'Nothing'], c: 0 },
    { q: 'For out = a × b, what is the gradient passed to a?', a: ['b × out.grad', 'a × out.grad', 'out.grad', '1'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '8.3', title: 'Models and the Training Loop', tagline: 'nn.Module, loss functions, optimizers and DataLoaders: the shape of every PyTorch program',
  goal: 'Build models with nn.Linear and nn.Sequential and count their parameters, pick a loss and an optimizer, write the PyTorch training loop with mini-batches, and evaluate with model.eval() and torch.no_grad().',
  learn: [
    { h: 'Layers and models', html: `<p><code>nn.Linear(in, out)</code> is a layer: it computes x @ Wᵀ + b. PyTorch stores the weight with <b>outputs first</b>, shape (out, in). <code>nn.Sequential</code> chains layers into a model.</p>${COLAB(3)}${TORCH('from torch import nn\nmodel = nn.Sequential(\n    nn.Linear(4, 16), nn.ReLU(),\n    nn.Linear(16, 3))\nprint(model[0].weight.shape)                       # torch.Size([16, 4])\nprint(sum(p.numel() for p in model.parameters()))  # 131')}`,
      run: 'import numpy as np\n\nclass Linear:\n    def __init__(self, n_in, n_out, rng):\n        self.W = rng.normal(0, 0.5, (n_out, n_in))   # outputs first, like PyTorch\n        self.b = np.zeros(n_out)\n    def __call__(self, x):\n        return x @ self.W.T + self.b\n\nrng = np.random.default_rng(0)\nl1, l2 = Linear(4, 16, rng), Linear(16, 3, rng)\nX = rng.normal(size=(5, 4))\nout = l2(np.maximum(0, l1(X)))\nprint(out.shape, "parameters:", l1.W.size + l1.b.size + l2.W.size + l2.b.size)' },
    { h: 'Losses and optimizers', html: `<ul><li><b>nn.CrossEntropyLoss</b> for picking one of several classes. It takes the raw scores (<b>logits</b>) and applies softmax itself, and the labels are class numbers (int64), not one-hot.</li>
      <li><b>nn.BCEWithLogitsLoss</b> for yes/no with one output, and <b>nn.MSELoss</b> for numbers.</li>
      <li><b>torch.optim.SGD</b> or <b>torch.optim.Adam</b> get the model\'s parameters and a learning rate: <code>torch.optim.Adam(model.parameters(), lr=0.01)</code>.</li></ul>${TORCH('loss_fn = nn.CrossEntropyLoss()\nopt = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoch in range(200):\n    model.train()\n    loss = loss_fn(model(X_train), y_train)\n    opt.zero_grad()\n    loss.backward()\n    opt.step()')}`,
      run: 'import numpy as np\n\nlogits = np.array([[2.0, 0.5, -1.0], [0.1, 0.2, 3.0]])\ny = np.array([0, 2])                       # class numbers, like PyTorch wants\np = np.exp(logits) / np.exp(logits).sum(axis=1, keepdims=True)\nprint("cross-entropy:", round(-np.log(p[np.arange(2), y]).mean(), 4))\nprint("predicted classes:", logits.argmax(axis=1))' },
    { h: 'Mini-batches and evaluation', html: `<p>A <b>DataLoader</b> cuts the data into shuffled mini-batches, and the loop runs once per batch. To evaluate, switch to <code>model.eval()</code> (it turns off dropout, Lesson 8.4) and wrap the work in <code>torch.no_grad()</code>. The prediction is the class with the biggest logit: <code>argmax(dim=1)</code>.</p>${TORCH('loader = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=True)\nfor xb, yb in loader:\n    ...                       # one training step per batch\nmodel.eval()\nwith torch.no_grad():\n    pred = model(X_test).argmax(dim=1)\nacc = (pred == y_test).float().mean()')}`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nn, bs = 105, 32\nidx = rng.permutation(n)                       # shuffle\nbatches = [idx[i:i + bs] for i in range(0, n, bs)]\nprint(len(batches), "batches with sizes", [len(b) for b in batches])' }
  ],
  vocab: [['nn.Module', 'the base of every PyTorch model; holds layers and parameters', 'nn.Module'],
    ['nn.Linear', 'a fully connected layer computing x @ Wᵀ + b', 'capa lineal'],
    ['nn.Sequential', 'chains layers into one model', 'nn.Sequential'],
    ['optimizer', 'updates the parameters from their gradients, such as SGD or Adam', 'optimizador'],
    ['logits', 'raw scores before softmax; what CrossEntropyLoss expects', 'logits'],
    ['DataLoader', 'serves the data in shuffled mini-batches', 'DataLoader (cargador de datos)'],
    ['model.eval()', 'switches a model to evaluation mode', 'modo de evaluación']],
  frames: ['nn.Linear(___, ___) has ___ parameters.', 'I use ___ loss because the task is ___.', 'Before testing, I call ___ and wrap the code in ___.'],
  recap: 'nn.Linear(in, out) stores its weight as (out, in) and has in·out + out parameters. nn.Sequential chains layers. CrossEntropyLoss takes logits and int64 class numbers. Every step: forward, loss, zero_grad, backward, step. A DataLoader gives mini-batches. Evaluate with model.eval(), torch.no_grad() and argmax(dim=1).',
  challenges: [
    { t: 'type', q: 'How many parameters does <code>nn.Linear(10, 5)</code> have?', ans: ['55'], ph: 'a whole number', why: '10 × 5 weights plus 5 biases = 55, the same rule as Unit 7.' },
    { t: 'mc', q: 'What is the shape of <code>nn.Linear(4, 8).weight</code>?', a: ['torch.Size([8, 4])', 'torch.Size([4, 8])', 'torch.Size([32])', 'torch.Size([12])'], c: 0, why: 'PyTorch stores outputs first: (out_features, in_features). The layer computes x @ W.T + b.' },
    { t: 'type', q: CHK(3, 1) + 'It counts the parameters of <code>nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))</code>. What does it print?', ans: ['131'], ph: 'the printed number', why: '(4 × 16 + 16) + (16 × 3 + 3) = 80 + 51 = 131. ReLU has no parameters.' },
    { t: 'code', title: 'A Linear layer like PyTorch\'s', q: 'Finish <code>__call__</code> so the layer computes <code>x @ W.T + b</code>. Like PyTorch, <code>W</code> has shape (out, in).',
      start: 'import numpy as np\n\nclass Linear:\n    def __init__(self, n_in, n_out):\n        rng = np.random.default_rng(0)\n        self.W = rng.normal(size=(n_out, n_in))\n        self.b = np.ones(n_out)\n    def __call__(self, x):\n        return 0   # replace\n\nlayer = Linear(4, 3)\nX = np.arange(8.0).reshape(2, 4)\nprint(layer(X))\n',
      test: 'import numpy as np\nout = layer(X)\nassert np.shape(out) == (2, 3), f"The output should have shape (2, 3), not {np.shape(out)}. Use x @ self.W.T + self.b"\nassert np.allclose(out, X @ layer.W.T + layer.b)',
      hint: 'return x @ self.W.T + self.b', sol: 'import numpy as np\n\nclass Linear:\n    def __init__(self, n_in, n_out):\n        rng = np.random.default_rng(0)\n        self.W = rng.normal(size=(n_out, n_in))\n        self.b = np.ones(n_out)\n    def __call__(self, x):\n        return x @ self.W.T + self.b\n\nlayer = Linear(4, 3)\nX = np.arange(8.0).reshape(2, 4)\nprint(layer(X))',
      why: '(2, 4) @ (4, 3) gives (2, 3). The transpose is why PyTorch can store W as (out, in).' },
    { t: 'code', title: 'Cut mini-batches', q: 'Split the shuffled indices <code>idx</code> into batches of <code>bs</code> (the last one may be smaller) and store the list in <code>batches</code>. A DataLoader does this for you.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nn, bs = 105, 32\nidx = rng.permutation(n)\nbatches = []   # use idx[i:i + bs] for i in range(0, n, bs)\nprint(len(batches))\n',
      test: 'import numpy as np\nassert len(batches) == 4, f"There should be 4 batches, not {len(batches)}"\nassert [len(b) for b in batches] == [32, 32, 32, 9]\nassert sorted(np.concatenate(batches).tolist()) == list(range(105)), "Every index should appear exactly once"',
      hint: 'batches = [idx[i:i + bs] for i in range(0, n, bs)]', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nn, bs = 105, 32\nidx = rng.permutation(n)\nbatches = [idx[i:i + bs] for i in range(0, n, bs)]\nprint(len(batches))',
      why: '105 ÷ 32 = 3.28, so 3 full batches and one of 9: 4 updates per epoch. The notebook\'s DataLoader also reports 4.' },
    { t: 'mc', q: 'What should you pass to <code>nn.CrossEntropyLoss</code>?', a: ['The raw logits and the class numbers', 'Softmax probabilities and one-hot labels', 'The argmax predictions', 'The loss from the last step'], c: 0,
      why: 'CrossEntropyLoss applies softmax inside. Applying softmax yourself first is a classic bug that slows training.' },
    { t: 'code', title: 'Accuracy on the wrong axis', q: 'Each row of <code>logits</code> is one example. The accuracy is wrong because the predictions take argmax over the wrong axis. Fix the bug. (In PyTorch: <code>argmax(dim=1)</code>.)',
      start: 'import numpy as np\n\nlogits = np.array([[2.0, 0.1, 0.3],\n                   [0.2, 1.5, 0.1],\n                   [0.1, 0.4, 2.2],\n                   [1.1, 0.9, 0.2]])\ny = np.array([0, 1, 2, 1])\npred = logits.argmax(axis=0)\nacc = (pred == y).mean()\nprint(pred, acc)\n',
      test: 'import numpy as np\nassert np.shape(pred) == (4,), f"pred has shape {np.shape(pred)}. There should be one prediction per row"\nassert acc == 0.75, f"acc is {acc}"',
      hint: 'pred = logits.argmax(axis=1)', sol: 'import numpy as np\n\nlogits = np.array([[2.0, 0.1, 0.3],\n                   [0.2, 1.5, 0.1],\n                   [0.1, 0.4, 2.2],\n                   [1.1, 0.9, 0.2]])\ny = np.array([0, 1, 2, 1])\npred = logits.argmax(axis=1)\nacc = (pred == y).mean()\nprint(pred, acc)',
      why: 'axis=1 picks the best class within each row. axis=0 finds the best example for each class, which is not a prediction at all.' },
    { t: 'type', q: CHK(3, 2) + 'It trains the iris network for 200 epochs and prints its test accuracy. What does it print? (Any value from 0.90 to 1.0 counts.)', ans: ['re:^(0?\\.9\\d*|1(\\.0*)?)$'], ph: 'the printed accuracy', why: 'A small network learns iris almost perfectly. If you got less than 0.9, check that you ran every cell above it in order.' },
    { t: 'order', q: 'Put the steps of one PyTorch mini-batch update in order.',
      items: ['Compute the loss on the batch', 'loss.backward() fills in the gradients', 'optimizer.step() updates the weights', 'optimizer.zero_grad() clears the gradients for the next batch'],
      why: 'Clearing right after the step works just as well as clearing at the top of the next one. Either way, every backward() starts from zero.' },
    { t: 'sort', q: 'Which loss fits each task?', bins: ['nn.MSELoss', 'nn.CrossEntropyLoss', 'nn.BCEWithLogitsLoss'],
      items: [['Predict a house price', 0], ['Pick one of 10 digits', 1], ['Spam or not, with one output', 2], ['Predict tomorrow\'s temperature', 0], ['Pick one of 3 iris species', 1]],
      why: 'Numbers use MSE, one of many classes uses cross-entropy, and a single yes/no output uses binary cross-entropy with logits.' },
    { t: 'multi', q: 'Which belong in an evaluation step? Choose all that apply.', a: ['model.eval()', 'with torch.no_grad():', 'optimizer.step()', 'loss.backward()'], c: [0, 1],
      why: 'Evaluation never updates weights, so there is no backward() or step().' },
    { t: 'type', q: 'Round 1 style: how many parameters does <code>nn.Sequential(nn.Linear(784, 64), nn.ReLU(), nn.Linear(64, 10))</code> have?', ans: ['50890', '50,890'], ph: 'a whole number', why: '(784 × 64 + 64) + (64 × 10 + 10) = 50,240 + 650 = 50,890.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does nn.CrossEntropyLoss expect as input?', a: ['Logits and class numbers', 'Probabilities and one-hot labels', 'Predictions only', 'Images'], c: 0 },
    { q: 'What does a DataLoader do?', a: ['Serves the data in shuffled mini-batches', 'Trains the model', 'Downloads PyTorch', 'Computes gradients'], c: 0 },
    { q: 'What is the shape of nn.Linear(3, 5).weight?', a: ['(5, 3)', '(3, 5)', '(15,)', '(8,)'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '8.4', title: 'Making Deep Networks Train', tagline: 'Initialization, batch normalization, dropout and Adam: the tricks behind every deep network',
  goal: 'Explain vanishing gradients and fix them with ReLU and He initialization, implement dropout and batch normalization in NumPy, describe momentum and Adam, and choose tools that fight overfitting.',
  learn: [
    { h: 'Vanishing gradients and initialization', html: `<p>Backprop multiplies one slope per layer. Sigmoid\'s slope is at most 0.25, so after 20 sigmoid layers the gradient reaching the first layer is tiny: the <b>vanishing gradient</b> problem. ReLU\'s slope is 1 for positive inputs, which helps.</p>
      <p>The starting weights matter too. <b>He initialization</b> draws weights with standard deviation √(2 / inputs) for ReLU layers (Xavier uses √(1 / inputs) for tanh), so signals keep about the same size layer after layer.</p>${COLAB(4)}`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nfor name, std in [("too small (0.01)", 0.01), ("He init", np.sqrt(2 / 256))]:\n    h = rng.normal(size=(100, 256))\n    for layer in range(20):\n        h = np.maximum(0, h @ rng.normal(0, std, (256, 256)))\n    print(name, "-> spread after 20 layers:", h.std())' },
    { h: 'Momentum and Adam', html: `<p>Plain gradient descent zigzags in narrow valleys. <b>Momentum</b> keeps a running velocity: v = β·v + gradient, then w = w − lr·v, so steps build up in a steady direction.</p>
      <p><b>Adam</b> adds a separate step size for every parameter, based on running averages of its gradients and their squares. It is the usual first choice: <code>torch.optim.Adam(model.parameters(), lr=1e-3)</code>.</p>`,
      run: MOM('    v = beta * v + g\n    w = w - lr * v\n') },
    { h: 'Dropout, batch norm and weight decay', html: `<ul><li><b>Dropout</b> zeroes each activation with probability p during training and scales the rest by 1 / (1 − p). The network cannot rely on any one neuron. In <code>model.eval()</code> it turns off.</li>
      <li><b>Batch normalization</b> rescales each feature over the batch to mean 0 and standard deviation 1, then learns its own scale (γ) and shift (β). Deep networks train faster and more steadily with it.</li>
      <li><b>Weight decay</b> (<code>weight_decay=1e-4</code> in the optimizer) is the L2 penalty from Unit 5, and early stopping still works.</li></ul>${TORCH('model = nn.Sequential(\n    nn.Linear(20, 64), nn.BatchNorm1d(64), nn.ReLU(), nn.Dropout(0.2),\n    nn.Linear(64, 2))\nopt = torch.optim.Adam(model.parameters(), lr=1e-3, weight_decay=1e-4)')}`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nx = np.ones(10)\np = 0.5\nmask = rng.random(10) > p\nprint("train mode:", x * mask / (1 - p))\nprint("eval mode: ", x)' }
  ],
  vocab: [['vanishing gradient', 'a gradient that shrinks layer after layer until early layers stop learning', 'gradiente que se desvanece'],
    ['He initialization', 'random starting weights with std √(2 / inputs), made for ReLU', 'inicialización de He'],
    ['momentum', 'a running velocity that smooths gradient descent steps', 'momento'],
    ['Adam', 'an optimizer with momentum and a separate step size per parameter', 'Adam'],
    ['dropout', 'randomly zeroing activations during training to fight overfitting', 'dropout (abandono)'],
    ['batch normalization', 'rescaling each feature over the batch to mean 0 and std 1', 'normalización por lotes'],
    ['weight decay', 'an L2 penalty that keeps weights small', 'decaimiento de pesos']],
  frames: ['The gradient vanishes because ___.', 'I add dropout because ___.', 'Batch norm makes each feature ___.'],
  recap: 'Deep sigmoid networks suffer from vanishing gradients. ReLU and He initialization keep signals and gradients a healthy size. Momentum and Adam make the steps smarter. Dropout (off in eval mode), batch normalization, weight decay and early stopping help deep networks train well and generalize.',
  challenges: [
    { t: 'type', q: 'A gradient passes back through 3 sigmoid layers, each at its steepest slope of 0.25. By what factor has it shrunk? Give a fraction or decimal.', ans: ['1/64', '0.015625', '.015625'], ph: 'a fraction or decimal', why: '0.25³ = 1/64 = 0.015625. After 10 such layers it would be under one millionth.' },
    { t: 'mc', q: 'What does dropout do when the model is in eval mode?', a: ['Nothing: every activation passes through unchanged', 'Drops half the neurons', 'Doubles every activation', 'Stops the model from predicting'], c: 0,
      why: 'Dropout is only for training. model.eval() turns it off so predictions are steady.' },
    { t: 'code', title: 'Write dropout', q: 'Finish <code>dropout(x, p)</code> for training mode: keep each value where <code>mask</code> is True, zero the rest, and divide the kept values by (1 − p).',
      start: 'import numpy as np\n\ndef dropout(x, p, rng):\n    mask = rng.random(x.shape) > p\n    return x   # replace\n\nrng = np.random.default_rng(0)\nprint(dropout(np.ones(8), 0.5, rng))\n',
      test: 'import numpy as np\nout = dropout(np.ones(10000), 0.25, np.random.default_rng(1))\nzeros = (out == 0).mean()\nassert 0.2 < zeros < 0.3, f"About 25% of values should be 0, but {zeros:.0%} are"\nkept = out[out != 0]\nassert np.allclose(kept, 1 / 0.75), f"Kept values should be 1 / (1 - p) = {1 / 0.75:.3f}"\nassert abs(out.mean() - 1) < 0.05, "The average should stay about the same"',
      hint: 'return x * mask / (1 - p)', sol: 'import numpy as np\n\ndef dropout(x, p, rng):\n    mask = rng.random(x.shape) > p\n    return x * mask / (1 - p)\n\nrng = np.random.default_rng(0)\nprint(dropout(np.ones(8), 0.5, rng))',
      why: 'Dividing by (1 − p) keeps the average the same, so nothing needs to change at test time. This is how nn.Dropout works.' },
    { t: 'code', title: 'He initialization', q: 'Draw a (256, 128) weight matrix with He initialization: normal with mean 0 and standard deviation √(2 / n_in). Store it in <code>W</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nn_in, n_out = 256, 128\nW = rng.normal(0, 1, (n_in, n_out))   # fix the standard deviation\nprint(W.std())\n',
      test: 'import numpy as np\nassert np.shape(W) == (256, 128)\nassert abs(W.std() - np.sqrt(2 / 256)) < 0.005, f"W.std() is {W.std():.4f}. It should be about {np.sqrt(2 / 256):.4f}"',
      hint: 'W = rng.normal(0, np.sqrt(2 / n_in), (n_in, n_out))', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nn_in, n_out = 256, 128\nW = rng.normal(0, np.sqrt(2 / n_in), (n_in, n_out))\nprint(W.std())',
      why: 'With 256 inputs, std √(2/256) ≈ 0.088 keeps each layer\'s output about as spread out as its input. PyTorch calls it nn.init.kaiming_normal_.' },
    { t: 'type', q: CHK(4, 1) + 'It puts <code>torch.ones(8)</code> through <code>nn.Dropout(0.5)</code> in eval mode and prints the sum. What does it print?', ans: ['8', '8.0'], ph: 'the printed number', why: 'In eval mode dropout does nothing, so the sum of eight 1s is 8. In train mode you saw 0s and 2s instead.' },
    { t: 'mc', q: 'What does Adam add to plain gradient descent?', a: ['Momentum and a separate step size for every parameter', 'More layers', 'A bigger dataset', 'Dropout'], c: 0,
      why: 'Adam keeps running averages of each parameter\'s gradient and squared gradient and scales its step by them.' },
    { t: 'code', title: 'Batch norm on the wrong axis', q: 'Batch norm should give <b>each feature</b> (column) mean 0 and standard deviation 1 across the batch, but this code normalizes each example (row) instead. Fix the bug.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nh = 5 + 3 * rng.normal(size=(64, 3))   # 64 examples, 3 features\nout = (h - h.mean(axis=1, keepdims=True)) / h.std(axis=1, keepdims=True)\nprint(out.mean(axis=0).round(3), out.std(axis=0).round(3))\n',
      test: 'import numpy as np\nassert np.allclose(out.mean(axis=0), 0, atol=1e-9), "Each column should have mean 0. Use axis=0"\nassert np.allclose(out.std(axis=0), 1), "Each column should have std 1"',
      hint: 'Use axis=0 in both mean and std.', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nh = 5 + 3 * rng.normal(size=(64, 3))   # 64 examples, 3 features\nout = (h - h.mean(axis=0, keepdims=True)) / h.std(axis=0, keepdims=True)\nprint(out.mean(axis=0).round(3), out.std(axis=0).round(3))',
      why: 'Batch norm averages over the batch (axis 0) for each feature. The notebook\'s nn.BatchNorm1d gives the same mean 0 and std 1.' },
    { t: 'code', title: 'Momentum', q: 'Minimize f(w) = w² starting at w = 5. Replace the plain update with momentum: <code>v = beta * v + g</code>, then <code>w = w - lr * v</code>.',
      start: MOM('    w = w - lr * g     # plain gradient descent: change to momentum\n'),
      test: 'assert history[:3] == [4.0, 2.3, 0.31], f"The first three steps are {history[:3]}. With momentum they should be [4.0, 2.3, 0.31]"',
      hint: 'v = beta * v + g\n    w = w - lr * v', sol: MOM('    v = beta * v + g\n    w = w - lr * v\n'),
      why: 'Momentum races ahead (4, 2.3, 0.31) where plain descent creeps (4, 3.2, 2.56). It can overshoot and swing back, but it gets near 0 much sooner.' },
    { t: 'order', q: 'Put the steps of batch normalization for one feature in order.',
      items: ['Compute the feature\'s mean over the batch', 'Subtract the mean', 'Divide by the standard deviation', 'Scale by γ and shift by β, both learned'],
      why: 'Normalize first, then let the network choose the scale and shift that work best.' },
    { t: 'sort', q: 'What does each tool mainly do?', bins: ['Fights overfitting', 'Helps training start or speed up'],
      items: [['Dropout', 0], ['Weight decay', 0], ['He initialization', 1], ['The Adam optimizer', 1], ['Early stopping', 0], ['ReLU instead of sigmoid in a deep network', 1]],
      why: 'Dropout, weight decay and early stopping limit memorizing. Good initialization, ReLU and Adam get gradients flowing and steps working.' },
    { t: 'multi', q: 'Which help with vanishing gradients? Choose all that apply.', a: ['ReLU activations', 'He or Xavier initialization', 'Batch normalization', 'Adding more sigmoid layers'], c: [0, 1, 2],
      why: 'More sigmoid layers multiply in more slopes of at most 0.25, which makes it worse.' },
    { t: 'type', q: 'Round 1 style: a dropout layer has p = 0.2 and uses inverted scaling. By what number are the kept activations multiplied during training?', ans: ['1.25', '5/4'], ph: 'a decimal', why: '1 / (1 − 0.2) = 1 / 0.8 = 1.25.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Why do deep sigmoid networks train slowly?', a: ['Gradients shrink through every layer', 'They have too few parameters', 'Sigmoid is too fast', 'They cannot use GPUs'], c: 0 },
    { q: 'What does model.eval() do to dropout?', a: ['Turns it off', 'Doubles it', 'Sets p to 1', 'Nothing'], c: 0 },
    { q: 'What does batch norm do to each feature?', a: ['Rescales it to mean 0 and std 1 over the batch', 'Deletes it', 'Sorts it', 'Squares it'], c: 0 }
  ] } }
});
})(window.AIO);
