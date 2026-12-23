// AI Olympiad Classroom Edition · Unit 9: Computer Vision (advanced level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js and the same two halves as Unit 8: NumPy and scikit-learn challenges in the browser,
// and a Colab notebook per lesson (notebooks/unit9-lessonN.ipynb) for PyTorch, with "Colab check" answers that are fixed.
(function(AIO){

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TORCH = code => `<p style="margin:10px 0 4px;font-size:.85em;color:#64748b">PyTorch (run it in the Colab notebook)</p><pre style="margin:0 0 12px;padding:12px 14px;border-radius:10px;background:#0F1733;color:#DCE4FF;font:14px/1.5 var(--f-mono, ui-monospace, monospace);overflow-x:auto;white-space:pre">${esc(code)}</pre>`;
const NB = n => 'https://colab.research.google.com/github/kevinwellborn/cyberteaches/blob/main/academy/aiolympiad/notebooks/unit9-lesson' + n + '.ipynb';
const COLAB = n => `<p><a href="${NB(n)}" target="_blank" rel="noopener" style="display:inline-block;padding:9px 14px;border-radius:10px;background:#4D7C0F;color:#fff;font-weight:700;text-decoration:none">Open the Lesson 9.${n} notebook in Colab ↗</a></p><p style="font-size:.9em">Sign in with a Google account and run each cell with Shift + Enter. If your school blocks the link, <a href="/academy/aiolympiad/notebooks/unit9-lesson${n}.ipynb" download>download the notebook</a> and use File → Upload notebook in Colab.</p>`;
const CHK = (n, k) => `<b>Colab check.</b> In the <a href="${NB(n)}" target="_blank" rel="noopener">Lesson 9.${n} notebook</a>, run the <b>Check ${k}</b> cell. `;
const DIGITS = 'import numpy as np\nfrom sklearn.datasets import load_digits\n\ndigits = load_digits()\n';
const CONV = (inner, rng) => 'import numpy as np\n\ndef conv2d(img, k):\n    H, W = img.shape\n    n = k.shape[0]\n    out = np.zeros((H - n + 1, W - n + 1))\n' + rng + inner + '    return out\n\nimg = np.zeros((6, 6))\nimg[:, 3:] = 1.0                       # dark left, bright right\nedge = np.array([[-1, 0, 1]] * 3)\nprint(conv2d(img, edge))\n';
const LOOP = '    for i in range(out.shape[0]):\n        for j in range(out.shape[1]):\n';

AIO.lesson({
  id: '9.1', title: 'Images as Numbers', tagline: 'Pixels, channels and shapes: how a computer stores a picture, and how to prepare it for a model',
  goal: 'Describe grayscale and color images as arrays, convert between (H, W, C) and PyTorch\'s (C, H, W), scale and normalize pixel values, avoid uint8 overflow, choose safe augmentations, and classify digit images from their pixels.',
  learn: [
    { h: 'Pixels and channels', html: `<p>A <b>grayscale</b> image is a 2-D grid of brightness values. A <b>color</b> image has 3 <b>channels</b>, red, green and blue, so it is a 3-D array. Photos usually store each value as a whole number from 0 to 255 (<code>uint8</code>).</p>
      <ul><li>NumPy and image files use <b>(height, width, channels)</b>.</li><li>PyTorch uses <b>(channels, height, width)</b>, and a batch adds a first dimension: <b>(N, C, H, W)</b>.</li></ul>${COLAB(1)}`,
      run: 'import numpy as np\nimport matplotlib.pyplot as plt\n\nimg = np.zeros((7, 7))\nimg[3, 1:6] = 1      # a plus sign\nimg[1:6, 3] = 1\nprint(img.astype(int))\nplt.imshow(img, cmap="gray")\nplt.show()' },
    { h: 'A real dataset: handwritten digits', html: `<p>scikit-learn\'s <b>digits</b> are 1,797 tiny 8 × 8 grayscale images with brightness from 0 to 16. To feed them to a classic model, <b>flatten</b> each image into 64 numbers, one per pixel. A CNN (Lesson 9.3) keeps the 2-D grid instead.</p>`,
      run: DIGITS + 'import matplotlib.pyplot as plt\n\nprint(digits.images.shape, "->", digits.images.reshape(len(digits.images), -1).shape)\nfig, axes = plt.subplots(1, 6, figsize=(8, 1.6))\nfor ax, im, lab in zip(axes, digits.images, digits.target):\n    ax.imshow(im, cmap="gray"); ax.set_title(lab); ax.axis("off")\nplt.show()' },
    { h: 'Preparing images for a model', html: `<p>Networks train best on small, centered numbers, so images are <b>scaled</b> to 0–1 (divide by 255) and often <b>normalized</b> per channel: subtract a mean, divide by a standard deviation. In PyTorch, <code>transforms.ToTensor()</code> scales and reorders to (C, H, W), and <code>transforms.Normalize</code> does the rest.</p>
      <p><b>Data augmentation</b> makes new training images by flipping, cropping or rotating a little, so the model learns that a cat is still a cat when shifted. Only use changes that keep the label true.</p>${TORCH('from torchvision import transforms\nprep = transforms.Compose([\n    transforms.RandomHorizontalFlip(),\n    transforms.ToTensor(),                        # (H, W, C) 0-255 -> (C, H, W) 0-1\n    transforms.Normalize([0.5] * 3, [0.5] * 3),   # -> about -1 to 1\n])')}`,
      run: 'import numpy as np\n\nrgb = np.full((2, 2, 3), 255, dtype=np.uint8)\nrgb[0, 0] = [255, 0, 0]\nx = rgb.astype(np.float32) / 255          # scale to 0-1\nx = x.transpose(2, 0, 1)                  # (H, W, C) -> (C, H, W)\nprint(x.shape)\nprint(x[0])                               # the red channel\nprint(np.fliplr(np.arange(9).reshape(3, 3)))   # a horizontal flip' }
  ],
  vocab: [['pixel', 'one cell of an image grid', 'píxel'],
    ['channel', 'one color layer of an image, such as red', 'canal'],
    ['grayscale', 'an image with one brightness channel', 'escala de grises'],
    ['uint8', 'whole numbers from 0 to 255; how photos store pixels', 'uint8 (entero sin signo de 8 bits)'],
    ['(C, H, W)', 'PyTorch\'s order: channels, height, width', '(C, H, W)'],
    ['normalize', 'subtract a mean and divide by a standard deviation', 'normalizar'],
    ['data augmentation', 'making new training images with flips, crops and small rotations', 'aumento de datos']],
  frames: ['This image has shape ___, which means ___.', 'In PyTorch the same image has shape ___.', '___ is a safe augmentation here because ___.'],
  recap: 'Images are arrays: (H, W) for grayscale and (H, W, 3) for color, with uint8 values from 0 to 255. PyTorch wants (C, H, W), and batches are (N, C, H, W). Scale to 0–1, normalize per channel, and augment only in ways that keep the label true. Watch out for uint8 overflow. Flattening pixels lets classic models classify small images.',
  challenges: [
    { t: 'type', q: 'A color image is 32 × 32 pixels with 3 channels. How many numbers does it hold?', ans: ['3072', '3,072'], ph: 'a whole number', why: '32 × 32 × 3 = 1,024 × 3 = 3,072.' },
    { t: 'mc', q: 'In what order does PyTorch store a single image tensor?', a: ['(channels, height, width)', '(height, width, channels)', '(width, height, channels)', '(pixels, colors)'], c: 0, why: 'PyTorch puts channels first: (C, H, W). A batch adds N in front: (N, C, H, W).' },
    { t: 'code', title: 'Color to grayscale', q: 'Turn the color image <code>img</code> (shape (4, 5, 3)) into grayscale by averaging its three channels. Store the result, shape (4, 5), in <code>gray</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nimg = rng.integers(0, 256, size=(4, 5, 3))\ngray = img   # average over the channel axis\nprint(np.shape(gray))\n',
      test: 'import numpy as np\nassert np.shape(gray) == (4, 5), f"gray has shape {np.shape(gray)}. Average over axis=2"\nassert np.allclose(gray, img.mean(axis=2))',
      hint: 'gray = img.mean(axis=2)', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nimg = rng.integers(0, 256, size=(4, 5, 3))\ngray = img.mean(axis=2)\nprint(np.shape(gray))',
      why: 'The channels are the last axis (axis 2) in (H, W, C) order. Real converters weight green more than red and blue, because our eyes are most sensitive to it.' },
    { t: 'code', title: 'Channels first', q: 'Rearrange <code>img</code> from (H, W, C) to PyTorch\'s (C, H, W) with <code>transpose</code> and store it in <code>chw</code>.',
      start: 'import numpy as np\n\nimg = np.zeros((28, 32, 3))\nimg[..., 0] = 1.0           # red channel on\nchw = img   # rearrange the axes\nprint(chw.shape)\n',
      test: 'import numpy as np\nassert chw.shape == (3, 28, 32), f"chw has shape {chw.shape}. Use img.transpose(2, 0, 1)"\nassert chw[0].min() == 1.0 and chw[1].max() == 0.0, "Channel 0 should be the red channel"',
      hint: 'chw = img.transpose(2, 0, 1)', sol: 'import numpy as np\n\nimg = np.zeros((28, 32, 3))\nimg[..., 0] = 1.0           # red channel on\nchw = img.transpose(2, 0, 1)\nprint(chw.shape)',
      why: 'transpose(2, 0, 1) means: the new axis 0 is old axis 2 (channels), then height, then width. In PyTorch the same move is t.permute(2, 0, 1). A plain reshape would scramble the pixels.' },
    { t: 'type', q: CHK(1, 1) + 'Every pixel of the image is 51. After <code>transforms.ToTensor()</code>, what value does the cell print?', ans: ['0.2', '.2', '0.20'], ph: 'the printed number', why: 'ToTensor divides by 255, and 51 ÷ 255 = 0.2.' },
    { t: 'code', title: 'Brightness overflow', q: 'Adding 100 to brighten this uint8 image makes some bright pixels turn <b>dark</b>, because 200 + 100 wraps around past 255. Fix it so values stop at 255: convert to <code>int</code> first, then <code>np.clip</code> to 0–255.',
      start: 'import numpy as np\n\nimg = np.array([[10, 120], [200, 250]], dtype=np.uint8)\nbright = img + 100\nprint(bright)\n',
      test: 'import numpy as np\nassert np.array_equal(np.asarray(bright, dtype=int), [[110, 220], [255, 255]]), f"bright is {np.asarray(bright).tolist()}. It should be [[110, 220], [255, 255]]"',
      hint: 'bright = np.clip(img.astype(int) + 100, 0, 255)', sol: 'import numpy as np\n\nimg = np.array([[10, 120], [200, 250]], dtype=np.uint8)\nbright = np.clip(img.astype(int) + 100, 0, 255)\nprint(bright)',
      why: 'uint8 only holds 0 to 255, so 300 wraps to 44. Converting to a bigger type (or to float, as ToTensor does) avoids the wraparound.' },
    { t: 'code', title: 'Classify digits from pixels', q: 'Flatten every 8 × 8 digit image into a row of 64 numbers and store the result in <code>X</code>, shape (1797, 64). The code then trains logistic regression on it.',
      start: DIGITS + 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\nX = digits.images   # flatten to (1797, 64)\ny = digits.target\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nacc = LogisticRegression(max_iter=2000).fit(X_train, y_train).score(X_test, y_test)\nprint(acc)\n',
      test: 'import numpy as np\nassert np.shape(X) == (1797, 64), f"X has shape {np.shape(X)}. Use digits.images.reshape(len(digits.images), -1)"\nassert acc > 0.9, f"acc is {acc}"',
      hint: 'X = digits.images.reshape(len(digits.images), -1)', sol: DIGITS + 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\nX = digits.images.reshape(len(digits.images), -1)\ny = digits.target\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nacc = LogisticRegression(max_iter=2000).fit(X_train, y_train).score(X_test, y_test)\nprint(acc)',
      why: 'reshape with -1 lets NumPy work out the 64. Pixels alone get about 96% on these tiny digits, but flattening throws away which pixels are neighbors, which CNNs use.' },
    { t: 'mc', q: 'Why do people use data augmentation?', a: ['To give the model more varied training images so it generalizes better', 'To make the test set larger', 'To make images load faster', 'To label images automatically'], c: 0,
      why: 'Flips and crops are free new examples. They are applied to training images only.' },
    { t: 'order', q: 'Put the steps for preparing a photo for a PyTorch model in order.',
      items: ['Load the image as an array of 0–255 values', 'Convert to float and divide by 255', 'Subtract the mean and divide by the std for each channel', 'Rearrange to (C, H, W) and stack into a batch'],
      why: 'Scale, normalize, reorder, batch. ToTensor plus Normalize does the middle steps in PyTorch.' },
    { t: 'sort', q: 'For handwritten digits, is each augmentation safe, or can it change the right answer?', bins: ['Safe for digits', 'Can change the label'],
      items: [['Shift one pixel to the right', 0], ['Rotate 10 degrees', 0], ['Rotate 180 degrees', 1], ['Flip left to right', 1], ['Make it slightly brighter', 0]],
      why: 'A 6 rotated 180° looks like a 9, and flipped digits are not real digits. For photos of cats, a left-right flip would be fine.' },
    { t: 'multi', q: 'Which are true? Choose all that apply.', a: ['A batch of images in PyTorch has shape (N, C, H, W)', 'A grayscale image has 1 channel', 'uint8 pixel values can go up to 1,000', 'Flattening a 28 × 28 image gives 784 numbers'], c: [0, 1, 3],
      why: 'uint8 stops at 255. 28 × 28 = 784.' },
    { t: 'type', q: 'Round 1 style: what is the PyTorch shape of a batch of 16 grayscale images that are 28 × 28 pixels? Write it like (1, 2, 3, 4).', ans: ['(16, 1, 28, 28)', 're:^(torch\\.Size\\(\\[)?\\(?16, ?1, ?28, ?28\\)?(\\]\\))?$'], ph: '(N, C, H, W)', why: 'N = 16, C = 1 for grayscale, then H = 28 and W = 28.' }
  ],
  teacher: { classwork: { D: [
    { q: 'How many channels does a color photo have?', a: ['3', '1', '255', '8'], c: 0 },
    { q: 'What does ToTensor do to a pixel value of 255?', a: ['Turns it into 1.0', 'Keeps it at 255', 'Turns it into 0', 'Deletes it'], c: 0 },
    { q: 'Which augmentation is unsafe for digits?', a: ['Rotating 180 degrees', 'Shifting one pixel', 'A small rotation', 'Slightly changing brightness'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '9.2', title: 'Convolutions', tagline: 'Slide a small filter across an image: edges, padding, stride and pooling',
  goal: 'Compute a convolution by hand and in NumPy, explain how filters detect edges, find output sizes with padding and stride, apply max pooling, and count a convolution layer\'s parameters.',
  learn: [
    { h: 'A filter slides across the image', html: `<p>A <b>convolution</b> slides a small grid of weights, the <b>kernel</b> or <b>filter</b>, across the image. At each position it multiplies the kernel by the patch under it and adds everything up. The results form a new image called a <b>feature map</b>.</p>
      <p>Because the same small kernel is reused everywhere (<b>weight sharing</b>), it finds a pattern wherever it appears, with very few parameters.</p>${COLAB(2)}`,
      run: CONV('            out[i, j] = (img[i:i + n, j:j + n] * k).sum()\n', LOOP) },
    { h: 'What filters see', html: `<p>The kernel above, with −1s on the left and +1s on the right, is a <b>vertical edge detector</b>: it gives 0 on flat areas and a big number where brightness jumps from left to right. A kernel of all 1/9s <b>blurs</b>. In a CNN, nobody designs the kernels: the network learns them from data, and the first layer usually ends up with edge and color detectors.</p>${TORCH('import torch.nn.functional as F\nkernel = torch.tensor([[-1.0, 0.0, 1.0]] * 3).reshape(1, 1, 3, 3)\nout = F.conv2d(img, kernel)      # img has shape (1, 1, 6, 6)')}`,
      run: 'import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.signal import correlate2d\nfrom sklearn.datasets import load_digits\n\nimg = load_digits().images[0]\nedge = np.array([[-1, 0, 1]] * 3)\nblur = np.ones((3, 3)) / 9\nfig, axes = plt.subplots(1, 3, figsize=(7, 2.4))\nfor ax, im, name in zip(axes, [img, correlate2d(img, edge, mode="valid"), correlate2d(img, blur, mode="valid")], ["digit", "vertical edges", "blur"]):\n    ax.imshow(im, cmap="gray"); ax.set_title(name); ax.axis("off")\nplt.show()' },
    { h: 'Padding, stride and pooling', html: `<p>An n × n image and a k × k kernel give an (n − k + 1) × (n − k + 1) output. <b>Padding</b> p adds a border of zeros, and <b>stride</b> s jumps s pixels at a time. The general rule:</p>
      <p style="text-align:center"><b>output = ⌊(n + 2p − k) / s⌋ + 1</b></p>
      <p>A layer with C<sub>in</sub> input channels, C<sub>out</sub> filters and k × k kernels has <b>k·k·C<sub>in</sub>·C<sub>out</sub> + C<sub>out</sub></b> parameters. <b>Max pooling</b> keeps the largest value in each window (usually 2 × 2), halving the size and adding a little tolerance to shifts.</p>`,
      run: 'import numpy as np\n\ndef out_size(n, k, p=0, s=1):\n    return (n + 2 * p - k) // s + 1\n\nprint(out_size(28, 3), out_size(28, 3, p=1), out_size(32, 3, p=1, s=2))\nx = np.arange(16).reshape(4, 4)\nprint(x)\nprint(x.reshape(2, 2, 2, 2).max(axis=(1, 3)))   # 2 x 2 max pooling' }
  ],
  vocab: [['convolution', 'sliding a kernel across an image, multiplying and adding at each spot', 'convolución'],
    ['kernel (filter)', 'the small grid of weights that slides across the image', 'kernel (filtro)'],
    ['feature map', 'the output image of one filter', 'mapa de características'],
    ['padding', 'a border of zeros added around the image', 'relleno (padding)'],
    ['stride', 'how many pixels the kernel jumps each step', 'paso (stride)'],
    ['max pooling', 'keeping the largest value in each small window', 'max pooling (agrupación máxima)'],
    ['weight sharing', 'reusing the same kernel at every position', 'pesos compartidos']],
  frames: ['At this position the output is ___ because ___.', 'With padding ___ and stride ___, the output is ___ wide.', 'This kernel detects ___.'],
  recap: 'A convolution slides a kernel across the image, multiplying and summing, to make a feature map. Output size = ⌊(n + 2p − k) / s⌋ + 1. Edge kernels light up where brightness changes. A conv layer has k·k·C_in·C_out + C_out parameters, far fewer than a dense layer, because the kernel is shared. Max pooling keeps the biggest value in each window.',
  challenges: [
    { t: 'type', q: 'A 3 × 3 patch [[1, 2, 1], [2, 5, 2], [1, 2, 1]] meets the kernel [[0, 1, 0], [1, −4, 1], [0, 1, 0]]. Multiply matching numbers and add. What is the output?', ans: ['-12', '−12'], ph: 'a number', why: 'The four 1s in the kernel sit on 2, 2, 2 and 2 (sum 8), and −4 sits on 5 (−20). 8 − 20 = −12.' },
    { t: 'mc', q: 'A 28 × 28 image goes through a 3 × 3 convolution with no padding and stride 1. What size is the output?', a: ['26 × 26', '28 × 28', '25 × 25', '9 × 9'], c: 0, why: '28 − 3 + 1 = 26. The kernel can only sit where it fits completely.' },
    { t: 'code', title: 'Write a convolution', q: 'Finish <code>conv2d</code>: each output <code>out[i, j]</code> is the sum of the n × n patch starting at (i, j) times the kernel. Use <code>img[i:i + n, j:j + n]</code>.',
      start: CONV('            out[i, j] = 0   # replace\n', LOOP),
      test: 'import numpy as np\nr = conv2d(img, edge)\nassert r.shape == (4, 4)\nassert np.array_equal(r[0], [0, 3, 3, 0]), f"The first row is {r[0].tolist()}. It should be [0, 3, 3, 0]"\nk2 = np.array([[1, 2], [3, 4]])\nt = np.arange(9.0).reshape(3, 3)\nassert np.array_equal(conv2d(t, k2), [[27, 37], [57, 67]]), "Check it on another image and kernel"',
      hint: 'out[i, j] = (img[i:i + n, j:j + n] * k).sum()', sol: CONV('            out[i, j] = (img[i:i + n, j:j + n] * k).sum()\n', LOOP),
      why: 'The output is 0 on the flat dark and bright parts and 3 where the edge is. (Deep learning "convolution" does not flip the kernel; mathematicians call this cross-correlation.)' },
    { t: 'code', title: 'Max pooling', q: 'Finish <code>max_pool</code> so it keeps the largest value in each 2 × 2 block. The reshape is done for you; take the max over axes 1 and 3.',
      start: 'import numpy as np\n\ndef max_pool(x):\n    H, W = x.shape\n    blocks = x.reshape(H // 2, 2, W // 2, 2)\n    return blocks   # take the max over axes 1 and 3\n\nx = np.array([[1, 3, 2, 0],\n              [4, 2, 1, 5],\n              [0, 1, 7, 2],\n              [6, 2, 3, 4]])\nprint(max_pool(x))\n',
      test: 'import numpy as np\nr = max_pool(x)\nassert np.shape(r) == (2, 2), f"The result has shape {np.shape(r)}. Use blocks.max(axis=(1, 3))"\nassert np.array_equal(r, [[4, 5], [6, 7]])',
      hint: 'return blocks.max(axis=(1, 3))', sol: 'import numpy as np\n\ndef max_pool(x):\n    H, W = x.shape\n    blocks = x.reshape(H // 2, 2, W // 2, 2)\n    return blocks.max(axis=(1, 3))\n\nx = np.array([[1, 3, 2, 0],\n              [4, 2, 1, 5],\n              [0, 1, 7, 2],\n              [6, 2, 3, 4]])\nprint(max_pool(x))',
      why: 'Each 2 × 2 block becomes its biggest value: 4, 5, 6 and 7. Pooling has no weights to learn.' },
    { t: 'type', q: CHK(2, 2) + 'It runs a 32 × 32 image through <code>nn.Conv2d(3, 8, kernel_size=3, padding=1, stride=2)</code> and prints the output width. What does it print?', ans: ['16'], ph: 'the printed number', why: '⌊(32 + 2 − 3) / 2⌋ + 1 = ⌊15.5⌋ + 1 = 16.' },
    { t: 'code', title: 'The missing row', q: 'This convolution should give a 4 × 4 output for a 6 × 6 image and a 3 × 3 kernel, but it gives 3 × 3. Fix the size of <code>out</code> so the kernel visits every position where it fits.',
      start: CONV('            out[i, j] = (img[i:i + n, j:j + n] * k).sum()\n', LOOP).replace('out = np.zeros((H - n + 1, W - n + 1))', 'out = np.zeros((H - n, W - n))'),
      test: 'import numpy as np\nr = conv2d(img, edge)\nassert r.shape == (4, 4), f"The output is {r.shape}. A 6 x 6 image with a 3 x 3 kernel gives 6 - 3 + 1 = 4"\nassert np.array_equal(r[:, 3], [0, 0, 0, 0])',
      hint: 'The output size is H - n + 1, not H - n.', sol: CONV('            out[i, j] = (img[i:i + n, j:j + n] * k).sum()\n', LOOP),
      why: 'Positions 0 to H − n are all valid starts, and that is H − n + 1 of them. Off-by-one errors like this are the most common convolution bug.' },
    { t: 'type', q: CHK(2, 1) + 'It counts the parameters of <code>nn.Conv2d(3, 16, kernel_size=3)</code>. What does it print?', ans: ['448'], ph: 'the printed number', why: '3 × 3 × 3 × 16 = 432 weights plus 16 biases = 448.' },
    { t: 'mc', q: 'What does 2 × 2 max pooling do to a 16 × 16 feature map?', a: ['Keeps the biggest value in each 2 × 2 block, giving 8 × 8', 'Averages all 256 values into one', 'Doubles it to 32 × 32', 'Removes every negative number'], c: 0,
      why: 'Pooling halves the height and width and keeps the strongest response in each block.' },
    { t: 'order', q: 'Put the steps for computing a convolution\'s output in order.',
      items: ['Place the kernel over a patch of the image', 'Multiply each kernel weight by the pixel under it', 'Add up the products (and the bias)', 'Slide the kernel by the stride and repeat'],
      why: 'Place, multiply, add, slide, until the kernel has visited every position.' },
    { t: 'sort', q: 'Does each 3 × 3 kernel mainly blur or detect edges?', bins: ['Blur', 'Detect edges'],
      items: [['Every entry 1/9', 0], ['Rows of [−1, 0, 1]', 1], ['[[0, 1, 0], [1, −4, 1], [0, 1, 0]]', 1], ['[[1, 2, 1], [2, 4, 2], [1, 2, 1]] ÷ 16', 0], ['Columns of [−1, 0, 1] (top to bottom)', 1]],
      why: 'Kernels whose entries are all positive average neighbors (blur). Kernels that add to 0, with positive and negative parts, respond to changes (edges).' },
    { t: 'multi', q: 'Why do image models use convolutions instead of only fully connected layers? Choose all that apply.', a: ['Far fewer parameters, because each kernel is shared', 'A pattern is found wherever it appears in the image', 'They use each pixel\'s neighbors', 'They need no training'], c: [0, 1, 2],
      why: 'Convolution kernels are learned just like other weights.' },
    { t: 'type', q: 'Round 1 style: a 64 × 64 image goes through a 3 × 3 convolution with padding 1 and stride 2. What is the output width? Use ⌊(n + 2p − k) / s⌋ + 1.', ans: ['32'], ph: 'a whole number', why: '⌊(64 + 2 − 3) / 2⌋ + 1 = ⌊31.5⌋ + 1 = 32.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What size is the output of a 10 × 10 image and a 3 × 3 kernel, no padding, stride 1?', a: ['8 × 8', '10 × 10', '7 × 7', '3 × 3'], c: 0 },
    { q: 'How many parameters does nn.Conv2d(1, 4, kernel_size=3) have?', a: ['40', '36', '13', '4'], c: 0 },
    { q: 'What does padding do?', a: ['Adds a border of zeros so the output can stay the same size', 'Removes the edges', 'Doubles the stride', 'Blurs the image'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '9.3', title: 'Convolutional Networks', tagline: 'Stack convolutions, ReLU and pooling into a CNN, track every shape, and train it on digits',
  goal: 'Describe the conv → ReLU → pool pattern of a CNN, track tensor shapes through every layer, count parameters, fix flatten-size errors, and train a CNN in PyTorch.',
  learn: [
    { h: 'The shape of a CNN', html: `<p>A <b>convolutional neural network</b> (CNN) repeats a simple block: <b>convolution → ReLU → pooling</b>. Each block makes the feature maps smaller and usually adds channels. Early layers find edges, later layers combine them into shapes and parts. At the end, <b>Flatten</b> turns the maps into one long vector for a <b>Linear</b> layer that picks the class.</p>${COLAB(3)}${TORCH('model = nn.Sequential(\n    nn.Conv2d(1, 8, kernel_size=3, padding=1), nn.ReLU(), nn.MaxPool2d(2),   # 8x8 -> 4x4\n    nn.Conv2d(8, 16, kernel_size=3, padding=1), nn.ReLU(), nn.MaxPool2d(2),  # 4x4 -> 2x2\n    nn.Flatten(),                                                            # 16*2*2 = 64\n    nn.Linear(16 * 2 * 2, 10))')}`,
      run: 'def out_size(n, k, p=0, s=1):\n    return (n + 2 * p - k) // s + 1\n\nC, H = 1, 8                       # one 8 x 8 digit\nfor name, c_out in [("conv1", 8), ("conv2", 16)]:\n    C, H = c_out, out_size(H, 3, p=1)\n    print(name, (C, H, H))\n    H = H // 2\n    print("  pool", (C, H, H))\nprint("flatten ->", C * H * H)' },
    { h: 'Counting parameters', html: `<p>Each <b>Conv2d</b> has k·k·C<sub>in</sub>·C<sub>out</sub> + C<sub>out</sub> parameters, each <b>Linear</b> has in·out + out, and ReLU, pooling and Flatten have none. A CNN gets strong results with far fewer parameters than a fully connected network on the same image, because kernels are shared.</p>`,
      run: 'conv1 = 3 * 3 * 1 * 8 + 8\nconv2 = 3 * 3 * 8 * 16 + 16\nfc = 64 * 10 + 10\nprint("CNN:", conv1, "+", conv2, "+", fc, "=", conv1 + conv2 + fc)\nprint("one dense layer, 28x28 image -> 784 units:", 784 * 784 + 784)' },
    { h: 'Training a CNN', html: `<p>Training is the same loop as Unit 8: the only change is the model and the input shape (N, C, H, W). The notebook trains the CNN above on the 8 × 8 digits and reaches about 98% test accuracy in a few seconds. Afterwards it draws the 8 kernels the first layer learned.</p>
      <p>A useful trick for bigger images is <b>global average pooling</b>: average each feature map down to one number, so the classifier gets one value per channel no matter the image size.</p>`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nfeats = rng.normal(size=(5, 16, 7, 7))      # 5 images, 16 feature maps of 7 x 7\npooled = feats.mean(axis=(2, 3))\nprint(feats.shape, "->", pooled.shape)' }
  ],
  vocab: [['CNN', 'a convolutional neural network: conv, ReLU and pooling blocks, then a classifier', 'red neuronal convolucional'],
    ['Conv2d', 'PyTorch\'s 2-D convolution layer', 'Conv2d'],
    ['MaxPool2d', 'PyTorch\'s max pooling layer', 'MaxPool2d'],
    ['Flatten', 'turns feature maps into one long vector', 'Flatten (aplanar)'],
    ['global average pooling', 'averaging each feature map down to one number', 'agrupación promedio global'],
    ['receptive field', 'the part of the input image a neuron can see', 'campo receptivo']],
  frames: ['After this layer the shape is ___ because ___.', 'This layer has ___ parameters.', 'The Linear layer needs ___ inputs because ___.'],
  recap: 'A CNN repeats conv → ReLU → pool, shrinking the maps and adding channels, then flattens into a Linear classifier. Track the shape after every layer: the Linear layer\'s input size must equal channels × height × width after the last pool. Conv layers have k·k·C_in·C_out + C_out parameters; ReLU, pooling and Flatten have none.',
  challenges: [
    { t: 'type', q: 'How many parameters does <code>nn.Conv2d(1, 8, kernel_size=3)</code> have?', ans: ['80'], ph: 'a whole number', why: '3 × 3 × 1 × 8 = 72 weights plus 8 biases = 80.' },
    { t: 'mc', q: 'Why does a CNN need a Flatten layer before its final Linear layer?', a: ['Linear expects a vector per example, not (C, H, W) maps', 'Flatten makes the image sharper', 'Flatten adds parameters', 'It removes the batch dimension'], c: 0,
      why: 'Flatten turns (N, C, H, W) into (N, C·H·W). It keeps the batch dimension.' },
    { t: 'code', title: 'Output size formula', q: 'Finish <code>out_size(n, k, p, s)</code> so it returns ⌊(n + 2p − k) / s⌋ + 1. Use <code>//</code> for floor division.',
      start: 'def out_size(n, k, p=0, s=1):\n    return n   # replace\n\nprint(out_size(28, 3), out_size(32, 3, p=1, s=2))\n',
      test: 'assert out_size(28, 3) == 26, f"out_size(28, 3) is {out_size(28, 3)}, not 26"\nassert out_size(28, 3, p=1) == 28\nassert out_size(32, 3, p=1, s=2) == 16\nassert out_size(64, 7, p=3, s=2) == 32\nassert out_size(8, 2, s=2) == 4, "A 2 x 2 pool with stride 2 is the same formula"',
      hint: 'return (n + 2 * p - k) // s + 1', sol: 'def out_size(n, k, p=0, s=1):\n    return (n + 2 * p - k) // s + 1\n\nprint(out_size(28, 3), out_size(32, 3, p=1, s=2))',
      why: 'The same formula covers pooling (k = 2, s = 2). ResNet\'s first layer is out_size(224, 7, p=3, s=2) = 112.' },
    { t: 'code', title: 'Track the shapes', q: 'Follow a 28 × 28 grayscale image through the layers in <code>layers</code>. Convolutions are done for you; add the pooling case (k = 2, s = 2, channels unchanged). Store the final flattened size in <code>flat</code>.',
      start: 'def out_size(n, k, p=0, s=1):\n    return (n + 2 * p - k) // s + 1\n\nlayers = [("conv", 3, 1, 16), ("pool",), ("conv", 3, 1, 32), ("pool",)]\nC, H = 1, 28\nfor layer in layers:\n    if layer[0] == "conv":\n        _, k, p, C = layer\n        H = out_size(H, k, p)\n    else:\n        pass   # pooling: update H\n    print(layer[0], (C, H, H))\nflat = C * H * H\nprint("flatten:", flat)\n',
      test: 'assert H == 7, f"The final size is {H} x {H}. Each 2 x 2 pool should halve it: 28 -> 14 -> 7"\nassert flat == 32 * 7 * 7',
      hint: 'H = out_size(H, 2, s=2)  (or H = H // 2)', sol: 'def out_size(n, k, p=0, s=1):\n    return (n + 2 * p - k) // s + 1\n\nlayers = [("conv", 3, 1, 16), ("pool",), ("conv", 3, 1, 32), ("pool",)]\nC, H = 1, 28\nfor layer in layers:\n    if layer[0] == "conv":\n        _, k, p, C = layer\n        H = out_size(H, k, p)\n    else:\n        H = out_size(H, 2, s=2)\n    print(layer[0], (C, H, H))\nflat = C * H * H\nprint("flatten:", flat)',
      why: 'Padding-1 convolutions keep 28, and each pool halves it: 28 → 14 → 7. With 32 channels, the Linear layer needs 32 × 7 × 7 = 1,568 inputs. This is the classic MNIST CNN.' },
    { t: 'type', q: CHK(3, 1) + 'It counts the parameters of the digits CNN. What does it print?', ans: ['1898', '1,898'], ph: 'the printed number', why: 'conv1: 9 × 1 × 8 + 8 = 80; conv2: 9 × 8 × 16 + 16 = 1,168; linear: 64 × 10 + 10 = 650. Total 1,898.' },
    { t: 'code', title: 'Flatten size mismatch', q: 'After two poolings, each of the 5 images has 16 feature maps of 2 × 2, but the Linear weights were made for 16 × 8 × 8 inputs, so the multiply crashes. Fix the shape of <code>W</code>.',
      start: 'import numpy as np\n\nfeats = np.ones((5, 16, 2, 2))          # (N, C, H, W) after the last pool\nflat = feats.reshape(len(feats), -1)\nW = np.zeros((16 * 8 * 8, 10))\nout = flat @ W\nprint(out.shape)\n',
      test: 'assert W.shape == (64, 10), f"W has shape {W.shape}"\nassert out.shape == (5, 10)',
      hint: 'W = np.zeros((16 * 2 * 2, 10))', sol: 'import numpy as np\n\nfeats = np.ones((5, 16, 2, 2))          # (N, C, H, W) after the last pool\nflat = feats.reshape(len(feats), -1)\nW = np.zeros((16 * 2 * 2, 10))\nout = flat @ W\nprint(out.shape)',
      why: 'In PyTorch this is the famous "mat1 and mat2 shapes cannot be multiplied" error. Print the shape right before Flatten and use C × H × W.' },
    { t: 'code', title: 'Global average pooling', q: 'Average each 7 × 7 feature map down to one number. <code>feats</code> has shape (N, C, H, W); store the result, shape (N, C), in <code>pooled</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nfeats = rng.normal(size=(5, 16, 7, 7))\npooled = feats   # average over height and width\nprint(np.shape(pooled))\n',
      test: 'import numpy as np\nassert np.shape(pooled) == (5, 16), f"pooled has shape {np.shape(pooled)}. Average over axis=(2, 3)"\nassert np.allclose(pooled, feats.mean(axis=(2, 3)))',
      hint: 'pooled = feats.mean(axis=(2, 3))', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nfeats = rng.normal(size=(5, 16, 7, 7))\npooled = feats.mean(axis=(2, 3))\nprint(np.shape(pooled))',
      why: 'ResNet ends this way (nn.AdaptiveAvgPool2d(1)), which is why its last layer always gets 512 numbers, whatever the image size.' },
    { t: 'type', q: CHK(3, 2) + 'It trains the CNN for 15 epochs and prints the test accuracy. What does it print? (Any value from 0.90 to 1.0 counts.)', ans: ['re:^(0?\\.9\\d*|1(\\.0*)?)$'], ph: 'the printed accuracy', why: 'The small CNN gets about 98% on the digits. If yours is lower, run every cell in order from the top.' },
    { t: 'order', q: 'Put the layers of a basic CNN block and classifier in order.',
      items: ['nn.Conv2d', 'nn.ReLU', 'nn.MaxPool2d', 'nn.Flatten', 'nn.Linear'],
      why: 'Convolve, activate, pool; then flatten and classify. Real CNNs repeat the first three several times.' },
    { t: 'sort', q: 'Does each layer have parameters to learn?', bins: ['Has parameters', 'No parameters'],
      items: [['nn.Conv2d', 0], ['nn.ReLU', 1], ['nn.MaxPool2d', 1], ['nn.Linear', 0], ['nn.Flatten', 1], ['nn.BatchNorm2d', 0]],
      why: 'Conv, Linear and BatchNorm (its scale and shift) learn. ReLU, pooling and Flatten are fixed operations.' },
    { t: 'multi', q: 'As you go deeper into a typical CNN, which usually happen? Choose all that apply.', a: ['The feature maps get smaller', 'The number of channels grows', 'Layers respond to bigger, more complex patterns', 'Each neuron sees only a single pixel'], c: [0, 1, 2],
      why: 'Each layer sees a larger part of the image (its receptive field grows), so deep layers detect parts and objects, not single pixels.' },
    { t: 'type', q: 'Round 1 style: how many parameters does <code>nn.Conv2d(16, 32, kernel_size=3)</code> have?', ans: ['4640', '4,640'], ph: 'a whole number', why: '3 × 3 × 16 × 32 = 4,608 weights plus 32 biases = 4,640.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Which layer has no parameters?', a: ['nn.MaxPool2d', 'nn.Conv2d', 'nn.Linear', 'nn.BatchNorm2d'], c: 0 },
    { q: 'A 16 × 16 map goes through 2 × 2 max pooling. What size comes out?', a: ['8 × 8', '16 × 16', '14 × 14', '4 × 4'], c: 0 },
    { q: 'After the last pool the shape is (N, 32, 4, 4). How many inputs does the Linear layer need?', a: ['512', '128', '32', '16'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '9.4', title: 'Transfer Learning', tagline: 'Start from a network trained on millions of images and retrain only what you need',
  goal: 'Explain transfer learning and pretrained models, freeze a backbone and replace its head, decide when to fine-tune, preprocess images the way a pretrained model expects, and measure top-k accuracy.',
  learn: [
    { h: 'Standing on the shoulders of ImageNet', html: `<p>Training a big CNN from scratch takes millions of labeled images. <b>Transfer learning</b> skips that: start from a model <b>pretrained</b> on <b>ImageNet</b> (1.2 million photos in 1,000 classes), keep its feature-finding layers (the <b>backbone</b>), and replace only the final layer (the <b>head</b>) with one for your classes.</p>
      <p>The early layers detect edges, textures and shapes that are useful for almost any photo, so a few hundred of your own images can be enough.</p>${COLAB(4)}${TORCH('from torchvision import models\nmodel = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)\nfor p in model.parameters():\n    p.requires_grad = False          # freeze the backbone\nmodel.fc = nn.Linear(512, 5)         # new head for 5 classes\nopt = torch.optim.Adam(model.fc.parameters(), lr=1e-3)')}`,
      run: 'resnet18 = 11_689_512                 # all parameters\nold_head = 512 * 1000 + 1000          # 1,000 ImageNet classes\nnew_head = 512 * 5 + 5                # our 5 classes\nprint("train everything:", resnet18 - old_head + new_head)\nprint("train only the new head:", new_head)' },
    { h: 'Freeze or fine-tune?', html: `<ul><li><b>Feature extraction:</b> freeze the whole backbone and train only the new head. Best with little data, and fast.</li>
      <li><b>Fine-tuning:</b> also unfreeze some or all backbone layers and train them with a small learning rate. Better when you have more data, or when your images look very different from everyday photos (X-rays, satellite images).</li></ul>
      <p>Either way, preprocess your images <b>exactly</b> as the model was trained: the same size (usually 224 × 224) and the same per-channel normalization (ImageNet mean [0.485, 0.456, 0.406] and std [0.229, 0.224, 0.225]).</p>`,
      run: 'import numpy as np\n\nmean = np.array([0.485, 0.456, 0.406])\nstd = np.array([0.229, 0.224, 0.225])\npixel = np.array([0.5, 0.5, 0.5])        # a mid-gray pixel, already scaled to 0-1\nprint("normalized:", ((pixel - mean) / std).round(3))' },
    { h: 'Top-k accuracy', html: `<p>With 1,000 classes, some mistakes are reasonable (two dog breeds). <b>Top-5 accuracy</b> counts a prediction as right if the true class is among the model\'s 5 highest scores. Papers report top-1 and top-5. A <b>confusion matrix</b> shows which classes get mixed up.</p>`,
      run: 'import numpy as np\n\nscores = np.array([[0.1, 0.5, 0.3, 0.1],\n                   [0.6, 0.1, 0.2, 0.1],\n                   [0.2, 0.2, 0.1, 0.5]])\ny = np.array([2, 0, 1])\ntop2 = np.argsort(scores, axis=1)[:, -2:]      # the 2 best classes per row\nprint(top2)\nprint("top-1:", (scores.argmax(axis=1) == y).mean(), " top-2:", np.mean([y[i] in top2[i] for i in range(3)]))' }
  ],
  vocab: [['transfer learning', 'reusing a model trained on one task for another', 'aprendizaje por transferencia'],
    ['pretrained', 'already trained on a big dataset', 'preentrenado'],
    ['ImageNet', 'a dataset of 1.2 million photos in 1,000 classes', 'ImageNet'],
    ['backbone', 'the feature-finding layers of a network', 'red base (backbone)'],
    ['head', 'the final layers that make the prediction', 'cabeza'],
    ['fine-tuning', 'continuing to train pretrained layers on new data', 'ajuste fino'],
    ['top-5 accuracy', 'right if the true class is among the 5 highest scores', 'exactitud top-5']],
  frames: ['I would freeze the backbone because ___.', 'The new head has ___ parameters.', 'I must normalize with ___ because ___.'],
  recap: 'Transfer learning reuses a backbone pretrained on ImageNet and swaps in a new head. With little data, freeze the backbone and train only the head; with more data or unusual images, fine-tune with a small learning rate. Preprocess exactly as in pretraining. Top-5 accuracy counts a hit if the true class is among the 5 best scores.',
  challenges: [
    { t: 'mc', q: 'What is transfer learning?', a: ['Reusing a model trained on one task as the starting point for another', 'Copying another student\'s model', 'Moving a model from CPU to GPU', 'Training two models at the same time'], c: 0,
      why: 'A pretrained backbone already knows edges, textures and shapes, so the new task needs far less data.' },
    { t: 'type', q: 'ResNet-18\'s last layer gets 512 numbers. How many parameters does a new head <code>nn.Linear(512, 5)</code> have?', ans: ['2565', '2,565'], ph: 'a whole number', why: '512 × 5 = 2,560 weights plus 5 biases = 2,565.' },
    { t: 'code', title: 'Top-3 accuracy', q: 'Store the top-3 accuracy in <code>top3</code>: the fraction of rows whose true class <code>y</code> is among that row\'s 3 highest scores. <code>best3</code> is computed for you.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nscores = rng.random((200, 10))\ny = rng.integers(0, 10, 200)\nbest3 = np.argsort(scores, axis=1)[:, -3:]\ntop3 = 0   # fraction of rows where y[i] is in best3[i]\nprint(top3)\n',
      test: 'import numpy as np\nexpect = np.mean([y[i] in best3[i] for i in range(len(y))])\nassert abs(top3 - expect) < 1e-12, f"top3 is {top3}. Check (best3 == y[:, None]).any(axis=1).mean()"\nassert abs(top3 - (np.argsort(scores, axis=1)[:, -3:] == y[:, None]).any(axis=1).mean()) < 1e-12',
      hint: 'top3 = (best3 == y[:, None]).any(axis=1).mean()', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nscores = rng.random((200, 10))\ny = rng.integers(0, 10, 200)\nbest3 = np.argsort(scores, axis=1)[:, -3:]\ntop3 = (best3 == y[:, None]).any(axis=1).mean()\nprint(top3)',
      why: 'These scores are random, so top-3 lands near 3 out of 10 = 0.3. A real model should beat that by a lot.' },
    { t: 'code', title: 'Normalize like ImageNet', q: 'Normalize the image <code>img</code> (shape (H, W, 3), values 0–1) with the ImageNet <code>mean</code> and <code>std</code> per channel, then move channels first. Store the (3, H, W) result in <code>x</code>.',
      start: 'import numpy as np\n\nrng = np.random.default_rng(0)\nimg = rng.random((4, 6, 3))\nmean = np.array([0.485, 0.456, 0.406])\nstd = np.array([0.229, 0.224, 0.225])\nx = img   # normalize, then transpose to (3, H, W)\nprint(np.shape(x))\n',
      test: 'import numpy as np\nassert np.shape(x) == (3, 4, 6), f"x has shape {np.shape(x)}. Transpose with (2, 0, 1) after normalizing"\nassert np.allclose(x, ((img - mean) / std).transpose(2, 0, 1)), "Subtract mean and divide by std; broadcasting lines them up with the last axis"',
      hint: 'x = ((img - mean) / std).transpose(2, 0, 1)', sol: 'import numpy as np\n\nrng = np.random.default_rng(0)\nimg = rng.random((4, 6, 3))\nmean = np.array([0.485, 0.456, 0.406])\nstd = np.array([0.229, 0.224, 0.225])\nx = ((img - mean) / std).transpose(2, 0, 1)\nprint(np.shape(x))',
      why: 'Normalizing while channels are last lets broadcasting match the 3 means to the 3 channels. The pretrained weights expect exactly this input.' },
    { t: 'type', q: CHK(4, 1) + 'After freezing ResNet-18 and replacing its head with <code>nn.Linear(512, 5)</code>, it counts the trainable parameters. What does it print?', ans: ['2565', '2,565'], ph: 'the printed number', why: 'Only the new head trains: 2,565 of about 11 million parameters.' },
    { t: 'code', title: 'The frozen backbone keeps changing', q: 'Only the head should train, but this update loop changes the backbone and leaves the head alone. Fix the condition.',
      start: 'import numpy as np\n\nparams = {"backbone": np.ones(4), "head": np.ones(2)}\ngrads = {"backbone": np.full(4, 0.5), "head": np.full(2, 0.5)}\nfrozen = {"backbone"}\nlr = 0.1\nfor name in params:\n    if name in frozen:\n        params[name] = params[name] - lr * grads[name]\nprint(params)\n',
      test: 'import numpy as np\nassert np.allclose(params["backbone"], 1), "The frozen backbone should not change"\nassert np.allclose(params["head"], 0.95), "The head should be updated"',
      hint: 'Update only names that are not in frozen: if name not in frozen:', sol: 'import numpy as np\n\nparams = {"backbone": np.ones(4), "head": np.ones(2)}\ngrads = {"backbone": np.full(4, 0.5), "head": np.full(2, 0.5)}\nfrozen = {"backbone"}\nlr = 0.1\nfor name in params:\n    if name not in frozen:\n        params[name] = params[name] - lr * grads[name]\nprint(params)',
      why: 'In PyTorch, requires_grad = False plays the role of the frozen set, and passing only model.fc.parameters() to the optimizer makes doubly sure.' },
    { t: 'mc', q: 'You have 300 labeled photos of 4 kinds of leaves. What is the best first plan?', a: ['Freeze a pretrained backbone and train a new head', 'Train a big CNN from scratch', 'Fine-tune every layer with a large learning rate', 'Use a model with no pretraining and more epochs'], c: 0,
      why: 'With little data, a frozen pretrained backbone gives strong features and little risk of overfitting.' },
    { t: 'type', q: CHK(4, 2) + 'It prints how many parameters ResNet-18 has, in millions, rounded to one decimal. What does it print?', ans: ['11.7'], ph: 'the printed number', why: 'ResNet-18 has 11,689,512 parameters, about 11.7 million, and it is one of the smaller ImageNet models.' },
    { t: 'order', q: 'Put the steps of transfer learning in order.',
      items: ['Load a model pretrained on ImageNet', 'Freeze the backbone (requires_grad = False)', 'Replace the final layer with one for your classes', 'Train the new layer on your images'],
      why: 'Load, freeze, replace, train. Freezing first means the new head, created afterwards, still trains.' },
    { t: 'sort', q: 'Freeze the backbone, or fine-tune the whole network?', bins: ['Freeze the backbone', 'Fine-tune everything'],
      items: [['200 photos of 3 kinds of leaves', 0], ['1 million labeled street photos', 1], ['50,000 labeled X-ray images', 1], ['100 photos of your pets', 0]],
      why: 'Little data: freeze. Lots of data, or images very unlike everyday photos: fine-tune with a small learning rate.' },
    { t: 'multi', q: 'When you use a pretrained ImageNet model, which should you do? Choose all that apply.', a: ['Resize images to the size the model expects', 'Normalize with the same mean and std used in pretraining', 'Call model.eval() before predicting', 'Shuffle the pixels of each image'], c: [0, 1, 2],
      why: 'The model only works on inputs that look like its training inputs. Shuffling pixels destroys the image.' },
    { t: 'type', q: 'Round 1 style: on 1,000 test images, the true class is the top prediction for 760 and among the top 5 for 920. What is the top-5 accuracy, as a percent?', ans: ['92', '92%'], ph: 'a whole number', why: '920 ÷ 1,000 = 92%. Top-1 would be 76%.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What part of a pretrained model is usually replaced?', a: ['The final layer (head)', 'The first convolution', 'The whole backbone', 'Nothing'], c: 0 },
    { q: 'When is fine-tuning the whole network a good idea?', a: ['When you have lots of data or unusual images', 'When you have 50 images', 'Never', 'Only on a CPU'], c: 0 },
    { q: 'What does top-5 accuracy count as correct?', a: ['The true class is among the 5 highest scores', 'The model is right 5 times in a row', 'The top 5 images', 'Five classes at once'], c: 0 }
  ] } }
});
})(window.AIO);
