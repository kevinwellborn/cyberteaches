// AI Olympiad Classroom Edition · Unit 10: Language and Transformers (advanced level). All writing is original CyberTeaches content.
// Same format as lessons/u1.js and the same two halves as Units 8 and 9: NumPy and scikit-learn challenges in the browser,
// and a Colab notebook per lesson (notebooks/unit10-lessonN.ipynb) for PyTorch, with "Colab check" answers that are fixed.
(function(AIO){

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TORCH = code => `<p style="margin:10px 0 4px;font-size:.85em;color:#64748b">PyTorch (run it in the Colab notebook)</p><pre style="margin:0 0 12px;padding:12px 14px;border-radius:10px;background:#0F1733;color:#DCE4FF;font:14px/1.5 var(--f-mono, ui-monospace, monospace);overflow-x:auto;white-space:pre">${esc(code)}</pre>`;
const NB = n => 'https://colab.research.google.com/github/kevinwellborn/cyberteaches/blob/main/academy/aiolympiad/notebooks/unit10-lesson' + n + '.ipynb';
const COLAB = n => `<p><a href="${NB(n)}" target="_blank" rel="noopener" style="display:inline-block;padding:9px 14px;border-radius:10px;background:#6D28D9;color:#fff;font-weight:700;text-decoration:none">Open the Lesson 10.${n} notebook in Colab ↗</a></p><p style="font-size:.9em">Sign in with a Google account and run each cell with Shift + Enter. If your school blocks the link, <a href="/academy/aiolympiad/notebooks/unit10-lesson${n}.ipynb" download>download the notebook</a> and use File → Upload notebook in Colab.</p>`;
const CHK = (n, k) => `<b>Colab check.</b> In the <a href="${NB(n)}" target="_blank" rel="noopener">Lesson 10.${n} notebook</a>, run the <b>Check ${k}</b> cell. `;
const SOFT = 'import numpy as np\n\ndef softmax(s, axis=-1):\n    e = np.exp(s - s.max(axis=axis, keepdims=True))\n    return e / e.sum(axis=axis, keepdims=True)\n';
const WORDS = 'import numpy as np\n\nvecs = {"king": np.array([0.9, 0.8, 0.1]), "queen": np.array([0.9, 0.1, 0.8]),\n        "man": np.array([0.1, 0.9, 0.1]), "woman": np.array([0.1, 0.1, 0.9]),\n        "apple": np.array([0.5, 0.4, 0.4]), "car": np.array([0.2, 0.5, 0.5])}\n';
const COS = (body) => 'import numpy as np\n\ndef cosine(a, b):\n' + body + '\nprint(round(cosine(np.array([3, 4]), np.array([4, 3])), 2))\nprint(round(cosine(np.array([1, 0]), np.array([0, 5])), 2))\n';
const ATT = (wline) => SOFT + '\ndef attention(Q, K, V):\n    d = Q.shape[-1]\n    scores = Q @ K.T / np.sqrt(d)\n' + wline + '    return w @ V, w\n\nrng = np.random.default_rng(0)\nQ, K, V = rng.normal(size=(3, 4)), rng.normal(size=(3, 4)), rng.normal(size=(3, 4))\nout, w = attention(Q, K, V)\nprint(w.round(2))\nprint(w.sum(axis=1).round(3))\n';
const TEMP = (line) => 'import numpy as np\n\ndef sample_probs(logits, T):\n    logits = np.array(logits, dtype=float)\n' + line + '    e = np.exp(z - z.max())\n    return e / e.sum()\n\nfor T in [0.5, 1.0, 2.0]:\n    print(T, sample_probs([2.0, 1.0, 0.0], T).round(3))\n';

AIO.lesson({
  id: '10.1', title: 'Text as Numbers', tagline: 'Tokens, vocabularies, one-hot vectors, bag of words and subwords',
  goal: 'Split text into tokens and map them to ids, build one-hot vectors and bag-of-words counts, explain TF-IDF, and describe how subword tokenizers such as BPE handle words they have never seen.',
  learn: [
    { h: 'Tokens and ids', html: `<p>Models only work with numbers, so text goes through a <b>tokenizer</b>. It splits the text into <b>tokens</b> (words, pieces of words or characters), and each distinct token in the <b>vocabulary</b> gets an <b>id</b>. "the cat sat on the mat" becomes [4, 0, 3, 2, 4, 1].</p>
      <p>Small details matter: should "The" and "the" be the same token? What about punctuation? Real tokenizers make these choices carefully.</p>${COLAB(1)}`,
      run: 'text = "the cat sat on the mat"\ntokens = text.split()\nvocab = sorted(set(tokens))\nstoi = {w: i for i, w in enumerate(vocab)}\nprint(vocab)\nprint([stoi[w] for w in tokens])' },
    { h: 'Bag of words and TF-IDF', html: `<p>The simplest way to turn a document into a vector is a <b>bag of words</b>: count each vocabulary word and ignore the order (Lesson 6.4). <b>TF-IDF</b> improves it by giving less weight to words that appear in almost every document ("the", "is") and more to words that are rare and telling.</p>
      <p>A <b>one-hot</b> vector stands for a single token: as long as the vocabulary, all zeros except a 1 at the token\'s id. With 50,000 words that is 49,999 zeros, and every word is equally far from every other, so one-hot vectors carry no meaning. Lesson 10.2 fixes that with embeddings.</p>`,
      run: 'from sklearn.feature_extraction.text import TfidfVectorizer\n\ndocs = ["the cat sat", "the dog sat", "the cat ate fish"]\ntf = TfidfVectorizer()\nX = tf.fit_transform(docs)\nprint(tf.get_feature_names_out())\nprint(X.toarray().round(2))' },
    { h: 'Subwords', html: `<p>A word-level vocabulary cannot handle a word it has never seen. Modern models use <b>subword</b> tokens: "unbelievable" might become "un", "believ", "able". <b>Byte-pair encoding (BPE)</b> builds them by starting from single characters and repeatedly merging the most frequent neighboring pair into a new token. GPT-style tokenizers use about 50,000 to 100,000 subword tokens.</p>${TORCH('from transformers import AutoTokenizer      # optional, in the notebook\ntok = AutoTokenizer.from_pretrained("gpt2")\ntok.tokenize("Tokenization turns unbelievable text into numbers.")')}`,
      run: 'from collections import Counter\n\ntokens = list("low lower lowest")\npairs = Counter(zip(tokens, tokens[1:]))\nprint(pairs.most_common(3))\nprint("merge (\'l\', \'o\') into \'lo\' and repeat")' }
  ],
  vocab: [['token', 'one piece of text the model reads: a word, part of a word or a character', 'token (unidad de texto)'],
    ['tokenizer', 'the program that splits text into tokens and ids', 'tokenizador'],
    ['vocabulary', 'the list of all tokens a model knows', 'vocabulario'],
    ['one-hot vector', 'all zeros except a single 1 at the token\'s id', 'vector one-hot'],
    ['TF-IDF', 'word counts weighted down for words that appear in most documents', 'TF-IDF'],
    ['subword', 'a piece of a word, used so any word can be spelled from known tokens', 'subpalabra'],
    ['BPE', 'byte-pair encoding: merges the most frequent pairs to build subword tokens', 'BPE (codificación por pares de bytes)']],
  frames: ['The tokenizer turns ___ into ___.', 'One-hot vectors are a poor choice because ___.', 'A subword tokenizer can handle ___ because ___.'],
  recap: 'Tokenizers split text into tokens and map each to an id in the vocabulary. Bag of words counts tokens and ignores order; TF-IDF down-weights words found everywhere. One-hot vectors are huge, sparse and meaningless. Subword tokenizers such as BPE merge frequent pairs so any word can be built from known pieces.',
  challenges: [
    { t: 'type', q: 'How many distinct words are in "the cat sat on the mat"?', ans: ['5', 'five'], ph: 'a whole number', why: 'the, cat, sat, on and mat: "the" appears twice but counts once.' },
    { t: 'mc', q: 'Why do modern language models use subword tokens?', a: ['Any word, even a new one, can be split into known pieces', 'Subwords make the text shorter than characters can', 'Subwords remove the need for training', 'Subwords are the same as whole words'], c: 0,
      why: 'A new word like "unfriendable" still splits into known pieces such as "un", "friend" and "able".' },
    { t: 'code', title: 'Build a vocabulary', q: 'Build <code>stoi</code>, a dictionary from each word in <code>vocab</code> to its position, then store the ids of <code>tokens</code> in <code>ids</code>.',
      start: 'text = "the cat sat on the mat"\ntokens = text.split()\nvocab = sorted(set(tokens))\nstoi = {}   # word -> id\nids = []    # one id per token\nprint(vocab, ids)\n',
      test: 'assert stoi == {"cat": 0, "mat": 1, "on": 2, "sat": 3, "the": 4}, f"stoi is {stoi}. Use {{w: i for i, w in enumerate(vocab)}}"\nassert list(ids) == [4, 0, 3, 2, 4, 1], f"ids is {list(ids)}"',
      hint: 'stoi = {w: i for i, w in enumerate(vocab)}\nids = [stoi[w] for w in tokens]', sol: 'text = "the cat sat on the mat"\ntokens = text.split()\nvocab = sorted(set(tokens))\nstoi = {w: i for i, w in enumerate(vocab)}\nids = [stoi[w] for w in tokens]\nprint(vocab, ids)',
      why: 'stoi stands for "string to index". Going back the other way, vocab[i] turns an id into its word.' },
    { t: 'code', title: 'One-hot vectors', q: 'Turn <code>ids</code> into one-hot vectors: a (6, 5) array <code>onehot</code> with a single 1 in each row. Rows of <code>np.eye(V)</code> are exactly the one-hot vectors.',
      start: 'import numpy as np\n\nids = np.array([4, 0, 3, 2, 4, 1])\nV = 5\nonehot = np.zeros((len(ids), V))   # fill in the 1s\nprint(onehot)\n',
      test: 'import numpy as np\nassert np.shape(onehot) == (6, 5)\nassert np.array_equal(np.asarray(onehot).argmax(axis=1), ids) and np.asarray(onehot).sum() == 6, "Each row should have one 1, at that token\'s id. Try np.eye(V)[ids]"',
      hint: 'onehot = np.eye(V)[ids]', sol: 'import numpy as np\n\nids = np.array([4, 0, 3, 2, 4, 1])\nV = 5\nonehot = np.eye(V)[ids]\nprint(onehot)',
      why: 'Indexing the identity matrix with the ids picks one row per token. PyTorch has F.one_hot for the same job.' },
    { t: 'type', q: CHK(1, 1) + 'It builds a character-level vocabulary for "hello world", counting the space as a character. What does it print?', ans: ['8', 'eight'], ph: 'the printed number', why: 'The distinct characters are space, d, e, h, l, o, r and w: 8.' },
    { t: 'code', title: '"The" is not "the"', q: 'This vocabulary counts "The" and "the" (and "Cat" and "cat") as different words. Fix it by lowercasing the text before splitting, so the vocabulary has 5 words.',
      start: 'text = "The cat saw the Cat on the mat"\ntokens = text.split()\nvocab = sorted(set(tokens))\nprint(len(vocab), vocab)\n',
      test: 'assert vocab == ["cat", "mat", "on", "saw", "the"], f"vocab is {vocab}"\nassert "The" not in vocab and "Cat" not in vocab, "Use text.lower() before split()"',
      hint: 'tokens = text.lower().split()', sol: 'text = "The cat saw the Cat on the mat"\ntokens = text.lower().split()\nvocab = sorted(set(tokens))\nprint(len(vocab), vocab)',
      why: 'Lowercasing merges duplicates and shrinks the vocabulary to cat, mat, on, saw and the. Modern subword tokenizers keep case, because "Apple" and "apple" can mean different things.' },
    { t: 'mc', q: 'Which words get a <b>low</b> TF-IDF weight?', a: ['Words that appear in almost every document', 'Rare words that appear in only one document', 'Long words', 'Words at the end of a sentence'], c: 0,
      why: 'The IDF part shrinks toward 0 as a word appears in more documents, so "the" and "is" barely count.' },
    { t: 'code', title: 'One BPE step', q: 'Find the most frequent pair of neighboring tokens. Store the pair (a tuple of two characters) in <code>best</code>. Use <code>Counter(zip(tokens, tokens[1:]))</code>.',
      start: 'from collections import Counter\n\ntokens = list("banana bandana")\nbest = None   # the most common neighboring pair\nprint(best)\n',
      test: 'from collections import Counter\nassert best == ("a", "n") or best == ("n", "a"), f"best is {best}"\nc = Counter(zip(tokens, tokens[1:]))\nassert c[best] == max(c.values()), "best should be a pair with the highest count"',
      hint: 'best = Counter(zip(tokens, tokens[1:])).most_common(1)[0][0]', sol: 'from collections import Counter\n\ntokens = list("banana bandana")\nbest = Counter(zip(tokens, tokens[1:])).most_common(1)[0][0]\nprint(best)',
      why: '"an" and "na" each appear 4 times. BPE would merge one into a new token and count again, thousands of times.' },
    { t: 'order', q: 'Put the steps for getting text into a language model in order.',
      items: ['Start with the raw text', 'Split it into tokens', 'Map each token to its id', 'Look up an embedding vector for each id'],
      why: 'Text, tokens, ids, vectors. The model only ever sees the vectors.' },
    { t: 'sort', q: 'Does a bag-of-words vector keep or lose each piece of information?', bins: ['Keeps it', 'Loses it'],
      items: [['How many times each word appears', 0], ['The order of the words', 1], ['Which words appear', 0], ['Which word came first', 1], ['The total number of words', 0]],
      why: '"dog bites man" and "man bites dog" get the same bag of words. Order matters, which is why sequence models and transformers exist.' },
    { t: 'multi', q: 'What is wrong with representing words as one-hot vectors? Choose all that apply.', a: ['Each vector is as long as the vocabulary', 'Every pair of words is equally far apart, so no meaning is captured', 'They are almost all zeros', 'They cannot represent every word in the vocabulary'], c: [0, 1, 2],
      why: 'One-hot vectors can represent every word, just wastefully and without any sense of similarity.' },
    { t: 'type', q: 'Round 1 style: the vocabulary has 50,000 tokens. How many zeros are in the one-hot vector for one token?', ans: ['49999', '49,999'], ph: 'a whole number', why: '50,000 entries with a single 1 leaves 49,999 zeros.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does a tokenizer do?', a: ['Splits text into tokens and maps them to ids', 'Trains the model', 'Translates text', 'Counts sentences'], c: 0 },
    { q: 'What does bag of words throw away?', a: ['Word order', 'Word counts', 'Which words appear', 'The vocabulary'], c: 0 },
    { q: 'How does BPE build its vocabulary?', a: ['By repeatedly merging the most frequent neighboring pair', 'By picking words at random', 'By using a dictionary', 'By counting sentences'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '10.2', title: 'Embeddings and Sequences', tagline: 'Learned word vectors, cosine similarity, analogies, and reading text one token at a time',
  goal: 'Look up embeddings by token id, measure similarity with cosine similarity, solve a vector analogy, count embedding parameters, and explain how recurrent networks read sequences and why they struggle with long text.',
  learn: [
    { h: 'Embeddings: a learned lookup table', html: `<p>An <b>embedding</b> gives every token a short, dense vector, say 128 numbers instead of a 50,000-long one-hot vector. The table has one row per token, shape (vocabulary, d), and looking up a token simply picks its row.</p>
      <p>The numbers start random and are <b>learned</b> during training, so tokens used in similar ways end up with similar vectors. In PyTorch it is <code>nn.Embedding(V, d)</code>.</p>${COLAB(2)}${TORCH('emb = nn.Embedding(10000, 128)     # 10,000 tokens, 128 numbers each\nvectors = emb(torch.tensor([4, 0, 3]))   # shape (3, 128)')}`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nE = rng.normal(size=(5, 3)).round(2)     # vocabulary of 5, d = 3\nids = np.array([4, 0, 4])\nprint(E)\nprint(E[ids])                             # one row per token' },
    { h: 'Cosine similarity and analogies', html: `<p><b>Cosine similarity</b> measures the angle between two vectors: <b>cos = a · b ÷ (‖a‖ ‖b‖)</b>. It is 1 for the same direction, 0 for unrelated (perpendicular) and −1 for opposite.</p>
      <p>Trained embeddings famously support <b>analogies</b>: king − man + woman lands near queen. The toy vectors below have three made-up features (royal, male, female) to show the idea.</p>`,
      run: WORDS + '\ndef cosine(a, b):\n    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))\n\ntarget = vecs["king"] - vecs["man"] + vecs["woman"]\nfor w in ["queen", "apple", "car"]:\n    print(w, round(cosine(target, vecs[w]), 3))' },
    { h: 'Reading a sequence', html: `<p>Meaning depends on order. A <b>recurrent neural network (RNN)</b> reads one token at a time and keeps a <b>hidden state</b>, a running summary: h = tanh(W·h + U·x). After the last token, the hidden state is used to predict.</p>
      <p>RNNs have two problems: information from early tokens must survive many steps (gradients vanish over long text), and the steps cannot run in parallel. <b>Attention</b>, next lesson, fixes both.</p>`,
      run: 'import numpy as np\n\nrng = np.random.default_rng(0)\nW = rng.normal(0, 0.5, (4, 4))\nU = rng.normal(0, 0.5, (4, 3))\nh = np.zeros(4)\nfor t, x in enumerate(rng.normal(size=(5, 3))):     # 5 tokens, 3 numbers each\n    h = np.tanh(W @ h + U @ x)\n    print("after token", t, h.round(2))' }
  ],
  vocab: [['embedding', 'a learned dense vector for each token', 'embedding (vector incrustado)'],
    ['embedding table', 'the (vocabulary, d) matrix of all token vectors', 'tabla de embeddings'],
    ['cosine similarity', 'a · b ÷ (‖a‖ ‖b‖); 1 means the same direction', 'similitud del coseno'],
    ['analogy', 'a relation like king − man + woman ≈ queen', 'analogía'],
    ['RNN', 'a recurrent neural network that reads tokens one at a time', 'red neuronal recurrente'],
    ['hidden state', 'the RNN\'s running summary of what it has read', 'estado oculto'],
    ['sequence', 'an ordered list of tokens', 'secuencia']],
  frames: ['The embedding for token ___ is row ___ of the table.', 'These words have cosine similarity ___, so they are ___.', 'RNNs struggle with long text because ___.'],
  recap: 'An embedding table has one learned row per token, shape (V, d), and nn.Embedding(V, d) has V·d parameters. Cosine similarity a · b ÷ (‖a‖ ‖b‖) measures how alike two vectors are, and good embeddings support analogies. RNNs read tokens in order with a hidden state, but they are slow and forget over long text.',
  challenges: [
    { t: 'type', q: 'How many parameters does <code>nn.Embedding(10000, 128)</code> have?', ans: ['1280000', '1,280,000'], ph: 'a whole number', why: 'One row of 128 numbers for each of 10,000 tokens: 1,280,000. Embeddings have no bias.' },
    { t: 'mc', q: 'What does an embedding layer do with a token id?', a: ['Returns the row of the table for that id', 'Multiplies the id by every weight', 'Turns the id into a one-hot vector and stops', 'Sorts the vocabulary'], c: 0,
      why: 'It is a lookup. (Mathematically, it equals multiplying a one-hot vector by the table, but much faster.)' },
    { t: 'code', title: 'Look up and average', q: 'Look up the embedding of each id in <code>ids</code> (store the (4, 3) result in <code>vecs</code>), then average them into one sentence vector <code>sent</code> of length 3.',
      start: 'import numpy as np\n\nE = np.arange(15.0).reshape(5, 3)   # vocabulary 5, d = 3\nids = np.array([4, 1, 1, 0])\nvecs = 0   # one row per id\nsent = 0   # average of the rows\nprint(vecs)\nprint(sent)\n',
      test: 'import numpy as np\nassert np.shape(vecs) == (4, 3), f"vecs has shape {np.shape(vecs)}. Use E[ids]"\nassert np.allclose(sent, [4.5, 5.5, 6.5]), f"sent is {sent}. Average vecs with axis=0"',
      hint: 'vecs = E[ids]\nsent = vecs.mean(axis=0)', sol: 'import numpy as np\n\nE = np.arange(15.0).reshape(5, 3)   # vocabulary 5, d = 3\nids = np.array([4, 1, 1, 0])\nvecs = E[ids]\nsent = vecs.mean(axis=0)\nprint(vecs)\nprint(sent)',
      why: 'Averaging embeddings is a quick sentence vector. Like bag of words, it ignores order.' },
    { t: 'code', title: 'Cosine similarity', q: 'Finish <code>cosine(a, b)</code> so it returns a · b ÷ (‖a‖ ‖b‖). Use <code>np.linalg.norm</code>.',
      start: COS('    return 0   # replace'),
      test: 'import numpy as np\nassert abs(cosine(np.array([3, 4]), np.array([4, 3])) - 0.96) < 1e-9, "cosine([3, 4], [4, 3]) should be 24 / 25 = 0.96"\nassert abs(cosine(np.array([1, 0]), np.array([0, 5]))) < 1e-9\nassert abs(cosine(np.array([1, 1]), np.array([-2, -2])) + 1) < 1e-9, "Opposite directions should give -1"',
      hint: 'return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))', sol: COS('    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))'),
      why: 'Dividing by the lengths means only the direction counts: [1, 1] and [5, 5] have cosine 1.' },
    { t: 'type', q: CHK(2, 1) + 'It fills a 5 × 3 embedding table with 0 to 14, looks up ids 4 and 1, and prints the sum. What does it print?', ans: ['51', '51.0'], ph: 'the printed number', why: 'Row 4 is [12, 13, 14] (sum 39) and row 1 is [3, 4, 5] (sum 12): 51.' },
    { t: 'code', title: 'Cosine with a bug', q: 'This cosine similarity adds the two lengths instead of multiplying them, so identical directions do not give 1. Fix the bug.',
      start: COS('    return a @ b / (np.linalg.norm(a) + np.linalg.norm(b))'),
      test: 'import numpy as np\nassert abs(cosine(np.array([2, 0]), np.array([7, 0])) - 1) < 1e-9, "Vectors in the same direction should give 1"\nassert abs(cosine(np.array([3, 4]), np.array([4, 3])) - 0.96) < 1e-9',
      hint: 'Multiply the norms: np.linalg.norm(a) * np.linalg.norm(b)', sol: COS('    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))'),
      why: 'Cosine comes from a · b = ‖a‖ ‖b‖ cos θ, so you divide by the product of the lengths.' },
    { t: 'code', title: 'Solve the analogy', q: 'Compute <code>target = king − man + woman</code>, then store the word (not one of those three) whose vector has the highest cosine similarity with it in <code>answer</code>.',
      start: WORDS + '\ndef cosine(a, b):\n    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))\n\ntarget = vecs["king"]   # fix: king - man + woman\nchoices = [w for w in vecs if w not in ("king", "man", "woman")]\nanswer = choices[0]     # fix: the choice with the highest cosine(target, vecs[w])\nprint(answer)\n',
      test: 'import numpy as np\nassert np.allclose(target, vecs["king"] - vecs["man"] + vecs["woman"]), "target should be king - man + woman"\nassert answer == "queen", f"answer is {answer}. Use max(choices, key=lambda w: cosine(target, vecs[w]))"',
      hint: 'target = vecs["king"] - vecs["man"] + vecs["woman"]\nanswer = max(choices, key=lambda w: cosine(target, vecs[w]))', sol: WORDS + '\ndef cosine(a, b):\n    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))\n\ntarget = vecs["king"] - vecs["man"] + vecs["woman"]\nchoices = [w for w in vecs if w not in ("king", "man", "woman")]\nanswer = max(choices, key=lambda w: cosine(target, vecs[w]))\nprint(answer)',
      why: 'Subtracting "man" removes the male direction and adding "woman" adds the female one, keeping "royal". Real embeddings learn such directions from text.' },
    { t: 'mc', q: 'Why do RNNs struggle with long documents?', a: ['Early information must survive many steps, and the steps cannot run in parallel', 'They cannot read numbers', 'They need one-hot vectors', 'They only work on images'], c: 0,
      why: 'Gradients fade over many steps, and each step waits for the previous one. Attention looks at every token directly and in parallel.' },
    { t: 'order', q: 'Put the steps of an RNN reading a sentence in order.',
      items: ['Start with a hidden state of zeros', 'Read the next token\'s embedding', 'Update the hidden state from the old state and the token', 'After the last token, use the hidden state to predict'],
      why: 'The middle two steps repeat once per token.' },
    { t: 'sort', q: 'What is the cosine similarity of each pair, roughly?', bins: ['Near 1 (same direction)', 'Near 0 (unrelated)', 'Near −1 (opposite)'],
      items: [['[1, 0] and [2, 0]', 0], ['[1, 0] and [0, 3]', 1], ['[1, 1] and [−1, −1]', 2], ['[3, 4] and [6, 8]', 0], ['[1, 2] and [−2, 1]', 1]],
      why: 'Scaling a vector keeps its direction (1). [1, 2] · [−2, 1] = 0, so they are perpendicular. Flipping every sign gives −1.' },
    { t: 'multi', q: 'Which are true about word embeddings? Choose all that apply.', a: ['They are learned during training', 'Words used in similar ways get similar vectors', 'Their length d is much smaller than the vocabulary', 'Each one is a one-hot vector'], c: [0, 1, 2],
      why: 'Embeddings replace one-hot vectors with short, dense, learned ones.' },
    { t: 'type', q: 'Round 1 style: what is the cosine similarity of [1, 2, 2] and [2, 1, 2]? Give a fraction or a decimal to two places.', ans: ['8/9', '0.89', '.89', 're:^0?\\.889\\d*$'], ph: 'a fraction or decimal', why: 'The dot product is 2 + 2 + 4 = 8, and both lengths are √9 = 3, so 8 ÷ 9 ≈ 0.89.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What shape is the table in nn.Embedding(V, d)?', a: ['(V, d)', '(d, V)', '(V, V)', '(d, d)'], c: 0 },
    { q: 'What cosine similarity do two vectors pointing the same way have?', a: ['1', '0', '−1', 'It depends on their length'], c: 0 },
    { q: 'What does an RNN\'s hidden state hold?', a: ['A running summary of the tokens read so far', 'The vocabulary', 'The loss', 'The next token'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '10.3', title: 'Attention', tagline: 'Queries, keys and values: every token looks at every other token and decides what matters',
  goal: 'Explain attention as a weighted average, compute scaled dot-product attention softmax(QKᵀ/√d)V in NumPy, build a causal mask, add positional encodings, and count attention scores and parameters.',
  learn: [
    { h: 'The idea: look at everything, weigh what matters', html: `<p>In "The animal didn\'t cross the street because <b>it</b> was too tired", which word does "it" refer to? <b>Attention</b> lets each token look at every other token and take a <b>weighted average</b> of their information, with big weights on the tokens that matter.</p>
      <p>Each token makes three vectors: a <b>query</b> (what am I looking for?), a <b>key</b> (what do I contain?) and a <b>value</b> (what do I pass on?). A query that matches a key well gives that token a big weight.</p>${COLAB(3)}`,
      run: SOFT + '\nq = np.array([1.0, 0.0])                       # what "it" is looking for\nkeys = {"animal": np.array([0.9, 0.1]), "street": np.array([0.1, 0.9]), "tired": np.array([0.5, 0.5])}\nscores = np.array([q @ k for k in keys.values()])\nprint(dict(zip(keys, softmax(scores * 3).round(2))))' },
    { h: 'Scaled dot-product attention', html: `<p>Stack the queries, keys and values of all n tokens into matrices Q, K and V (each n × d). Then:</p>
      <p style="text-align:center"><b>Attention(Q, K, V) = softmax(Q Kᵀ / √d) V</b></p>
      <ul><li>Q Kᵀ is an n × n table of scores: every token against every token.</li><li>Dividing by √d keeps the scores from growing with d, so softmax does not saturate.</li><li>softmax turns each row into weights that add up to 1, and multiplying by V takes the weighted averages.</li></ul>
      <p>In a transformer, Q, K and V come from the token vectors through three learned weight matrices.</p>${TORCH('import torch.nn.functional as F\nout = F.scaled_dot_product_attention(Q, K, V)     # softmax(Q K^T / sqrt(d)) V')}`,
      run: SOFT + '\nrng = np.random.default_rng(0)\nn, d = 3, 4\nQ, K, V = rng.normal(size=(n, d)), rng.normal(size=(n, d)), rng.normal(size=(n, d))\nw = softmax(Q @ K.T / np.sqrt(d))\nprint("weights:\\n", w.round(2))\nprint("output shape:", (w @ V).shape)' },
    { h: 'Masks, heads and positions', html: `<ul><li>A language model that predicts the next token must not peek ahead. A <b>causal mask</b> sets the scores for future tokens to −∞, so their weights become 0.</li>
      <li><b>Multi-head attention</b> runs several attention <b>heads</b> in parallel, each with its own Q, K and V weights, so different heads can track different relationships. Their outputs are joined and mixed by one more linear layer.</li>
      <li>Attention by itself ignores order, so a <b>positional encoding</b> is added to each token vector: either learned, or the sine and cosine waves of the original transformer.</li></ul>`,
      run: SOFT + '\nn = 4\nmask = np.triu(np.ones((n, n), dtype=bool), k=1)    # True above the diagonal = the future\nscores = np.zeros((n, n))\nscores[mask] = -np.inf\nprint(softmax(scores).round(2))' }
  ],
  vocab: [['attention', 'a weighted average of all tokens\' values, with weights from query–key matches', 'atención'],
    ['query, key, value', 'what a token looks for, what it offers to be matched on, and what it passes on', 'consulta, clave, valor'],
    ['attention weights', 'the softmax of the scores; each row adds up to 1', 'pesos de atención'],
    ['causal mask', 'blocks each token from attending to later tokens', 'máscara causal'],
    ['multi-head attention', 'several attention heads in parallel, then combined', 'atención multicabeza'],
    ['positional encoding', 'information about position added to each token vector', 'codificación posicional'],
    ['self-attention', 'attention where Q, K and V all come from the same sequence', 'autoatención']],
  frames: ['Token ___ attends most to ___ because ___.', 'We divide by √d so that ___.', 'The causal mask stops ___.'],
  recap: 'Attention computes softmax(QKᵀ/√d)V: score every query against every key, scale, softmax each row into weights, and average the values. The score table is n × n. A causal mask hides future tokens. Multi-head attention runs several heads in parallel, and positional encodings tell the model the order.',
  challenges: [
    { t: 'type', q: 'A query scores the same against all 4 keys, so every weight is 0.25. The 4 values are 4, 8, 0 and 4. What is the attention output?', ans: ['4', '4.0'], ph: 'a number', why: 'Equal weights give the plain average: (4 + 8 + 0 + 4) ÷ 4 = 4.' },
    { t: 'mc', q: 'Why does attention divide the scores by √d?', a: ['So scores do not grow with d and push softmax into giving all the weight to one token', 'To make the output shorter', 'To remove negative scores', 'To mask future tokens'], c: 0,
      why: 'Dot products of long random vectors get large. Huge scores make softmax nearly one-hot, and its gradients tiny.' },
    { t: 'code', title: 'Write attention', q: 'Finish <code>attention</code>: turn each row of <code>scores</code> into weights <code>w</code> with the given <code>softmax</code> (it works along the last axis), so the function returns softmax(QKᵀ/√d)V.',
      start: ATT('    w = scores   # replace with the softmax of each row\n'),
      test: 'import numpy as np\nassert np.allclose(w.sum(axis=1), 1), "Each row of weights should add up to 1. Use w = softmax(scores)"\ne = np.exp(Q @ K.T / 2); ref = (e / e.sum(axis=1, keepdims=True)) @ V\nassert np.allclose(out, ref), "out should be softmax(Q K^T / sqrt(d)) V"',
      hint: 'w = softmax(scores)', sol: ATT('    w = softmax(scores)\n'),
      why: 'Three lines are the whole idea behind transformers. The notebook checks the same numbers against PyTorch\'s F.scaled_dot_product_attention.' },
    { t: 'code', title: 'A causal mask', q: 'Build <code>mask</code>, an n × n boolean array that is True exactly where a token would see the <b>future</b> (above the diagonal). Use <code>np.triu</code> with <code>k=1</code>. The code then hides those scores.',
      start: SOFT + '\nn = 5\nmask = np.zeros((n, n), dtype=bool)   # True above the diagonal\nscores = np.ones((n, n))\nscores[mask] = -np.inf\nw = softmax(scores)\nprint(w.round(2))\n',
      test: 'import numpy as np\nassert mask.dtype == bool and mask.sum() == 10, f"mask has {int(mask.sum())} True values. A 5 x 5 causal mask has 10"\nassert not mask[2, 2] and mask[1, 3] and not mask[3, 1], "Only positions above the diagonal (the future) should be True"\nassert np.allclose(w[0], [1, 0, 0, 0, 0])',
      hint: 'mask = np.triu(np.ones((n, n), dtype=bool), k=1)', sol: SOFT + '\nn = 5\nmask = np.triu(np.ones((n, n), dtype=bool), k=1)\nscores = np.ones((n, n))\nscores[mask] = -np.inf\nw = softmax(scores)\nprint(w.round(2))',
      why: 'The first token can only see itself; the last sees everything before it. e^(−∞) = 0, so masked tokens get weight 0.' },
    { t: 'type', q: CHK(3, 1) + 'All queries are zero, so every weight is equal, and V holds 0 to 5 in three rows of two. What sum does it print?', ans: ['15', '15.0'], ph: 'the printed number', why: 'Each of the 3 outputs is the average row [2, 3], which sums to 5. Three outputs give 15.' },
    { t: 'code', title: 'Weights that do not add up', q: 'The attention weights should add up to 1 across each <b>row</b> (each query), but this softmax normalizes down the columns. Fix the bug.',
      start: ATT('    w = softmax(scores, axis=0)\n'),
      test: 'import numpy as np\nassert np.allclose(w.sum(axis=1), 1), f"Row sums are {w.sum(axis=1).round(3).tolist()}. Each query\'s weights must add up to 1"',
      hint: 'Use axis=-1 (or leave out the axis): w = softmax(scores)', sol: ATT('    w = softmax(scores)\n'),
      why: 'Each query (row) shares out its attention over the keys (columns). In PyTorch: torch.softmax(scores, dim=-1).' },
    { t: 'type', q: CHK(3, 2) + 'It counts the parameters of <code>nn.MultiheadAttention(embed_dim=64, num_heads=8)</code>. What does it print?', ans: ['16640', '16,640'], ph: 'the printed number', why: 'Q, K and V projections: 3 × (64 × 64 + 64) = 12,480. Output projection: 64 × 64 + 64 = 4,160. Total 16,640. The number of heads does not change it.' },
    { t: 'code', title: 'Sine positional encoding', q: 'The original transformer adds PE[pos, 2i] = sin(pos / 10000^(2i/d)) and PE[pos, 2i+1] = cos(the same). The sine columns are done. Fill the odd columns with the cosine.',
      start: 'import numpy as np\n\nn, d = 6, 8\npos = np.arange(n)[:, None]\ni = np.arange(0, d, 2)\nangle = pos / 10000 ** (i / d)\nPE = np.zeros((n, d))\nPE[:, 0::2] = np.sin(angle)\nPE[:, 1::2] = 0   # replace with the cosine\nprint(PE.round(2))\n',
      test: 'import numpy as np\nassert np.allclose(PE[:, 1::2], np.cos(angle)), "Fill PE[:, 1::2] with np.cos(angle)"\nassert np.allclose(PE[0], [0, 1] * 4), "Position 0 should be [0, 1, 0, 1, ...]"',
      hint: 'PE[:, 1::2] = np.cos(angle)', sol: 'import numpy as np\n\nn, d = 6, 8\npos = np.arange(n)[:, None]\ni = np.arange(0, d, 2)\nangle = pos / 10000 ** (i / d)\nPE = np.zeros((n, d))\nPE[:, 0::2] = np.sin(angle)\nPE[:, 1::2] = np.cos(angle)\nprint(PE.round(2))',
      why: 'Each pair of columns is a wave of a different speed, so every position gets a unique pattern. Many newer models learn their position vectors instead.' },
    { t: 'order', q: 'Put the steps of self-attention in order.',
      items: ['Make queries, keys and values from the token vectors', 'Score every query against every key: Q Kᵀ / √d', 'Turn each row of scores into weights with softmax', 'Take the weighted average of the values'],
      why: 'Project, score, softmax, average. A causal mask, if any, is applied to the scores before the softmax.' },
    { t: 'sort', q: 'In a GPT-style model with a causal mask, can token 3 attend to each of these?', bins: ['Allowed', 'Masked'],
      items: [['Token 1', 0], ['Token 3 itself', 0], ['Token 4', 1], ['Token 2', 0], ['Token 6', 1]],
      why: 'Each token sees itself and everything before it, never what comes after.' },
    { t: 'multi', q: 'Which are true about multi-head attention? Choose all that apply.', a: ['Several attention heads run in parallel', 'Each head can focus on a different kind of relationship', 'The heads\' outputs are joined and mixed by a linear layer', 'It removes the need for softmax'], c: [0, 1, 2],
      why: 'Every head still uses softmax. Splitting d across heads keeps the total cost about the same as one big head.' },
    { t: 'type', q: 'Round 1 style: one attention head reads a sequence of 512 tokens. How many attention scores does it compute (the size of the score table)?', ans: ['262144', '262,144'], ph: 'a whole number', why: '512 × 512 = 262,144. This n² growth is why long context windows are expensive.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What is the formula for scaled dot-product attention?', a: ['softmax(Q Kᵀ / √d) V', 'Q + K + V', 'softmax(V) Q', 'Q Kᵀ V'], c: 0 },
    { q: 'What does a causal mask do?', a: ['Stops tokens from attending to later tokens', 'Removes stop words', 'Scales the scores', 'Adds positions'], c: 0 },
    { q: 'Why do transformers need positional encodings?', a: ['Attention alone ignores word order', 'To make the model bigger', 'To replace embeddings', 'To mask tokens'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '10.4', title: 'Transformers and LLMs', tagline: 'Stack attention into transformer blocks, train them to predict the next token, and sample text',
  goal: 'Describe a transformer block (attention, feed-forward, residual connections, layer norm), contrast GPT-style and BERT-style models, build a next-token model from counts, implement layer norm, temperature and top-k sampling, and explain how large language models are trained.',
  learn: [
    { h: 'The transformer block', html: `<p>A <b>transformer</b> stacks identical blocks. Each block has two parts, each wrapped in a <b>residual connection</b> (add the input back: x + f(x)) and <b>layer normalization</b> (rescale each token vector to mean 0 and standard deviation 1):</p>
      <ol><li><b>Multi-head self-attention</b>: tokens share information.</li><li>A <b>feed-forward network</b>: two linear layers with an activation, applied to each token separately.</li></ol>
      <p>Residual connections let gradients flow straight through dozens of blocks, which is why transformers can be so deep.</p>${COLAB(4)}${TORCH('layer = nn.TransformerEncoderLayer(d_model=32, nhead=4, dim_feedforward=64)\nprint(sum(p.numel() for p in layer.parameters()))')}`,
      run: 'import numpy as np\n\ndef layer_norm(x, eps=1e-5):\n    mu = x.mean(axis=-1, keepdims=True)\n    var = x.var(axis=-1, keepdims=True)\n    return (x - mu) / np.sqrt(var + eps)\n\nx = np.array([[1.0, 2.0, 3.0, 4.0], [10.0, 0.0, 10.0, 0.0]])\nf = lambda v: 0.1 * v                    # stand-in for attention or feed-forward\nout = layer_norm(x + f(x))               # residual connection, then layer norm\nprint(out.round(2))' },
    { h: 'Language models predict the next token', html: `<p>A <b>language model</b> learns P(next token | tokens so far). Training text gives free labels: the target sequence is the input shifted by one. "the cat sat" teaches "the" → "cat" and "the cat" → "sat". The loss is cross-entropy over the vocabulary.</p>
      <ul><li><b>GPT-style (decoder)</b> models use a causal mask and generate text left to right.</li><li><b>BERT-style (encoder)</b> models see both sides and learn by filling in masked words. They are used to understand and classify text.</li></ul>
      <p>The simplest language model just counts which word follows which (a <b>bigram</b> model). A transformer does the same job while looking at the whole context.</p>`,
      run: 'from collections import Counter, defaultdict\n\ntext = "the cat sat on the mat the cat ate the fish".split()\nnext_counts = defaultdict(Counter)\nfor a, b in zip(text, text[1:]):\n    next_counts[a][b] += 1\nprint("after \'the\':", dict(next_counts["the"]))\nword, out = "the", ["the"]\nfor _ in range(5):\n    word = next_counts[word].most_common(1)[0][0]     # greedy: most likely next word\n    out.append(word)\nprint(" ".join(out))' },
    { h: 'Generating text and training LLMs', html: `<p>To generate, the model scores every token, picks one, appends it and repeats. <b>Greedy</b> picking always takes the top score and can get repetitive, so models <b>sample</b>: <b>temperature</b> divides the scores before softmax (below 1 sharpens, above 1 flattens), and <b>top-k</b> keeps only the k best tokens.</p>
      <p><b>Large language models</b> (LLMs) are transformers with billions of parameters, <b>pretrained</b> on huge amounts of text to predict the next token, then <b>fine-tuned</b> on instructions and improved with human feedback. Everything they read and write must fit in their <b>context window</b>.</p>`,
      run: 'import numpy as np\n\nlogits = np.array([2.0, 1.0, 0.0])\nfor T in [0.5, 1.0, 2.0]:\n    z = logits / T\n    p = np.exp(z - z.max()); p /= p.sum()\n    print("T =", T, p.round(3))' }
  ],
  vocab: [['transformer', 'a network built from blocks of self-attention and feed-forward layers', 'transformer'],
    ['residual connection', 'adding a layer\'s input to its output: x + f(x)', 'conexión residual'],
    ['layer normalization', 'rescaling each token vector to mean 0 and std 1', 'normalización de capa'],
    ['language model', 'a model of the probability of the next token', 'modelo de lenguaje'],
    ['temperature', 'divides the scores before softmax; higher is more random', 'temperatura'],
    ['top-k sampling', 'sampling only from the k most likely tokens', 'muestreo top-k'],
    ['context window', 'the most tokens a model can read at once', 'ventana de contexto']],
  frames: ['A transformer block contains ___ and ___.', 'GPT is used for ___ while BERT is used for ___.', 'Raising the temperature makes the output ___.'],
  recap: 'A transformer block is self-attention plus a feed-forward network, each with a residual connection and layer norm. Language models learn to predict the next token from shifted text. GPT-style decoders generate with a causal mask; BERT-style encoders fill in masked words. Temperature and top-k control how random sampling is. LLMs are huge transformers pretrained on text and then fine-tuned.',
  challenges: [
    { t: 'mc', q: 'How does a GPT-style model differ from a BERT-style model?', a: ['GPT predicts the next token with a causal mask; BERT sees both sides and fills in masked words', 'GPT reads images and BERT reads text', 'BERT generates long stories and GPT cannot', 'They are the same model'], c: 0,
      why: 'Decoders (GPT) generate; encoders (BERT) build an understanding of the whole text for tasks like classification.' },
    { t: 'type', q: 'A language model trains on the text "I like AI". When its input is "I like", which token should it predict?', ans: ['AI', 'ai'], ph: 'one token', why: 'The target is the input shifted by one, so after "I like" comes "AI". The same sentence also teaches "I" → "like".' },
    { t: 'code', title: 'Layer normalization', q: 'Finish <code>layer_norm</code> so each row becomes (x − mean) ÷ √(variance + eps), using the mean and variance of that row.',
      start: 'import numpy as np\n\ndef layer_norm(x, eps=1e-5):\n    mu = x.mean(axis=-1, keepdims=True)\n    var = x.var(axis=-1, keepdims=True)\n    return x   # replace\n\nx = np.array([[1.0, 2.0, 3.0, 4.0], [10.0, 0.0, 10.0, 0.0]])\nprint(layer_norm(x).round(3))\n',
      test: 'import numpy as np\nr = layer_norm(x)\nassert np.allclose(r.mean(axis=-1), 0, atol=1e-6), "Each row should have mean 0"\nassert np.allclose(r.std(axis=-1), 1, atol=1e-3), "Each row should have std about 1"',
      hint: 'return (x - mu) / np.sqrt(var + eps)', sol: 'import numpy as np\n\ndef layer_norm(x, eps=1e-5):\n    mu = x.mean(axis=-1, keepdims=True)\n    var = x.var(axis=-1, keepdims=True)\n    return (x - mu) / np.sqrt(var + eps)\n\nx = np.array([[1.0, 2.0, 3.0, 4.0], [10.0, 0.0, 10.0, 0.0]])\nprint(layer_norm(x).round(3))',
      why: 'Unlike batch norm (Lesson 8.4), layer norm works on each token by itself, across its features, so it does not depend on the batch. nn.LayerNorm also learns a scale and a shift.' },
    { t: 'code', title: 'Next-word probabilities', q: 'Count which words follow "the" in <code>text</code>, then store the probability that "cat" comes next in <code>p_cat</code>.',
      start: 'from collections import Counter\n\ntext = "the cat sat on the mat the cat ate the fish".split()\nafter_the = Counter()\nfor a, b in zip(text, text[1:]):\n    pass   # count b when a is "the"\np_cat = 0\nprint(after_the, p_cat)\n',
      test: 'assert after_the == {"cat": 2, "mat": 1, "fish": 1}, f"after_the is {dict(after_the)}"\nassert abs(p_cat - 0.5) < 1e-9, f"p_cat is {p_cat}. It is the count of cat divided by the total"',
      hint: 'if a == "the": after_the[b] += 1\np_cat = after_the["cat"] / sum(after_the.values())', sol: 'from collections import Counter\n\ntext = "the cat sat on the mat the cat ate the fish".split()\nafter_the = Counter()\nfor a, b in zip(text, text[1:]):\n    if a == "the":\n        after_the[b] += 1\np_cat = after_the["cat"] / sum(after_the.values())\nprint(after_the, p_cat)',
      why: '"the" is followed by cat twice, mat once and fish once, so P(cat | the) = 2 ÷ 4 = 0.5. A transformer learns probabilities like these, but from the whole context.' },
    { t: 'type', q: CHK(4, 1) + 'It counts the parameters of <code>nn.TransformerEncoderLayer(d_model=32, nhead=4, dim_feedforward=64)</code>. What does it print?', ans: ['8544', '8,544'], ph: 'the printed number', why: 'Attention: 3 × (32 × 32 + 32) + (32 × 32 + 32) = 4,224. Feed-forward: (32 × 64 + 64) + (64 × 32 + 32) = 4,192. Two layer norms: 2 × 64 = 128. Total 8,544.' },
    { t: 'code', title: 'Temperature backwards', q: 'Temperature should <b>divide</b> the scores: T = 2 should flatten the probabilities and T = 0.5 should sharpen them. This code multiplies instead. Fix the bug.',
      start: TEMP('    z = logits * T\n'),
      test: 'import numpy as np\nhot, cold = sample_probs([2.0, 1.0, 0.0], 2.0), sample_probs([2.0, 1.0, 0.0], 0.5)\nassert hot[0] < cold[0], "With T = 2 the top token should get less probability than with T = 0.5"\nassert np.allclose(hot, np.exp([1.0, 0.5, 0.0]) / np.exp([1.0, 0.5, 0.0]).sum())',
      hint: 'z = logits / T', sol: TEMP('    z = logits / T\n'),
      why: 'Dividing by a big T shrinks the gaps between scores, so softmax spreads probability out. As T goes toward 0, sampling becomes greedy.' },
    { t: 'mc', q: 'What does a residual connection do in a transformer block?', a: ['Adds the block\'s input to its output, so information and gradients can skip through', 'Removes half of the tokens', 'Masks the future', 'Turns scores into probabilities'], c: 0,
      why: 'x + f(x) gives gradients a direct path through very deep stacks, the same idea as ResNet in Unit 9.' },
    { t: 'code', title: 'Top-k sampling', q: 'Keep only the <code>k</code> largest logits: set every other logit to −∞, then softmax. Store the probabilities in <code>p</code>. <code>keep</code> holds the indices of the k largest.',
      start: 'import numpy as np\n\nlogits = np.array([1.0, 3.0, 0.5, 2.0, -1.0])\nk = 2\nkeep = np.argsort(logits)[-k:]\nmasked = logits.copy()   # set everything not in keep to -np.inf\ne = np.exp(masked - masked.max())\np = e / e.sum()\nprint(p.round(3))\n',
      test: 'import numpy as np\nassert np.count_nonzero(p) == 2, f"p has {np.count_nonzero(p)} nonzero values. Only the top {k} should remain"\nassert np.allclose(p[[1, 3]], np.exp([3.0, 2.0]) / np.exp([3.0, 2.0]).sum())',
      hint: 'masked = np.full_like(logits, -np.inf)\nmasked[keep] = logits[keep]', sol: 'import numpy as np\n\nlogits = np.array([1.0, 3.0, 0.5, 2.0, -1.0])\nk = 2\nkeep = np.argsort(logits)[-k:]\nmasked = np.full_like(logits, -np.inf)\nmasked[keep] = logits[keep]\ne = np.exp(masked - masked.max())\np = e / e.sum()\nprint(p.round(3))',
      why: 'Top-k stops the model from ever picking a very unlikely token, while still allowing some variety among the best few.' },
    { t: 'order', q: 'Put the steps of generating text with a GPT-style model in order.',
      items: ['Tokenize the prompt', 'Run the model to get a score for every possible next token', 'Pick a token, greedily or by sampling', 'Append it to the text and repeat until done'],
      why: 'Generation is one token at a time. Each new token becomes part of the input for the next.' },
    { t: 'sort', q: 'Which kind of model fits each task better?', bins: ['Encoder (BERT-style)', 'Decoder (GPT-style)'],
      items: [['Write the next part of a story', 1], ['Label a review as positive or negative', 0], ['A chatbot that answers questions', 1], ['Find the missing word in the middle of a sentence', 0], ['Autocomplete code', 1]],
      why: 'Generating text left to right is a decoder job. Understanding a whole passage, with both sides visible, suits an encoder.' },
    { t: 'multi', q: 'Which are true about temperature? Choose all that apply.', a: ['A higher temperature makes sampling more random', 'A temperature near 0 acts like greedy decoding', 'T = 1 leaves the probabilities unchanged', 'Temperature changes the model\'s weights'], c: [0, 1, 2],
      why: 'Temperature only reshapes the probabilities at sampling time. The trained weights stay the same.' },
    { t: 'type', q: 'Round 1 style: a language model has a vocabulary of 50,000 tokens and an embedding size of 768. How many parameters are in its token embedding table?', ans: ['38400000', '38,400,000'], ph: 'a whole number', why: '50,000 × 768 = 38,400,000. In GPT-2 small, that table alone is about a third of the model.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What two parts make up a transformer block?', a: ['Self-attention and a feed-forward network', 'Convolution and pooling', 'An RNN and a CNN', 'Two embedding tables'], c: 0 },
    { q: 'What is the training target for a language model?', a: ['The input shifted by one token', 'The input reversed', 'A class label', 'The embedding table'], c: 0 },
    { q: 'What does raising the temperature do?', a: ['Makes sampling more random', 'Makes the model bigger', 'Makes the output shorter', 'Stops generation'], c: 0 }
  ] } }
});
})(window.AIO);
