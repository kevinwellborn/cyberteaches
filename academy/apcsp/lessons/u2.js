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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"What is the decimal value of binary 1110?","a":["7","12","14","1110"],"c":2},
    {"q":"A system uses 5 bits to store values. How many different values can it represent?","a":["5","10","25","32"],"c":3},
    {"q":"Which of the following best explains why a song recorded digitally is not an exact copy of the live sound?","a":["Computers cannot store sound","The sound is sampled at separate moments and each sample uses a limited number of bits","Digital files are always compressed","Speakers change the sound"],"c":1},
    {"q":"A program uses 3 bits to count from 0. What happens after it reaches 7 and adds 1?","a":["It shows 8","An overflow error occurs","A roundoff error occurs","It adds a bit automatically"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which of the following is an advantage of lossless compression over lossy compression?","a":["It always makes smaller files","It allows the original data to be restored exactly","It works only on images","It removes details that people cannot see"],"c":1},
    {"q":"Which data is most likely to be reduced a lot by run-length encoding?","a":["A random password","An image that is mostly one solid color","A list of different names","A text with no repeated letters in a row"],"c":1},
    {"q":"A music service wants songs to download quickly and does not need the exact original audio. Which is most appropriate?","a":["Lossless compression","Lossy compression","No compression","Encryption"],"c":1},
    {"q":"What is the run-length encoding of BBBBBAA?","a":["5B2A","B5A2","7BA","BA"],"c":0}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"Which of the following is an example of metadata?","a":["The words in a book","The date a document was last changed","The notes in a song","The pixels of an image"],"c":1},
    {"q":"A study finds that people who own more books earn more money. Which statement is best supported?","a":["Buying books will raise your income","Owning books and income are correlated","High income causes people to buy books","Books and income have no relationship"],"c":1},
    {"q":"Why do data scientists clean data before analyzing it?","a":["To make the file larger","To make the data complete and consistent so results are accurate","To add bias","To compress it"],"c":1},
    {"q":"Which problem is most likely when a data set is collected from only one group of people?","a":["Overflow","Bias","Lossless compression","Roundoff"],"c":1}
  ] } }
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
  teacher: { classwork: { D: [   // teacher kit removed (tools/lessons-split.js); only the review questions stay
    {"q":"A program keeps only the songs longer than 3 minutes from a playlist. What is this called?","a":["Sorting","Filtering","Compressing","Combining"],"c":1},
    {"q":"Which visualization best shows how a city's population changed from 1950 to 2020?","a":["A line graph","A list of names","A single number","A photo of the city"],"c":0},
    {"q":"A program multiplies every price in a list by 1.1 to add tax. What kind of processing is this?","a":["Filtering","Transforming","Sorting","Cleaning"],"c":1},
    {"q":"A data set lists each student's ID, grade and lunch choice. Which question can it answer?","a":["Which lunch is most popular in each grade","How tall each student is","Why students choose their lunch","What students eat at home"],"c":0}
  ] } }
});
})(typeof window !== 'undefined' ? window.CSPC : globalThis.CSPC);
