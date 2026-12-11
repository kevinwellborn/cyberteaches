// AP CSP Classroom Edition · Unit 2: Data. All writing is original CyberTeaches content.
// Same format as lessons/u1.js (see the notes at the top of that file).
(function(CSPC){
CSPC.lesson({
  id: '2.1', title: 'Binary Numbers', tagline: 'Bits, bytes, place value, overflow and analog data',
  goal: 'Convert between binary and decimal, explain how the number of bits limits what can be stored, and describe how analog data is turned into bits.',
  learn: [
    { h: 'Everything is bits', html: `<p>Computers store all data as <b>bits</b>. A bit (binary digit) is a 0 or a 1, like a switch that is off or on. A group of <b>8 bits</b> is a <b>byte</b>.</p>
      <p>The same bits can mean different things. <code>01000001</code> can be the number 65, the letter A, or part of a color. The program decides what the bits <b>represent</b>. This is an example of <b>abstraction</b>: we work with numbers, text and pictures without thinking about the bits underneath.</p>` },
    { h: 'Place value in binary', html: `<p>In decimal (base 10) each place is worth 10 times the place to its right: 1, 10, 100, ... In <b>binary (base 2)</b> each place is worth <b>2 times</b> the place to its right.</p>
      <p>To change binary to decimal, add the place values that have a 1.</p>`,
      scene: { table: [['Place value', '128', '64', '32', '16', '8', '4', '2', '1'], ['Bits of 00101101', '0', '0', '1', '0', '1', '1', '0', '1']] },
      tip: '00101101 = 32 + 8 + 4 + 1 = 45. To go the other way, start at the biggest place value that fits and subtract.' },
    { h: 'How many values fit?', html: `<p>With <b>n bits</b> you can make <b>2<sup>n</sup></b> different patterns. 3 bits make 8 patterns (000 to 111), so they can store the numbers 0 to 7. 8 bits make 256 patterns: 0 to 255.</p>
      <p>Each extra bit <b>doubles</b> the number of values. Adding 1 bit to 8 bits gives 512 values, not 257.</p>` },
    { h: 'Overflow and roundoff', html: `<p>Many languages store numbers in a fixed number of bits. If a result is too big for the bits available, an <b>overflow error</b> happens and the value is wrong.</p>
      <p>Real numbers like 1/3 or 0.1 cannot always be stored exactly, so the computer stores a close value. This is a <b>roundoff error</b>. (In AP CSP pseudocode, integers have no size limit.)</p>`,
      scene: { note: '4-bit counter: 1101 (13) → 1110 (14) → 1111 (15) → 0000 ?!\nThe next value, 16, needs 5 bits, so the counter overflows.' } },
    { h: 'Analog to digital', html: `<p><b>Analog data</b>, like sound or the brightness of light, changes smoothly with no gaps. Computers store it by <b>sampling</b>: measuring the value at regular moments and storing each measurement as bits.</p>
      <p>Sampling more often, and using more bits for each sample, makes the digital copy closer to the original, but the file gets bigger. A digital copy is always an <b>approximation</b> of analog data.</p>` }
  ],
  vocab: [['bit', 'a binary digit: a 0 or a 1, the smallest unit of data', 'bit'],
    ['byte', 'a group of 8 bits', 'byte'],
    ['binary', 'base 2, a number system that uses only the digits 0 and 1', 'binario'],
    ['decimal', 'base 10, the everyday number system with digits 0 to 9', 'decimal'],
    ['overflow error', 'an error when a number is too large to fit in the bits available', 'error de desbordamiento'],
    ['roundoff error', 'a small error when a real number cannot be stored exactly', 'error de redondeo'],
    ['analog data', 'data that changes smoothly, like sound or light', 'datos analógicos'],
    ['sampling', 'measuring analog data at regular moments to store it as bits', 'muestreo'],
    ['abstraction', 'hiding details so we can focus on what matters, like seeing letters instead of bits', 'abstracción']],
  frames: ['In binary, each place value is ___ times the place to its right.', 'With ___ bits you can store ___ different values.', 'An overflow error happens when ___.', 'Sampling turns analog data into digital data by ___.'],
  recap: 'All data is stored as bits. Binary place values are powers of 2. n bits give 2^n values, too few bits cause overflow, and real numbers can have roundoff error. Analog data is sampled to become digital.',
  challenges: [
    { t: 'mc', q: 'What is the decimal value of the binary number <code>1011</code>?', a: ['3', '11', '13', '1011'], c: 1,
      no: { 2: 'Check the places: 8, 4, 2, 1. Which of them have a 1?', 3: 'That is the same digits read as a decimal number. Use the binary place values 8, 4, 2, 1.' },
      why: '1011 has 1s in the 8, 2 and 1 places: 8 + 2 + 1 = 11.' },
    { t: 'type', q: 'Write the decimal number <b>20</b> in binary (use 5 bits).', ans: ['10100', '010100', '00010100'], ph: 'five 0s and 1s',
      near: ['10010', 'That is 18. Which places add up to exactly 20?'], hint: 'Place values for 5 bits: 16, 8, 4, 2, 1. 20 = 16 + 4.',
      why: '20 = 16 + 4, so the 16 and 4 places get a 1: 10100.' },
    { t: 'mc', q: 'How many different values can be represented with <b>6 bits</b>?', a: ['6', '12', '36', '64'], c: 3,
      no: { 1: '6 × 2 = 12, but each bit doubles the count. Try 2 × 2 × 2 × 2 × 2 × 2.' },
      why: 'n bits give 2^n patterns. 2^6 = 64, so 6 bits can store 64 different values (0 to 63).' },
    { t: 'sort', q: 'Sort these binary numbers by their decimal value.', bins: ['Less than 10', '10 or more'],
      items: [['0111', 0], ['1010', 1], ['1001', 0], ['1100', 1], ['0101', 0], ['1111', 1]],
      why: '0111 = 7, 1001 = 9 and 0101 = 5 are less than 10. 1010 = 10, 1100 = 12 and 1111 = 15 are 10 or more.' },
    { t: 'mc', q: 'A game stores the player\'s score in <b>8 bits</b> with no sign. The score is 255 and the player earns 1 more point. What is the most likely result?',
      a: ['The score becomes 256', 'An overflow error: the score shows a wrong value such as 0', 'The game adds a ninth bit automatically', 'A roundoff error: the score becomes 255.5'], c: 1,
      why: '8 bits can store 0 to 255 only. 256 needs 9 bits, so the value overflows and the stored score is wrong, often wrapping back to 0.' },
    { t: 'mc', q: 'A program calculates 0.1 + 0.2 and displays 0.30000000000000004. What kind of error is this?', a: ['Overflow error', 'Syntax error', 'Roundoff error', 'Logic error in the program'], c: 2,
      why: 'Real numbers like 0.1 cannot always be stored exactly in bits, so the computer stores a very close value. The tiny difference is a roundoff error.' },
    { t: 'order', q: 'Put these binary numbers in order from smallest to largest.', items: ['0011', '0110', '1001', '1100', '1110'],
      why: 'In decimal they are 3, 6, 9, 12 and 14.' },
    { t: 'multi', q: 'A sound is recorded by sampling. Which changes make the digital recording closer to the original sound? Choose all that apply.',
      a: ['Take samples more often (higher sampling rate)', 'Use more bits for each sample', 'Take samples less often', 'Use fewer bits for each sample'], c: [0, 1],
      why: 'More samples per second and more bits per sample capture the analog sound in more detail. The tradeoff is a bigger file.' },
    { t: 'mc', q: 'The bits <code>01000010</code> are stored in memory. What do they represent?',
      a: ['Always the number 66', 'Always the letter B', 'It depends on how the program interprets them: a number, a letter, a color value or something else', 'Nothing until they are converted to decimal'], c: 2,
      why: 'The same sequence of bits can represent different kinds of data. The program decides whether the bits mean a number, a character, part of an image, and so on.' },
    { t: 'type', q: 'A school needs a unique ID number for each of its 1,500 students. What is the <b>fewest</b> bits each ID can use?', ans: ['11', 'eleven', '11 bits'], ph: 'a number',
      near: ['10', '10 bits give 1,024 values. Is that enough for 1,500 students?'], hint: 'Keep doubling: 2, 4, 8, ... until you pass 1,500.',
      why: '10 bits give 1,024 values, which is not enough. 11 bits give 2,048 values, which covers 1,500 students.' },
    { t: 'spot', title: 'Find the mistakes', q: 'A student converted these binary numbers to decimal. Tap every line that is <b>wrong</b>.',
      lines: ['0001 = 1', '0100 = 4', '0110 = 5', '1000 = 8', '1011 = 12', '1111 = 15'], c: [2, 4], mono: true,
      hint: 'Use place values 8, 4, 2, 1 and add the places with a 1.',
      why: '0110 = 4 + 2 = 6, not 5. 1011 = 8 + 2 + 1 = 11, not 12. The other lines are correct.' },
    { t: 'mc', q: 'AP-style: A program stores whole numbers using 4 bits. Which of the following calculations would cause an overflow error?',
      a: ['3 + 4', '7 + 8', '9 + 6', '12 + 5'], c: 3,
      no: { 2: '9 + 6 = 15, which is 1111. That still fits in 4 bits.' },
      why: '4 bits store 0 to 15. 12 + 5 = 17, which needs 5 bits, so it overflows. The other sums are 15 or less.' }
  ],
  teacher: {
    overview: 'Students learn that all data in a computer is stored as bits, and that the meaning of the bits depends on how a program interprets them. They practice binary place value, convert between binary and decimal, find how many values n bits can represent, and explain overflow and roundoff errors. They finish with how analog data such as sound is sampled to become digital, and the tradeoff between quality and file size.',
    objectives: ['Explain that bits can represent numbers, characters, colors and more depending on interpretation.', 'Convert numbers between binary and decimal.', 'Calculate how many values can be represented with n bits (2^n) and how many bits are needed for a set of values.',
      'Explain overflow and roundoff errors and give an example of each.', 'Describe how sampling turns analog data into digital data, and the quality versus size tradeoff.'],
    skills: [['Data representation', 'convert between binary and decimal and explain what bits represent'], ['Code analysis', 'predict when a fixed number of bits causes an error'], ['Computing innovations', 'explain how sound and images become digital data']],
    csta: ['3A-DA-09', '3A-CS-01'], cte: ['10.0', '5.0', '2.0'],
    wida: ['explain a binary conversion step by step to a partner using "first, then, so"', 'use the frame "With ___ bits you can store ___ values"', 'label a place value chart with key words (bit, byte, place value)'],
    warmup: { title: 'Light switch code', scene: { note: 'You have 3 light switches. Each one is ON or OFF.\nHow many different patterns can you make?\nCould you use the patterns to send a secret number to a friend?' },
      prompt: 'List as many switch patterns as you can. How many did you find?', reveal: '3 switches make 8 patterns (2 × 2 × 2). Computers use the same idea: each bit is a switch, and n bits give 2^n patterns.' },
    teach: [
      { kicker: 'Big idea', title: 'Bits can mean anything', html: '<p>A <b>bit</b> is a 0 or 1. A <b>byte</b> is 8 bits.</p><p>The same bits can be a number, a letter, or a color. The program decides. That is <b>abstraction</b>.</p>', note: 'Show 01000001 and ask: what is this? Then reveal 65, the letter A, and a dark red color component.' },
      { kicker: 'Place value', title: 'Binary to decimal', cards: [['Places', '128 64 32 16 8 4 2 1'], ['Binary to decimal', 'Add the places that have a 1'], ['Decimal to binary', 'Biggest place that fits, subtract, repeat'], ['Example', '101101 = 32 + 8 + 4 + 1 = 45']], note: 'Do three conversions together on the board, then have pairs race on two more.' },
      { kicker: 'Limits', title: 'How many values?', cards: [['n bits', '2^n different values'], ['8 bits', '256 values: 0 to 255'], ['Overflow', 'The result needs more bits than you have'], ['Roundoff', 'Real numbers stored as close approximations']], note: 'AP questions often ask how many bits are needed, or what happens when one more bit is added (the number of values doubles).' },
      { kicker: 'Analog to digital', title: 'Sampling', cards: [['Analog', 'Smooth and continuous, like sound waves'], ['Sample', 'Measure the value at regular times'], ['More samples, more bits', 'Closer to the original'], ['Tradeoff', 'Better quality = bigger file']], note: 'Draw a wave and mark sample points. Connect them with straight lines to show why the digital copy is an approximation.' }
    ],
    guided: { title: 'Convert together', items: [['0101', '5'], ['1100', '12'], ['decimal 9', '1001'], ['decimal 30 (5 bits)', '11110']] },
    misconceptions: ['"Adding 1 bit adds 1 value." Each bit doubles the number of values.', '"Bits always mean a number." The same bits can be a number, a letter or a color depending on the program.', '"Digital copies are perfect." Sampled analog data is always an approximation of the original.'],
    career: 'Audio engineers choose sampling rates and bit depths for music and podcasts, and embedded systems engineers pick how many bits sensors and counters use so they never overflow.',
    exit: { scene: { note: 'A counter uses 3 bits.\nIt shows 111.' },
      qs: ['What decimal number is 111?', 'What happens if the counter adds 1?', 'How many values could the counter store with 4 bits?'], a: '7 · overflow: 8 needs 4 bits, so the stored value is wrong (often 000) · 16' },
    classwork: {
      A: { title: 'Binary and decimal', skill: 'Data representation', instr: 'Fill in the missing column. Show the place values you used.', cols: ['Binary', 'Decimal', 'Place values used'],
        rows: [['0110', '6', '4 + 2'], ['1001', '9', '8 + 1'], ['10000', '16', '16'], ['11010', '26', '16 + 8 + 2'], ['111111', '63', '32 + 16 + 8 + 4 + 2 + 1']] },
      B: { title: 'Enough bits?', skill: 'Data representation', scene: { note: 'A club gives each member a member number stored in binary.\nThis year the club has 100 members. Next year it may have 300.' },
        qs: [['What is the fewest bits needed for 100 members? Explain.', 2, '7 bits, because 6 bits give only 64 values and 7 bits give 128 values.'], ['Will that be enough next year? If not, how many bits are needed and what could go wrong if the club does not change?', 3, 'No. 300 members need 9 bits (8 bits give 256, 9 bits give 512). If the club keeps 7 bits, new numbers would overflow and members could get wrong or repeated numbers.']] },
      C: { title: 'Name the error', skill: 'Code analysis', instr: 'Write overflow, roundoff, or no error, and explain why.',
        items: [['A 4-bit counter at 15 adds 1.', 'Overflow: 16 needs 5 bits.'], ['A program stores 1/3 and later displays 0.3333333.', 'Roundoff: 1/3 cannot be stored exactly.'], ['An 8-bit score goes from 100 to 101.', 'No error: 101 fits in 8 bits (0 to 255).']] },
      D: [
        { q: 'What is the decimal value of binary 1110?', a: ['7', '12', '14', '1110'], c: 2 },
        { q: 'A system uses 5 bits to store values. How many different values can it represent?', a: ['5', '10', '25', '32'], c: 3 },
        { q: 'Which of the following best explains why a song recorded digitally is not an exact copy of the live sound?', a: ['Computers cannot store sound', 'The sound is sampled at separate moments and each sample uses a limited number of bits', 'Digital files are always compressed', 'Speakers change the sound'], c: 1 },
        { q: 'A program uses 3 bits to count from 0. What happens after it reaches 7 and adds 1?', a: ['It shows 8', 'An overflow error occurs', 'A roundoff error occurs', 'It adds a bit automatically'], c: 1 }
      ],
      reflect: ['Where else do you see a small number of choices combined to make many patterns (for example, a lock with dials)?', 'Answers vary. Look for the idea that each extra choice multiplies the number of patterns.'],
      E: { pics: [['💡⚫ One 0 or 1 is called a…', ['bit', 'byte', 'file'], 0], ['🔢 8 bits together make a…', ['byte', 'bit', 'list'], 0]],
        bank: ['bits', 'double', 'overflow', 'sampling'], frames: [['Computers store all data as ___.', 'bits'], ['Each extra bit will ___ the number of values.', 'double'], ['A number that is too big for its bits causes ___.', 'overflow'], ['Turning sound into bits uses ___.', 'sampling']] }
    }
  }
});
CSPC.lesson({
  id: '2.2', title: 'Data Compression', tagline: 'Lossless and lossy compression, and the tradeoffs between them',
  goal: 'Explain how compression makes files smaller, compare lossless and lossy compression, and choose the right kind for a situation.',
  learn: [
    { h: 'Why compress?', html: `<p><b>Data compression</b> reduces the number of bits needed to store or send data. Smaller files take less storage and travel faster over the Internet.</p>
      <p>Compression works by finding <b>patterns and repetition</b> in data and storing them in a shorter way.</p>` },
    { h: 'Lossless compression', html: `<p><b>Lossless</b> compression makes data smaller with <b>no information lost</b>. When you decompress it, you get back the <b>exact original</b>.</p>
      <p>One simple method is <b>run-length encoding</b>: replace a run of repeated values with the value and a count.</p>`,
      scene: { note: 'Original:  WWWWWWBBBWWWW   (13 letters)\nEncoded:   6W3B4W          (6 characters)\nDecoding 6W3B4W gives back exactly WWWWWWBBBWWWW.' },
      tip: 'Use lossless when every bit matters: text documents, code, spreadsheets, bank records, or when you must restore the original exactly.' },
    { h: 'Lossy compression', html: `<p><b>Lossy</b> compression makes files <b>much smaller</b> by throwing away some data, usually details people barely notice. The original <b>cannot be fully restored</b>.</p>
      <p>Photos, music and videos online usually use lossy compression. Compress too much and you start to see blocky pictures or hear fuzzy sound.</p>`,
      tip: 'Use lossy when the smallest size or fastest sending matters most and a little lost quality is okay, like streaming video on a phone.' },
    { h: 'Tradeoffs', html: `<p>Choosing compression is a <b>tradeoff</b>:</p>
      <ul><li>Lossless: exact original, but usually less reduction in size.</li>
      <li>Lossy: much smaller files, but some quality is lost forever.</li></ul>
      <p>How much a file shrinks also depends on the data itself. Data with lots of repetition compresses well; random data hardly compresses at all.</p>` }
  ],
  vocab: [['data compression', 'reducing the number of bits needed to store or send data', 'compresión de datos'],
    ['lossless', 'compression that lets you rebuild the exact original data', 'sin pérdida'],
    ['lossy', 'compression that removes some data, so the original cannot be fully restored', 'con pérdida'],
    ['run-length encoding', 'a lossless method that replaces repeated values with the value and a count', 'codificación por longitud de serie'],
    ['tradeoff', 'giving up one good thing to get another', 'compensación'],
    ['decompress', 'turn compressed data back into usable data', 'descomprimir']],
  frames: ['Lossless compression is best when ___.', 'Lossy compression is best when ___.', 'The tradeoff is ___ versus ___.', 'This data compresses well because ___.'],
  recap: 'Compression finds patterns to use fewer bits. Lossless keeps every bit and restores the exact original. Lossy makes much smaller files by removing details for good. Pick based on what matters more: exact data or small size.',
  challenges: [
    { t: 'sort', q: 'Lossless or lossy? Sort each description.', bins: ['Lossless', 'Lossy'],
      items: [['The exact original can always be restored', 0], ['Some detail is thrown away for good', 1], ['Usually makes the biggest reduction in size', 1], ['Run-length encoding is an example', 0], ['Common for streaming video', 1], ['Needed for a program\'s source code', 0]],
      why: 'Lossless keeps all the data and can rebuild the original exactly. Lossy removes details to get much smaller files, so it cannot be fully undone.' },
    { t: 'mc', q: 'Using run-length encoding, how would <code>AAAABBBCC</code> be encoded?', a: ['4A3B2C', 'ABC', 'A4B3C2C', '9ABC'], c: 0,
      why: 'Each run becomes a count followed by the letter: four A, three B, two C gives 4A3B2C.' },
    { t: 'type', q: 'Decode the run-length encoded text <code>3X2O3X</code>.', ans: ['XXXOOXXX'], ph: 'letters only',
      hint: 'Write each letter as many times as the number in front of it.',
      why: '3X = XXX, 2O = OO, 3X = XXX, so the original is XXXOOXXX.' },
    { t: 'mc', q: 'A hospital sends patient X-ray images to a specialist who must see every tiny detail. Which compression should it use?', a: ['Lossy, because the files will be smallest', 'Lossless, because no detail can be lost', 'No compression is ever allowed for images', 'Lossy, because doctors cannot see small details anyway'], c: 1,
      why: 'When every detail matters, lossless compression is the right choice: the specialist gets the exact original image.' },
    { t: 'mc', q: 'A video app wants to stream to phones with slow connections as smoothly as possible, and a little blur is acceptable. Which compression fits best?', a: ['Lossless', 'Lossy', 'Run-length encoding only', 'No compression'], c: 1,
      why: 'Lossy compression makes the video much smaller so it streams faster. Losing some detail is an acceptable tradeoff here.' },
    { t: 'multi', q: 'Which statements about data compression are true? Choose all that apply.',
      a: ['Compressed files usually take less time to send over a network', 'Lossy compression can be undone to get the exact original', 'Data with many repeated patterns usually compresses well', 'How much a file shrinks depends on the data in it', 'Lossless compression always makes a file 90% smaller'],
      c: [0, 2, 3], why: 'Smaller files send faster, repetition helps compression, and results depend on the data. Lossy cannot be undone exactly, and no method guarantees a fixed size reduction.' },
    { t: 'spot', title: 'Which compresses best?', q: 'Tap the <b>two</b> pieces of data that run-length encoding would shrink the most.', mono: true,
      lines: ['ABCDEFGHIJ', 'AAAAAAAAAA', 'ABABABABAB', 'QWERTYUIOP', 'BBBBBCCCCC'], c: [1, 4],
      hint: 'Run-length encoding needs long runs of the same character in a row.',
      why: 'AAAAAAAAAA becomes 10A and BBBBBCCCCC becomes 5B5C. The others have no repeated runs, so run-length encoding would make them longer, not shorter.' },
    { t: 'mc', scene: { note: 'A photo is saved with lossy compression at low quality.\nThe file is now very small, but the sky looks blocky.\nThe original was deleted.' },
      q: 'Can the original sharp photo be recovered from the small file?', a: ['Yes, by decompressing it', 'Yes, by saving it again at high quality', 'No, the details removed by lossy compression are gone', 'Yes, by using lossless compression on it'], c: 2,
      why: 'Lossy compression removes data permanently. Saving again at higher quality cannot bring back details that were already thrown away.' },
    { t: 'sort', q: 'Which compression would you choose? Sort each file.', bins: ['Lossless', 'Lossy is fine'],
      items: [['A spreadsheet of grades', 0], ['A music playlist for a phone', 1], ['A text file of program code', 0], ['A cat video for social media', 1], ['A bank\'s record of transactions', 0]],
      why: 'Grades, code and bank records must be exact, so they need lossless. Music and casual videos can lose tiny details people will not notice.' },
    { t: 'order', q: 'Order these from the most to the least expected compression with run-length encoding.', items: ['A row of 100 white pixels', 'A row of 50 white then 50 black pixels', 'A row alternating 10 white and 10 black pixels', 'A row where every pixel is a different color'],
      why: 'Fewer, longer runs compress more: 1 run, then 2 runs, then 10 runs. Every pixel different means no runs, so no savings at all.' },
    { t: 'mc', q: 'Why can lossy compression usually make a file smaller than lossless compression can?', a: ['Lossy uses a faster computer', 'Lossy is allowed to remove information, while lossless must keep all of it', 'Lossless adds extra data to the file', 'Lossy only works on text'], c: 1,
      why: 'Lossless must keep every bit needed to rebuild the original. Lossy can throw away data, so it can shrink the file much more.' },
    { t: 'mc', q: 'AP-style: A photographer wants to store thousands of images using as little space as possible, but must be able to print any image later at its original full quality. Which approach is best?',
      a: ['Lossy compression, because it gives the smallest files', 'Lossless compression, because it reduces size while allowing the exact originals to be rebuilt', 'Delete half of the images', 'Store only the file names'], c: 1,
      why: 'The requirement to rebuild the full original quality rules out lossy compression. Lossless saves space and still restores every image exactly.' }
  ],
  teacher: {
    overview: 'Students learn why data is compressed and how compression uses patterns and repetition to save bits. They encode and decode with run-length encoding, compare lossless and lossy compression, and practice the AP skill of choosing a compression method based on the situation: exact data versus the smallest size.',
    objectives: ['Explain why compression is used (storage and transmission).', 'Encode and decode data with run-length encoding.', 'Compare lossless and lossy compression.', 'Choose an appropriate compression type for a scenario and justify the tradeoff.', 'Explain why the amount of compression depends on the data.'],
    skills: [['Data representation', 'encode and decode data with a simple compression method'], ['Computational solution design', 'choose lossless or lossy compression for a purpose'], ['Computing innovations', 'explain how compression makes streaming and sharing possible']],
    csta: ['3A-DA-09', '3A-DA-10'], cte: ['10.0', '5.0', '2.0'],
    wida: ['compare lossless and lossy with a partner using "both ... but ..."', 'use the frame "I would choose ___ because ___"', 'match pictures (photo, document, song) to the right compression type'],
    warmup: { title: 'Shorter message', scene: { note: 'Text this to a friend using as few characters as possible:\n"YESSSSSSSSSS!!!!!!!! See you at 3 3 3 3 3."' },
      prompt: 'Write the shortest version that your friend could still understand exactly.', reveal: 'Shortcuts like "YES x10" work because the message repeats. Compression finds repeated patterns and stores them in fewer bits.' },
    teach: [
      { kicker: 'Big idea', title: 'Compression', html: '<p><b>Compression</b> uses fewer bits for the same data by finding <b>patterns</b>.</p><p>Smaller files mean less storage and <b>faster sending</b>.</p>', note: 'Ask: why does a 2-hour movie stream on a phone at all? Compression.' },
      { kicker: 'Lossless', title: 'Run-length encoding', cards: [['Idea', 'Replace runs with a count'], ['Encode', 'AAAABBB → 4A3B'], ['Decode', '2X3Y → XXYYY'], ['Result', 'Exact original every time']], note: 'Have students encode a row of pixel colors from a simple drawing.' },
      { kicker: 'Lossy', title: 'Throw away details', cards: [['Idea', 'Remove details people barely notice'], ['Result', 'Much smaller files'], ['Cost', 'Original cannot be fully restored'], ['Examples', 'Photos, music, streaming video']], note: 'Show the same photo at high and low quality side by side.' },
      { kicker: 'Choose', title: 'Which one?', cards: [['Lossless', 'Text, code, records, medical images'], ['Lossy', 'Streaming, sharing, phone storage'], ['Ask', 'Must it be exact? Then lossless'], ['Ask', 'Is size or speed most important? Then lossy']], note: 'AP questions describe a situation. The key words are "exact original" (lossless) or "smallest size, some loss ok" (lossy).' }
    ],
    guided: { title: 'Encode or decode', items: [['RRRRGGB', '4R2G1B'], ['5A1B2A', 'AAAAABAA'], ['A legal contract', 'Lossless'], ['Videos for a slow phone connection', 'Lossy']] },
    misconceptions: ['"Lossy means low quality." Lossy can look almost perfect; it just cannot be undone exactly.', '"Compression always makes files smaller." Data with no patterns may not shrink, and run-length encoding can even make it longer.', '"You can get the original back from a lossy file by saving at high quality." The removed details are gone for good.'],
    career: 'Video streaming engineers and game developers tune compression so movies and games look good while loading fast on slow connections.',
    exit: { scene: { note: 'Encode: WWWWBBWWWW' },
      qs: ['Write the run-length encoding.', 'Is run-length encoding lossless or lossy?', 'Name one file that should use lossless compression.'], a: '4W2B4W · lossless · any file that must be exact, for example a document, code or bank records' },
    classwork: {
      A: { title: 'Encode and decode', skill: 'Data representation', instr: 'Fill in the missing column using run-length encoding.', cols: ['Original', 'Encoded'],
        rows: [['AAABBBBCC', '3A4B2C'], ['XXXXXXXX', '8X'], ['MMNNNNNNO', '2M6N1O'], ['GGGGRR', '4G2R'], ['ABBBBBBBBB', '1A9B']] },
      B: { title: 'Choose for the client', skill: 'Computational solution design', scene: { note: 'A school website will host:\n1) a gallery of 500 sports photos for parents to view on phones\n2) the official PDF report cards for every student' },
        qs: [['Which compression would you use for the photo gallery? Explain the tradeoff.', 2, 'Lossy, because the photos load faster on phones and take less space, and losing a little detail is fine for viewing.'], ['Which compression would you use for the report cards? Explain.', 2, 'Lossless, because every grade and word must be exact; no information can be lost.']] },
      C: { title: 'True or false? Fix it', skill: 'Data representation', instr: 'Write true or false. If false, rewrite it so it is true.',
        items: [['Lossy compression can always be undone exactly.', 'False. Lossy removes data, so the exact original cannot be restored.'], ['Data with many repeated patterns usually compresses well.', 'True.'], ['Lossless compression always gives the smallest possible file.', 'False. Lossy usually gives smaller files; lossless keeps all the data.']] },
      D: [
        { q: 'Which of the following is an advantage of lossless compression over lossy compression?', a: ['It always makes smaller files', 'It allows the original data to be restored exactly', 'It works only on images', 'It removes details that people cannot see'], c: 1 },
        { q: 'Which data is most likely to be reduced a lot by run-length encoding?', a: ['A random password', 'An image that is mostly one solid color', 'A list of different names', 'A text with no repeated letters in a row'], c: 1 },
        { q: 'A music service wants songs to download quickly and does not need the exact original audio. Which is most appropriate?', a: ['Lossless compression', 'Lossy compression', 'No compression', 'Encryption'], c: 1 },
        { q: 'What is the run-length encoding of BBBBBAA?', a: ['5B2A', 'B5A2', '7BA', 'BA'], c: 0 }
      ],
      reflect: ['Have you ever noticed a blurry video or a blocky photo online? Why do you think the app chose lossy compression?', 'Answers vary. Look for the tradeoff: smaller files that load faster, at the cost of some quality.'],
      E: { pics: [['📄✅ A document that must be exact should use…', ['lossless', 'lossy', 'no file'], 0], ['🎬📱 Streaming video on a phone usually uses…', ['lossy', 'lossless', 'binary only'], 0]],
        bank: ['smaller', 'lossless', 'lossy', 'patterns'], frames: [['Compression makes files ___.', 'smaller'], ['___ compression keeps every bit of the original.', 'lossless'], ['___ compression throws away some details.', 'lossy'], ['Compression works by finding ___ in data.', 'patterns']] }
    }
  }
});
CSPC.lesson({
  id: '2.3', title: 'Extracting Information from Data', tagline: 'Patterns, metadata, cleaning data, bias and correlation',
  goal: 'Explain how people find useful information in data, the role of metadata and data cleaning, and the limits of data such as bias and correlation without causation.',
  learn: [
    { h: 'Data to information', html: `<p><b>Data</b> is raw facts, like a list of every purchase at a store. <b>Information</b> is what we learn from it, like "sales of umbrellas go up on rainy days."</p>
      <p>Computers help people find <b>patterns and trends</b> in data that is far too large to look through by hand.</p>`,
      scene: { table: [['Day', 'Weather', 'Umbrellas sold'], ['Mon', 'Sunny', '2'], ['Tue', 'Rain', '19'], ['Wed', 'Rain', '23'], ['Thu', 'Cloudy', '6']] } },
    { h: 'Metadata', html: `<p><b>Metadata</b> is data about data. A photo's data is the picture itself. Its metadata can include the date taken, the location, the camera and the file size.</p>
      <p>Metadata helps organize and search data, and changing metadata does <b>not</b> change the main data. Metadata can also reveal private information, like where a photo was taken.</p>` },
    { h: 'Cleaning data', html: `<p>Real data is messy. <b>Data cleaning</b> fixes or removes incomplete, duplicate or wrongly formatted data so it can be used.</p>`,
      scene: { table: [['City entered', 'After cleaning'], ['san diego', 'San Diego'], ['SD', 'San Diego'], ['San Diego ', 'San Diego'], ['(blank)', 'removed or asked again']] },
      tip: 'Cleaning makes data uniform without changing its meaning. "SD", "san diego" and "San Diego" all become the same value.' },
    { h: 'Limits of data', html: `<p>Data can mislead us if we are not careful:</p>
      <ul><li><b>Bias:</b> if data is collected from only some kinds of people, conclusions may not apply to everyone. More data does not fix biased data.</li>
      <li><b>Correlation is not causation:</b> two things can rise together without one causing the other. Ice cream sales and sunburns both go up in summer, but ice cream does not cause sunburns.</li>
      <li><b>Scalability:</b> very large data sets may need more powerful tools or many computers to process.</li></ul>` }
  ],
  vocab: [['data', 'raw facts and numbers that are collected', 'datos'],
    ['information', 'what we learn from data, such as a pattern or a trend', 'información'],
    ['metadata', 'data about data, like the date or location of a photo', 'metadatos'],
    ['data cleaning', 'fixing or removing incomplete, duplicate or inconsistent data', 'limpieza de datos'],
    ['correlation', 'two things that change together', 'correlación'],
    ['causation', 'one thing actually causing another', 'causalidad'],
    ['bias', 'data that does not fairly represent everyone, leading to unfair conclusions', 'sesgo'],
    ['scalability', 'the ability to handle much larger amounts of data', 'escalabilidad']],
  frames: ['The data shows a pattern: ___.', 'The metadata of this file includes ___.', 'This data needs cleaning because ___.', 'These two things are correlated, but ___ might be the real cause.'],
  recap: 'Data becomes information when we find patterns. Metadata describes data and helps organize it. Clean messy data before using it. Watch out for bias and remember that correlation does not prove causation.',
  challenges: [
    { t: 'sort', q: 'A student takes a photo on a phone. Sort each item: is it the photo\'s data or its metadata?', bins: ['Data', 'Metadata'],
      items: [['The colors of every pixel in the picture', 0], ['The date and time the photo was taken', 1], ['The GPS location where it was taken', 1], ['The file size', 1], ['The faces and objects shown in the picture', 0]],
      why: 'The picture itself is the data. Information about the picture, such as when, where and how big, is metadata.' },
    { t: 'mc', scene: { table: [['Week', 'Hours of practice', 'Free throws made (of 20)'], ['1', '1', '8'], ['2', '3', '11'], ['3', '5', '14'], ['4', '7', '17']] },
      q: 'What pattern does this data show?', a: ['More practice hours go with more free throws made', 'Free throws made went down over time', 'Practice has no connection to free throws', 'The player made every shot in week 4'], c: 0,
      why: 'Each week both columns go up together: more hours of practice and more free throws made.' },
    { t: 'mc', q: 'A town finds that cities with more ice cream shops have more drownings. Which conclusion is best?', a: ['Ice cream causes drowning', 'Closing ice cream shops will stop drownings', 'The two are correlated, possibly because warm weather increases both', 'The data must be wrong'], c: 2,
      why: 'Correlation does not prove causation. Warm weather brings both more swimming and more ice cream, so a third factor explains both.' },
    { t: 'spot', title: 'Clean the data', q: 'A survey asked students for their grade (9, 10, 11 or 12). Tap every entry that needs <b>cleaning</b> before analysis.', mono: true,
      lines: ['10', 'tenth', '12', '9', '', '11th grade', '11'], c: [1, 4, 5],
      hint: 'Look for entries that are blank or not written as a plain number.',
      why: '"tenth" and "11th grade" are in a different format and should become 10 and 11. The blank entry is incomplete. The plain numbers are already clean.' },
    { t: 'mc', q: 'An app wants to learn how all teenagers in the country use social media, but it only surveys students at one private school. What is the main problem?', a: ['The survey is too short', 'The data may be biased because it does not represent all teenagers', 'There are too many students at one school', 'Surveys cannot be stored as data'], c: 1,
      no: { 2: 'The size is not the main issue. Who is in the sample matters more.' },
      why: 'Data from one kind of group may not represent everyone. Collecting more data from the same school would not remove that bias.' },
    { t: 'multi', q: 'Which of the following are examples of metadata for a song file? Choose all that apply.',
      a: ['The artist\'s name', 'The length of the song', 'The sound waves of the music itself', 'The date it was released', 'The genre'], c: [0, 1, 3, 4],
      why: 'Artist, length, release date and genre describe the song, so they are metadata. The sound itself is the data.' },
    { t: 'mc', q: 'A photo app changes the metadata of a picture from "Untitled" to "Beach Trip". What happens to the picture?', a: ['It gets brighter', 'Nothing in the picture changes; only the information about it changes', 'It loses some pixels', 'It becomes a different file type'], c: 1,
      why: 'Changing metadata does not change the main data. The pixels stay exactly the same.' },
    { t: 'order', q: 'Put these steps for answering a question with data in a sensible order.',
      items: ['Decide what question you want to answer', 'Collect data from a fair sample', 'Clean the data', 'Look for patterns, for example with a chart', 'Draw a conclusion and share it'],
      why: 'Start with a question, gather fair data, clean it, analyze it, and then draw and share conclusions.' },
    { t: 'mc', q: 'A company collects billions of records every day, and one laptop can no longer process them in time. Which idea does this describe?', a: ['Metadata', 'Scalability: large data may need more powerful tools or many computers', 'Lossless compression', 'Correlation'], c: 1,
      why: 'Scalability is about handling much larger data. Very large data sets often need more storage, faster processing or many computers working in parallel.' },
    { t: 'type', q: 'What word means "data about data", such as when and where a photo was taken?', ans: ['metadata', 'meta data', 'meta-data'], ph: 'one word',
      hint: 'It starts with "meta".', why: 'Metadata describes other data, like a file\'s date, location, size or author.' },
    { t: 'mc', q: 'Why might a person turn off location tagging before posting photos online?', a: ['It makes the photo sharper', 'The location metadata could reveal where they live or go to school', 'Photos without metadata cannot be posted', 'It makes the file lossless'], c: 1,
      why: 'Metadata can reveal private information. A GPS location in a photo can show strangers where someone lives, studies or spends time.' },
    { t: 'mc', q: 'AP-style: A researcher has a very large data set of weather readings from thousands of sensors. Some readings are missing and some sensors report in Fahrenheit while others report in Celsius. What should the researcher do <b>first</b> before looking for trends?',
      a: ['Delete the whole data set and start over', 'Clean the data: deal with missing readings and convert all temperatures to the same unit', 'Assume the missing readings are zero', 'Report the trend immediately'], c: 1,
      why: 'Data cleaning makes the data complete and consistent. Mixing Fahrenheit and Celsius or treating missing values as zero would produce wrong trends.' }
  ],
  teacher: {
    overview: 'Students learn how data becomes information when people (with help from programs) find patterns and trends. They distinguish data from metadata, practice cleaning messy data, and examine the limits of data: biased samples, correlation without causation, and the scalability challenges of very large data sets. The lesson sets up the AP skill of judging what a data set can and cannot tell us.',
    objectives: ['Distinguish data from metadata and explain how metadata is used.', 'Identify data that needs cleaning and describe how to clean it.', 'Find a pattern or trend in a small data set.', 'Explain why correlation does not prove causation.', 'Describe how bias in data collection affects conclusions, and why large data sets raise scalability challenges.'],
    skills: [['Data analysis', 'find patterns and draw careful conclusions from data'], ['Responsible computing', 'recognize bias and privacy risks in data'], ['Data representation', 'explain what metadata is and how it is used']],
    csta: ['3A-DA-11', '3A-DA-12', '3A-IC-29'], cte: ['5.0', '10.0', '8.0'],
    wida: ['describe a trend in a table using "as ___ goes up, ___ goes up"', 'sort photo details into data and metadata with picture cards', 'explain correlation versus causation using the frame "___ and ___ go together, but ___ might be the real cause"'],
    warmup: { title: 'What does it tell us?', scene: { table: [['Lunch line', 'Minutes waited'], ['Pizza', '14'], ['Salad', '3'], ['Tacos', '11'], ['Sandwich', '5']] },
      prompt: 'Write two facts you can learn from this table, and one question it cannot answer.', reveal: 'The table shows pizza and tacos have the longest waits (information). It cannot tell us why, or whether students like pizza best. Data has limits.' },
    teach: [
      { kicker: 'Big idea', title: 'Data to information', html: '<p><b>Data</b> = raw facts. <b>Information</b> = what we learn from them.</p><p>Programs help find <b>patterns and trends</b> in huge data sets.</p>', note: 'Use the warm-up table to name one piece of data and one piece of information.' },
      { kicker: 'Data about data', title: 'Metadata', cards: [['Photo data', 'The pixels'], ['Photo metadata', 'Date, location, camera, size'], ['Uses', 'Organize, search, sort'], ['Risk', 'Can reveal private details like location']], note: 'Have students check the details of a photo on a phone (with location off) to see real metadata.' },
      { kicker: 'Messy data', title: 'Cleaning', cards: [['Different formats', '"SD" and "San Diego" become one value'], ['Missing values', 'Remove or ask again'], ['Duplicates', 'Remove repeats'], ['Goal', 'Uniform data with the same meaning']], note: 'Show a short messy list and clean it together.' },
      { kicker: 'Be careful', title: 'Limits of data', cards: [['Bias', 'An unfair sample gives unfair conclusions; more biased data does not help'], ['Correlation', 'Going together is not the same as causing'], ['Scalability', 'Huge data may need more computers'], ['Ask', 'Who is missing from this data?']], note: 'AP questions often give a correlation and ask which conclusion is supported. The safe answer avoids claiming a cause.' }
    ],
    guided: { title: 'Data, metadata or needs cleaning?', items: [['The words in an essay', 'Data'], ['The essay\'s author and word count', 'Metadata'], ['Ages entered as "15", "fifteen", "15 yrs"', 'Needs cleaning'], ['A song\'s length', 'Metadata']] },
    misconceptions: ['"More data always means better conclusions." More data from a biased sample is still biased.', '"If two things go up together, one causes the other." Correlation does not prove causation.', '"Changing metadata changes the file\'s content." Metadata describes the data; it is not the data itself.'],
    career: 'Data analysts and data scientists clean and explore data for schools, hospitals, sports teams and businesses, and they must explain clearly what the data does and does not show.',
    exit: { scene: { note: 'Students who eat breakfast have higher test scores.' },
      qs: ['Does this prove breakfast causes higher scores? Why or why not?', 'Name one piece of metadata for a test score file.', 'Give one example of data that needs cleaning.'], a: 'No, correlation is not causation; another factor such as sleep or support at home could explain both · for example the date, the teacher or the file size · for example mixed formats, blanks or duplicates' },
    classwork: {
      A: { title: 'Data or metadata?', skill: 'Data representation', instr: 'Write data or metadata for each item, and explain.', cols: ['Item', 'Data or metadata?', 'Why'],
        rows: [['The text of a text message', 'Data', 'It is the message itself'], ['The time the message was sent', 'Metadata', 'It describes the message'], ['The sender\'s phone number', 'Metadata', 'It describes who sent it'], ['The frames of a video', 'Data', 'They are the video itself'], ['The video\'s length', 'Metadata', 'It describes the video']] },
      B: { title: 'Read the data', skill: 'Data analysis', scene: { table: [['Month', 'Hot chocolate sold', 'Flu cases at school'], ['Sep', '20', '2'], ['Nov', '75', '9'], ['Jan', '140', '18'], ['Mar', '60', '7']] },
        qs: [['Describe the pattern in this data.', 2, 'Hot chocolate sales and flu cases rise and fall together: both are highest in January and lowest in September.'], ['Does hot chocolate cause the flu? Explain using the words correlation and causation.', 3, 'No. The two are correlated, but that does not prove causation. Cold weather is a likely cause of both: people buy more hot drinks and the flu spreads more in winter.']] },
      C: { title: 'Spot the problem', skill: 'Responsible computing', instr: 'Name the problem with each data plan and how to fix it.',
        items: [['To learn what all students want for lunch, survey only the basketball team.', 'Biased sample; survey students from all grades and groups.'], ['A list of states includes "CA", "Calif." and "California".', 'Needs cleaning; change all to one format.'], ['A class posts photos online with location tags on.', 'Metadata can reveal private locations; turn off location tags.']] },
      D: [
        { q: 'Which of the following is an example of metadata?', a: ['The words in a book', 'The date a document was last changed', 'The notes in a song', 'The pixels of an image'], c: 1 },
        { q: 'A study finds that people who own more books earn more money. Which statement is best supported?', a: ['Buying books will raise your income', 'Owning books and income are correlated', 'High income causes people to buy books', 'Books and income have no relationship'], c: 1 },
        { q: 'Why do data scientists clean data before analyzing it?', a: ['To make the file larger', 'To make the data complete and consistent so results are accurate', 'To add bias', 'To compress it'], c: 1 },
        { q: 'Which problem is most likely when a data set is collected from only one group of people?', a: ['Overflow', 'Bias', 'Lossless compression', 'Roundoff'], c: 1 }
      ],
      reflect: ['What is one claim you have seen online that confused correlation with causation?', 'Answers vary. Look for a correct explanation of a possible third factor.'],
      E: { pics: [['📷📅 The date a photo was taken is…', ['metadata', 'pixels', 'a bit'], 0], ['🧹📊 Fixing messy data is called data…', ['cleaning', 'compression', 'binary'], 0]],
        bank: ['metadata', 'pattern', 'clean', 'causation'], frames: [['Data about data is called ___.', 'metadata'], ['We look for a ___ in the data.', 'pattern'], ['We ___ the data before we use it.', 'clean'], ['Correlation is not ___.', 'causation']] }
    }
  }
});
CSPC.lesson({
  id: '2.4', title: 'Using Programs with Data', tagline: 'Filter, sort, combine, transform and visualize data',
  goal: 'Use programs to process data by filtering, sorting, transforming, combining and visualizing it, and explain how these steps help answer questions.',
  learn: [
    { h: 'Programs process data', html: `<p>Tools like spreadsheets, databases and short programs let people work with huge amounts of data quickly. Common steps are:</p>
      <ul><li><b>Filter:</b> keep only the rows that match a condition.</li>
      <li><b>Sort:</b> put rows in order, such as highest to lowest.</li>
      <li><b>Transform:</b> change every value, such as converting units or adding a new column.</li>
      <li><b>Combine:</b> join or compare data from different sources.</li>
      <li><b>Visualize:</b> show data as a chart or map so patterns are easy to see.</li></ul>` },
    { h: 'Filtering and transforming in code', html: `<p>A program can loop through a list and keep only the values it needs. Here it filters temperatures above 90.</p>`,
      scene: { code: '// Keep only the hot days\nhotDays ← []\nFOR EACH temp IN temps\n{\n   IF (temp > 90)\n   {\n      APPEND(hotDays, temp)\n   }\n}\nDISPLAY(hotDays)' },
      tip: 'Transforming changes every value: for example, celsius ← (fahrenheit - 32) * 5 / 9 for each temperature.' },
    { h: 'Charts tell the story', html: `<p>A <b>visualization</b> such as a bar chart, line graph or map helps people see patterns, trends and outliers fast. Choose the chart that fits the question:</p>
      <ul><li><b>Line graph:</b> change over time.</li><li><b>Bar chart:</b> compare groups.</li><li><b>Map:</b> where things happen.</li></ul>` },
    { h: 'An iterative process', html: `<p>Working with data is <b>iterative</b>: one answer often leads to new questions. A student might filter for days above 90, see most are in July, and then ask a new question about July.</p>
      <p>Programs also help share results. But the person using them still has to choose good questions and check that conclusions make sense.</p>` }
  ],
  vocab: [['filter', 'keep only the data that meets a condition', 'filtrar'],
    ['sort', 'put data in order', 'ordenar'],
    ['transform', 'change every value in a data set in the same way', 'transformar'],
    ['combine', 'join data from two or more sources', 'combinar'],
    ['visualization', 'a chart, graph or map that shows data', 'visualización'],
    ['outlier', 'a value very different from the rest of the data', 'valor atípico'],
    ['iterative', 'repeating steps, where each answer leads to new questions', 'iterativo']],
  frames: ['To answer this question I would first ___ the data by ___.', 'A ___ chart fits best because ___.', 'This transformation changes each value by ___.', 'After seeing the result, a new question is ___.'],
  recap: 'Programs help people filter, sort, transform, combine and visualize data to answer questions. Pick the step and chart that fit the question, and expect each answer to lead to new questions.',
  challenges: [
    { t: 'sort', q: 'Which step is each one? Sort the actions.', bins: ['Filter', 'Transform', 'Sort'],
      items: [['Keep only students in grade 10', 0], ['Convert every price from dollars to euros', 1], ['List songs from most played to least played', 2], ['Show only orders over $50', 0], ['Round every score to the nearest whole number', 1], ['Arrange names alphabetically', 2]],
      why: 'Filtering removes rows that do not match. Transforming changes every value. Sorting puts the rows in order.' },
    { t: 'mc', scene: { table: [['Name', 'Grade', 'Club'], ['Ava', '9', 'Robotics'], ['Ben', '11', 'Chess'], ['Cruz', '11', 'Robotics'], ['Dee', '10', 'Robotics']] },
      q: 'You filter this table to keep rows where Club = Robotics AND Grade is 10 or more. Which names remain?', a: ['Ava, Cruz and Dee', 'Cruz and Dee', 'Ben and Cruz', 'Only Cruz'], c: 1,
      why: 'Both conditions must be true. Ava is in Robotics but in grade 9. Ben is in Chess. Cruz (11) and Dee (10) match both.' },
    { t: 'mc', scene: { code: 'nums ← [12, 45, 7, 60, 33]\nresult ← []\nFOR EACH n IN nums\n{\n   IF (n ≥ 33)\n   {\n      APPEND(result, n)\n   }\n}\nDISPLAY(result)' },
      q: 'What does this program display?', a: ['[45, 60]', '[45, 60, 33]', '[12, 7]', '[33, 45, 60]'], c: 1,
      no: { 0: 'Check the condition: is 33 ≥ 33?', 3: 'APPEND adds values in the order the loop visits them; it does not sort.' },
      why: 'The loop keeps values that are 33 or more, in the order they appear: 45, 60, 33.' },
    { t: 'mc', q: 'A student wants to show how the number of visitors to the school website changed each month for a year. Which visualization fits best?', a: ['A line graph', 'A map', 'A single number', 'A list of visitor names'], c: 0,
      why: 'Line graphs show change over time, so the rise and fall from month to month is easy to see.' },
    { t: 'type', scene: { code: 'prices ← [10, 20, 5]\nnew ← []\nFOR EACH p IN prices\n{\n   APPEND(new, p * 2)\n}\nDISPLAY(new)' },
      q: 'This program transforms each value. What does it display? Write the list like [a, b, c].', ans: ['[20, 40, 10]', '[20,40,10]', '20, 40, 10', '20 40 10'], ph: '[ , , ]',
      hint: 'Every price is multiplied by 2 and added in the same order.',
      why: 'Each value is doubled: 10 → 20, 20 → 40, 5 → 10, so the result is [20, 40, 10].' },
    { t: 'order', q: 'A student wants to know which month had the most rainy days. Put the steps in a sensible order.',
      items: ['Collect the daily weather records for the year', 'Clean the data (fix missing or mixed-up entries)', 'Filter to keep only the rainy days', 'Count the rainy days in each month', 'Make a bar chart and find the tallest bar'],
      why: 'Collect, clean, filter, summarize, then visualize to find the answer.' },
    { t: 'multi', q: 'Which questions could be answered by <b>combining</b> a table of student IDs and bus routes with a table of student IDs and home addresses? Choose all that apply.',
      a: ['Which neighborhoods each bus route serves', 'How many students live far from their bus route', 'What each student ate for lunch', 'Which students\' favorite color is blue'], c: [0, 1],
      why: 'Joining the tables by student ID connects routes to addresses. Lunch and favorite colors are not in either table.' },
    { t: 'spot', title: 'Find the outlier', q: 'These are daily step counts for one student. Tap the value that is an <b>outlier</b>.', mono: true,
      lines: ['Mon 8,200', 'Tue 7,900', 'Wed 8,500', 'Thu 41,000', 'Fri 8,100'], c: [3],
      hint: 'An outlier is very different from the rest.',
      why: '41,000 is far from the other values, which are all around 8,000. It may be a real event (a hike) or an error worth checking.' },
    { t: 'mc', q: 'After making a chart, a student sees that most late arrivals happen on Mondays. What is the best next step in an iterative process?',
      a: ['Stop, because the question is answered forever', 'Ask a new question, like "Why are Mondays different?", and look at more data', 'Delete the Monday data', 'Change the chart colors'], c: 1,
      why: 'Data work is iterative: one finding leads to new questions and more analysis.' },
    { t: 'mc', q: 'Which task is a program much better at than a person working by hand?', a: ['Deciding which question is worth asking', 'Filtering 10 million rows in seconds', 'Knowing whether a conclusion is fair', 'Understanding why customers feel unhappy'], c: 1,
      why: 'Programs are fast and accurate at processing huge amounts of data. People still need to choose good questions and judge the results.' },
    { t: 'mc', scene: { code: 'count ← 0\nFOR EACH s IN scores\n{\n   IF (s < 70)\n   {\n      count ← count + 1\n   }\n}\nDISPLAY(count)' },
      q: 'What does this program find?', a: ['The average score', 'How many scores are below 70', 'The highest score', 'The list of scores above 70'], c: 1,
      why: 'The loop adds 1 to count for each score below 70, then displays how many there were.' },
    { t: 'mc', q: 'AP-style: A city has a data set of every bike trip, with the start station, end station, start time and trip length. Which question can <b>NOT</b> be answered using only this data set?',
      a: ['Which station is the most common starting point?', 'What time of day has the most trips?', 'How long is the average trip?', 'How old are the riders?'], c: 3,
      why: 'The data includes stations, times and lengths, but nothing about the riders\' ages, so that question cannot be answered from this data.' }
  ],
  teacher: {
    overview: 'Students use programs to turn data into answers. They practice the common processing steps (filter, sort, transform, combine and visualize), trace short AP-style pseudocode that filters and transforms lists, choose a chart that fits the question, and learn that data analysis is iterative. They also practice the AP skill of deciding which questions a given data set can and cannot answer.',
    objectives: ['Identify filtering, sorting, transforming and combining in a data task.', 'Trace pseudocode that filters or transforms a list.', 'Choose an appropriate visualization for a question.', 'Plan the steps to answer a question with data.', 'Decide whether a data set contains the information needed to answer a question.'],
    skills: [['Data analysis', 'process data with programs to answer questions'], ['Code analysis', 'trace programs that filter and transform lists'], ['Computational solution design', 'plan the steps to answer a question with data']],
    csta: ['3A-DA-11', '3A-DA-12', '3A-AP-14'], cte: ['5.0', '4.0', '10.0'],
    wida: ['describe each data step with an action verb (filter, sort, transform) and an example', 'use the frame "I chose a ___ chart because ___"', 'explain a code trace to a partner, one line at a time'],
    warmup: { title: 'Find it fast', scene: { note: 'A store has a list of 50,000 sales.\nThe manager asks:\n"Which sales were over $100 last weekend?"' },
      prompt: 'Write the steps you would take to answer the manager. Could you do it by hand?', reveal: 'You would filter by date and by amount, then maybe sort by price. By hand it would take days; a program can do it in seconds.' },
    teach: [
      { kicker: 'Big idea', title: 'Programs process data', cards: [['Filter', 'Keep rows that match'], ['Sort', 'Put in order'], ['Transform', 'Change every value'], ['Combine', 'Join data sources']], note: 'Act it out: students holding cards with numbers. Filter = only even numbers stay standing. Sort = line up. Transform = everyone doubles their number.' },
      { kicker: 'In code', title: 'Filter a list', html: '<p>Loop through the list, check a condition, and <b>APPEND</b> the values you keep to a new list.</p><p>To <b>transform</b>, append a changed value, like <code>p * 2</code>.</p>', note: 'Trace the hot-days program from the Learn page on the board with a short list.' },
      { kicker: 'Show it', title: 'Pick the right chart', cards: [['Line graph', 'Change over time'], ['Bar chart', 'Compare groups'], ['Map', 'Where things happen'], ['Outliers', 'Charts make strange values stand out']], note: 'Show one data set drawn three ways and ask which one answers the question best.' },
      { kicker: 'Keep going', title: 'Iterative and human', cards: [['Iterative', 'Answers lead to new questions'], ['Programs', 'Fast with huge data'], ['People', 'Choose questions, judge fairness'], ['Check', 'Can this data answer the question?']], note: 'AP questions often ask which question cannot be answered with the given data. Look for information that is not in the columns.' }
    ],
    guided: { title: 'Name the step', items: [['Keep only Saturday games', 'Filter'], ['Change all heights from inches to centimeters', 'Transform'], ['Rank players by points', 'Sort'], ['Match player IDs to team rosters', 'Combine']] },
    misconceptions: ['"Filtering changes the values." Filtering only keeps or removes rows; transforming changes values.', '"The chart type does not matter." The wrong chart can hide the pattern you are looking for.', '"A program can answer any question about the data." It can only use the information that was collected.'],
    career: 'Business analysts, sports statisticians and public health workers filter, chart and combine data every day to make decisions.',
    exit: { scene: { code: 'nums ← [3, 9, 4, 12]\nout ← []\nFOR EACH n IN nums\n{\n   IF (n > 4)\n   {\n      APPEND(out, n)\n   }\n}\nDISPLAY(out)' },
      qs: ['What does the program display?', 'Is this filtering or transforming?', 'Which chart would show test scores over a semester?'], a: '[9, 12] · filtering · a line graph' },
    classwork: {
      A: { title: 'Which step?', skill: 'Data analysis', instr: 'Name the step (filter, sort, transform, combine or visualize) and explain.', cols: ['Task', 'Step', 'Why'],
        rows: [['Show only movies rated PG', 'Filter', 'Keeps rows that match a condition'], ['Change all times from minutes to hours', 'Transform', 'Changes every value'], ['List teams from most wins to fewest', 'Sort', 'Puts rows in order'], ['Draw a bar chart of votes per candidate', 'Visualize', 'Shows the data as a chart'], ['Join a class list with a library checkout list by student ID', 'Combine', 'Joins two data sources']] },
      B: { title: 'Trace the program', skill: 'Code analysis', scene: { code: 'temps ← [72, 95, 88, 101, 90]\nhot ← []\nFOR EACH t IN temps\n{\n   IF (t ≥ 90)\n   {\n      APPEND(hot, t)\n   }\n}\nDISPLAY(hot)' },
        qs: [['What does the program display?', 1, '[95, 101, 90]'], ['Change the program so it displays every temperature converted to Celsius instead. Write the new line inside the loop.', 2, 'Remove the IF and use APPEND(hot, (t - 32) * 5 / 9), so every value is transformed.']] },
      C: { title: 'Can this data answer it?', skill: 'Data analysis', instr: 'The data has: book title, author, checkout date, return date. Write yes or no and explain.',
        items: [['Which book was checked out most often?', 'Yes: count checkouts per title.'], ['How long do students usually keep a book?', 'Yes: subtract checkout date from return date.'], ['Did students enjoy the book?', 'No: there is no rating or opinion data.']] },
      D: [
        { q: 'A program keeps only the songs longer than 3 minutes from a playlist. What is this called?', a: ['Sorting', 'Filtering', 'Compressing', 'Combining'], c: 1 },
        { q: 'Which visualization best shows how a city\'s population changed from 1950 to 2020?', a: ['A line graph', 'A list of names', 'A single number', 'A photo of the city'], c: 0 },
        { q: 'A program multiplies every price in a list by 1.1 to add tax. What kind of processing is this?', a: ['Filtering', 'Transforming', 'Sorting', 'Cleaning'], c: 1 },
        { q: 'A data set lists each student\'s ID, grade and lunch choice. Which question can it answer?', a: ['Which lunch is most popular in each grade', 'How tall each student is', 'Why students choose their lunch', 'What students eat at home'], c: 0 }
      ],
      reflect: ['What question about your school would you like to answer with data? What data would you need?', 'Answers vary. Look for a clear question and matching data that could realistically be collected.'],
      E: { pics: [['🔍 Keeping only the rows you need is…', ['filtering', 'sorting', 'binary'], 0], ['📈 A line graph is best for change over…', ['time', 'color', 'names'], 0]],
        bank: ['filter', 'sort', 'chart', 'question'], frames: [['I ___ the data to keep only grade 9.', 'filter'], ['I ___ the scores from high to low.', 'sort'], ['A ___ helps people see patterns.', 'chart'], ['Each answer can lead to a new ___.', 'question']] }
    }
  }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
