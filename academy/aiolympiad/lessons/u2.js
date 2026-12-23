// AI Olympiad Classroom Edition · Unit 2: Working with Data. All writing is original CyberTeaches content.
// Same format as lessons/u1.js. Code challenges here import numpy, pandas and matplotlib: the in-browser Python
// loads those packages the first time they are imported (a few extra seconds), and charts show under the output.
(function(AIO){
const IND = '&nbsp;&nbsp;&nbsp;&nbsp;';
const STUDY = 'import pandas as pd\nimport io\n\ndata = """name,grade,hours,score\nAva,9,2,68\nBen,9,5,81\nCruz,10,7,90\nDee,10,1,59\nEli,11,4,77\nFay,11,8,95\n"""\ndf = pd.read_csv(io.StringIO(data))\n';

AIO.lesson({
  id: '2.1', title: 'NumPy Arrays', tagline: 'Fast arrays, math on every item at once, shapes, indexing and masks',
  goal: 'Create NumPy arrays, do math on a whole array without a loop, read shapes and slices, use boolean masks to filter data, and scale data to the range 0 to 1.',
  learn: [
    { h: 'Why AI code uses NumPy', html: `<p>Machine learning works with <b>lots of numbers</b>: pixels, prices, test scores. <b>NumPy</b> is the Python library for that. Its main tool is the <b>array</b>, a grid of numbers that is much faster than a list.</p>
      <p>Start with <code>import numpy as np</code>. Every Colab notebook already has NumPy, and pandas, scikit-learn and PyTorch are all built on top of it.</p>
      <p>The big idea is <b>vectorized math</b>: <code>a * 2</code> doubles <b>every</b> item at once. No loop needed.</p>`,
      run: 'import numpy as np\n\nprices = np.array([20, 35, 50, 12])\nprint(prices * 2)\nprint(prices + 5)\nprint(prices.sum(), prices.mean(), prices.max())' },
    { h: 'Lists and arrays are different', html: `<p>A plain list does something surprising with <code>*</code>: <code>[1, 2, 3] * 2</code> <b>repeats</b> the list to make <code>[1, 2, 3, 1, 2, 3]</code>. An array multiplies each number.</p>
      <p>Two arrays of the same length can be added, subtracted or multiplied <b>item by item</b>.</p>`,
      run: 'import numpy as np\n\nprint([1, 2, 3] * 2)\nprint(np.array([1, 2, 3]) * 2)\n\nreal = np.array([260, 340, 470])\npred = np.array([250, 350, 450])\nprint(real - pred)' },
    { h: 'Shape, indexing and slicing', html: `<p><code>a.shape</code> tells the size. A 2D array (a table of numbers) has a shape like <code>(2, 3)</code>: 2 rows and 3 columns. In AI, a dataset is often a 2D array with one <b>row per example</b>.</p>
      <p>Indexing starts at 0, like lists. <code>a[1:3]</code> is a <b>slice</b>: items 1 and 2, stopping before 3. In 2D, <code>m[0, 2]</code> is row 0, column 2.</p>`,
      run: 'import numpy as np\n\na = np.array([10, 20, 30, 40, 50])\nprint(a[0], a[-1], a[1:3])\n\nm = np.array([[1, 2, 3],\n              [4, 5, 6]])\nprint(m.shape)\nprint(m[0, 2])\nprint(m[1])' },
    { h: 'Masks: filter without a loop', html: `<p><code>scores &gt;= 70</code> gives an array of True and False, called a <b>boolean mask</b>. Put it inside brackets to keep only the True items: <code>scores[scores &gt;= 70]</code>.</p>
      <p>True counts as 1, so <code>(scores &gt;= 70).sum()</code> counts how many pass.</p>`,
      run: 'import numpy as np\n\nscores = np.array([72, 88, 95, 61, 84, 90])\nprint(scores >= 70)\nprint(scores[scores >= 70])\nprint((scores >= 70).sum())' }
  ],
  vocab: [['NumPy', 'the Python library for fast math on arrays of numbers', 'NumPy'],
    ['array', 'a grid of numbers that NumPy can do fast math on', 'arreglo (array)'],
    ['vectorized', 'doing math on every item of an array at once, without a loop', 'vectorizado'],
    ['shape', 'the size of an array, like (2, 3) for 2 rows and 3 columns', 'forma (shape)'],
    ['slice', 'a part of an array, like a[1:3]', 'porción (slice)'],
    ['boolean mask', 'an array of True and False used to pick items', 'máscara booleana'],
    ['normalize', 'rescale numbers to a common range, like 0 to 1', 'normalizar'],
    ['import', 'the line that loads a library so you can use it', 'importar']],
  frames: ['An array is better than a list here because ___.', 'The shape ___ means ___ rows and ___ columns.', 'This mask keeps the items where ___.'],
  recap: 'NumPy arrays hold numbers and do math on every item at once. shape gives the size, slices pick parts, and boolean masks filter without a loop. Min-max scaling puts data in the range 0 to 1.',
  challenges: [
    { t: 'mc', scene: { py: 'nums = [1, 2, 3]\nprint(nums * 2)' }, q: 'This is a plain list, not an array. What does it print?',
      a: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '12', 'An error'], c: 1,
      no: { 0: 'That is what a NumPy array would do. A list repeats itself.' },
      why: 'Multiplying a list repeats it. To double every number, use a NumPy array.' },
    { t: 'type', scene: { py: 'import numpy as np\n\na = np.array([1, 2, 3])\nprint(a * 2)' }, q: 'What will this print? Type it exactly.', ans: ['[2 4 6]'], ph: 'the output',
      near: ['^\\[2, ?4, ?6\\]$', 'Right numbers! NumPy prints arrays with spaces, not commas.'], hint: 'Arrays print with square brackets and spaces between the numbers.',
      why: 'An array multiplies every item, and NumPy prints it as [2 4 6], with spaces instead of commas.' },
    { t: 'type', scene: { py: 'import numpy as np\n\na = np.array([10, 20, 30, 40, 50])\nprint(a[1:3])' }, q: 'What will this print? Type it exactly.', ans: ['[20 30]'], ph: 'the output',
      near: ['20 30 40', 'A slice stops before the second number.'], hint: 'Start at index 1, stop before index 3.',
      why: 'a[1:3] takes indexes 1 and 2, which are 20 and 30.' },
    { t: 'mc', scene: { py: 'import numpy as np\n\nm = np.array([[1, 2, 3],\n              [4, 5, 6]])\nprint(m.shape)' }, q: 'What is the shape of m?',
      a: ['(3, 2)', '(2, 3)', '(6,)', '6'], c: 1,
      why: 'Shape is (rows, columns). m has 2 rows and 3 columns.' },
    { t: 'code', title: 'Doubling went wrong', q: 'This should print <code>[ 6 10 14]</code>, but it prints the list twice. Fix it so <code>doubled</code> is the numbers times 2.',
      start: 'import numpy as np\n\nnums = [3, 5, 7]\ndoubled = nums * 2\nprint(doubled)\n',
      test: 'assert len(doubled) == 3 and list(doubled) == [6, 10, 14], f"doubled is {list(doubled)}. A plain list repeats when you multiply it. Turn nums into a NumPy array first."',
      hint: 'nums = np.array([3, 5, 7])', sol: 'import numpy as np\n\nnums = np.array([3, 5, 7])\ndoubled = nums * 2\nprint(doubled)',
      why: 'np.array turns the list into an array, and then * 2 doubles every number.' },
    { t: 'code', title: 'Price with tax', q: 'Store every price with 8% tax added in <code>with_tax</code>. Do it in one line, without a loop.',
      start: 'import numpy as np\n\nprices = np.array([20, 35, 50, 12])\nwith_tax = \nprint(with_tax)\n',
      test: 'import numpy as np\nassert "for " not in _code, "Try it without a loop: do math on the whole array"\nassert np.allclose(with_tax, [21.6, 37.8, 54.0, 12.96]), f"with_tax is {with_tax}. Multiply every price by 1.08."',
      hint: 'Adding 8% is the same as multiplying by 1.08.', sol: 'import numpy as np\n\nprices = np.array([20, 35, 50, 12])\nwith_tax = prices * 1.08\nprint(with_tax)',
      why: 'prices * 1.08 multiplies all four prices at once. On a million prices, this is far faster than a loop.' },
    { t: 'sort', q: '<code>a</code> is a NumPy array. Does each line give back one number or a whole array?', bins: ['One number', 'An array'],
      items: [['<code>a.mean()</code>', 0], ['<code>a * 2</code>', 1], ['<code>a.max()</code>', 0], ['<code>a[a &gt; 3]</code>', 1], ['<code>a.sum()</code>', 0], ['<code>a + 1</code>', 1]],
      why: 'mean, max and sum squeeze the array into one number. Math with a number, and masks, give back an array.' },
    { t: 'code', title: 'Class stats', q: 'Store the class average in <code>mean_score</code>, the top score in <code>top</code>, and the <b>range</b> (top score minus lowest score) in <code>spread</code>.',
      start: 'import numpy as np\n\nscores = np.array([72, 88, 95, 61, 84, 90])\nmean_score = \ntop = \nspread = \nprint(mean_score, top, spread)\n',
      test: 'assert abs(mean_score - 81.6667) < 0.01, f"mean_score is {mean_score}. Use scores.mean()"\nassert top == 95, f"top is {top}. Use scores.max()"\nassert spread == 34, f"spread is {spread}. It is the max minus the min."',
      hint: 'scores.mean(), scores.max() and scores.max() - scores.min()', sol: 'import numpy as np\n\nscores = np.array([72, 88, 95, 61, 84, 90])\nmean_score = scores.mean()\ntop = scores.max()\nspread = scores.max() - scores.min()\nprint(mean_score, top, spread)',
      why: 'Arrays have built-in summaries: mean(), max(), min() and sum(). The range is a quick way to see how spread out the data is.' },
    { t: 'code', title: 'Mask the passers', q: 'Use a boolean mask, not a loop. Store the scores of 70 or more in <code>passing</code>, and how many there are in <code>n_pass</code>.',
      start: 'import numpy as np\n\nscores = np.array([72, 88, 95, 61, 84, 90, 52])\npassing = \nn_pass = \nprint(passing, n_pass)\n',
      test: 'assert "for " not in _code, "Try it with a mask instead of a loop"\nassert list(passing) == [72, 88, 95, 84, 90], f"passing is {list(passing)}. Use scores[scores >= 70]"\nassert n_pass == 5, f"n_pass is {n_pass}"',
      hint: 'passing = scores[scores >= 70], then n_pass = len(passing) or (scores >= 70).sum()', sol: 'import numpy as np\n\nscores = np.array([72, 88, 95, 61, 84, 90, 52])\npassing = scores[scores >= 70]\nn_pass = (scores >= 70).sum()\nprint(passing, n_pass)',
      why: 'scores >= 70 makes a mask of True and False. scores[mask] keeps the True items, and summing the mask counts them.' },
    { t: 'order', q: 'Put the lines in order to print the average of only the scores above 80.',
      items: ['<code>import numpy as np</code>', '<code>scores = np.array([72, 88, 95, 61])</code>', '<code>high = scores[scores &gt; 80]</code>', '<code>print(high.mean())</code>'],
      why: 'Import NumPy before using np, make the array, filter it with a mask, then average what is left.' },
    { t: 'multi', q: 'Why does AI code use NumPy arrays instead of plain lists? Choose all that apply.',
      a: ['Math on the whole array at once, without writing loops', 'Much faster on large amounts of data', 'pandas, scikit-learn and PyTorch are built on arrays', 'Arrays do not need to be imported', 'Arrays make + join text together'], c: [0, 1, 2],
      why: 'Arrays are fast, do math on every item at once, and are what the big ML libraries use. You still need import numpy as np.' },
    { t: 'code', title: 'Scale to 0 to 1', q: 'Many ML models train better when every feature is on the same scale. Store <code>x</code> rescaled to 0 to 1 in <code>scaled</code>, with the formula (x − min) / (max − min).',
      start: 'import numpy as np\n\nx = np.array([50, 75, 100, 150])\nscaled = \nprint(scaled)\n',
      test: 'import numpy as np\nassert np.allclose(scaled, [0, 0.25, 0.5, 1]), f"scaled is {scaled}. Use (x - x.min()) / (x.max() - x.min()). Watch your parentheses."',
      hint: '(x - x.min()) / (x.max() - x.min())', sol: 'import numpy as np\n\nx = np.array([50, 75, 100, 150])\nscaled = (x - x.min()) / (x.max() - x.min())\nprint(scaled)',
      why: 'This is min-max normalization. The smallest value becomes 0, the largest becomes 1, and the rest land in between. Round 1 coding problems often start by scaling data like this.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does np.array([2, 4]) + np.array([1, 1]) give?', a: ['[3 5]', '[2, 4, 1, 1]', '8', 'An error'], c: 0 },
    { q: 'A dataset array has shape (100, 4). How many examples (rows) does it have?', a: ['100', '4', '400', '104'], c: 0 },
    { q: 'What does scores[scores > 50] do?', a: ['Keeps only the scores above 50', 'Adds 50 to every score', 'Counts to 50', 'Deletes the array'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '2.2', title: 'pandas Tables', tagline: 'DataFrames, columns, filtering, sorting and new columns',
  goal: 'Load data into a pandas DataFrame, describe its rows and columns as examples, features and labels, and select, filter, sort and add columns.',
  learn: [
    { h: 'Data comes in tables', html: `<p>Most datasets are tables. In <b>pandas</b>, a table is called a <b>DataFrame</b>. Start with <code>import pandas as pd</code>.</p>
      <ul><li>Each <b>row</b> is one <b>example</b>: one student, one house, one email.</li>
      <li>Each <b>column</b> is one <b>feature</b>: something we know about every example.</li>
      <li>The column we want a model to predict is the <b>label</b> (or target).</li></ul>
      <p>In Colab you load a file with <code>pd.read_csv("file.csv")</code>. Here the CSV text is right in the code.</p>`,
      run: STUDY + '\nprint(df)\nprint(df.shape)\nprint(list(df.columns))' },
    { h: 'Columns and summaries', html: `<p><code>df["score"]</code> picks one column (a <b>Series</b>). Series have the same summaries as arrays: <code>.mean()</code>, <code>.max()</code>, <code>.min()</code>, <code>.sum()</code>.</p>
      <p>Column names must match exactly, capital letters included. <code>df["Score"]</code> gives a <b>KeyError</b> if the column is <code>score</code>.</p>`,
      run: STUDY + '\nprint(df["score"].mean())\nprint(df["hours"].max())\nprint(df.describe())' },
    { h: 'Filter, sort and add columns', html: `<p>Filtering uses a mask, just like NumPy: <code>df[df["hours"] &gt;= 5]</code> keeps the rows where hours is 5 or more.</p>
      <p><code>df.sort_values("score", ascending=False)</code> sorts from highest to lowest. A new column is one line: <code>df["pct"] = df["score"] / 100</code>.</p>`,
      run: STUDY + '\nprint(df[df["hours"] >= 5])\nprint(df.sort_values("score", ascending=False).head(3))\ndf["pct"] = df["score"] / 100\nprint(df.head(2))' }
  ],
  vocab: [['pandas', 'the Python library for working with data tables', 'pandas'],
    ['DataFrame', 'a pandas table with rows and named columns', 'DataFrame (tabla de datos)'],
    ['Series', 'one column of a DataFrame', 'serie'],
    ['example', 'one row of a dataset, like one student or one house', 'ejemplo'],
    ['feature', 'a column the model uses as input', 'característica'],
    ['label', 'the column the model learns to predict (also called the target)', 'etiqueta'],
    ['CSV', 'a text file of a table, with commas between the values', 'CSV (valores separados por comas)'],
    ['filter', 'keep only the rows that match a condition', 'filtrar']],
  frames: ['Each row of this dataset is one ___.', 'The features are ___ and the label is ___.', 'This filter keeps the rows where ___.'],
  recap: 'A DataFrame is a table: rows are examples, columns are features, and the label is what we predict. df["col"] picks a column, df[mask] filters rows, sort_values sorts, and df["new"] = ... adds a column.',
  challenges: [
    { t: 'mc', q: 'In a dataset of houses for sale, what does each <b>row</b> usually stand for?', a: ['One house', 'One feature, like price', 'The whole city', 'One column name'], c: 0,
      why: 'Each row is one example. In a house dataset, that is one house, with its size, bedrooms and price in the columns.' },
    { t: 'sort', q: 'A model will predict a house\'s <b>price</b>. Sort each column.', bins: ['Feature (input)', 'Label (what we predict)'],
      items: [['size in square feet', 0], ['number of bedrooms', 0], ['price', 1], ['age of the house', 0], ['distance to the nearest school', 0]],
      why: 'Price is what we want to predict, so it is the label. Everything the model uses to make that guess is a feature.' },
    { t: 'type', scene: { py: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "name": ["Ava", "Ben", "Cruz", "Dee"],\n    "hours": [2, 5, 7, 1],\n    "score": [68, 81, 90, 59]\n})\nprint(df.shape)' }, q: 'What will this print?', ans: ['(4, 3)', '(4,3)'], ph: 'the output',
      near: ['\\(3, ?4\\)', 'Shape is (rows, columns).'],
      why: 'There are 4 rows (students) and 3 columns (name, hours, score), so the shape is (4, 3).' },
    { t: 'code', title: 'Wrong column name', q: 'This should store the average score in <code>avg</code>, but it crashes with a KeyError. Fix it.',
      start: STUDY + '\navg = df["Score"].mean()\nprint(avg)\n',
      test: 'assert abs(avg - 78.3333) < 0.01, f"avg is {avg}"',
      hint: 'Look at the column names in the CSV. Capital letters matter.', sol: STUDY + '\navg = df["score"].mean()\nprint(avg)',
      why: 'The column is called score, all lowercase. When you see a KeyError, print list(df.columns) to check the real names.' },
    { t: 'code', title: 'Build a table', q: 'Make a DataFrame called <code>df</code> with two columns, <code>"name"</code> and <code>"hours"</code>, from the two lists.',
      start: 'import pandas as pd\n\nnames = ["Gus", "Hana", "Ivy", "Jae"]\nhours = [3, 6, 2, 9]\ndf = \nprint(df)\n',
      test: 'import pandas as pd\nassert isinstance(df, pd.DataFrame), "df should be a DataFrame: pd.DataFrame({...})"\nassert list(df.columns) == ["name", "hours"], f"The columns are {list(df.columns)}. They should be name and hours, in that order."\nassert len(df) == 4 and list(df["hours"]) == [3, 6, 2, 9], "Use the lists for the column values"',
      hint: 'pd.DataFrame({"name": names, "hours": hours})', sol: 'import pandas as pd\n\nnames = ["Gus", "Hana", "Ivy", "Jae"]\nhours = [3, 6, 2, 9]\ndf = pd.DataFrame({"name": names, "hours": hours})\nprint(df)',
      why: 'A dictionary of lists makes a DataFrame: each key becomes a column name, and each list becomes that column.' },
    { t: 'mc', q: 'What does <code>df[df["age"] &gt; 15]</code> do?', a: ['Keeps only the rows where age is more than 15', 'Adds 15 to every age', 'Keeps the first 15 rows', 'Deletes the age column'], c: 0,
      why: 'df["age"] > 15 is a mask of True and False, one per row. df[mask] keeps the True rows.' },
    { t: 'code', title: 'Average study hours', q: 'Store the average of the <code>hours</code> column in <code>avg_hours</code>.',
      start: STUDY + '\navg_hours = \nprint(avg_hours)\n',
      test: 'assert abs(avg_hours - 4.5) < 1e-9, f"avg_hours is {avg_hours}. Use df[\\"hours\\"].mean()"',
      hint: 'df["hours"].mean()', sol: STUDY + '\navg_hours = df["hours"].mean()\nprint(avg_hours)',
      why: 'Pick the column with df["hours"], then use .mean(). The six students study 4.5 hours on average.' },
    { t: 'code', title: 'Filter rows', q: 'Store how many students studied <b>5 or more</b> hours in <code>n_studious</code>, and their average score in <code>studious_avg</code>.',
      start: STUDY + '\nstudious = df[ ]\nn_studious = \nstudious_avg = \nprint(n_studious, studious_avg)\n',
      test: 'assert n_studious == 3, f"n_studious is {n_studious}. Filter with df[df[\\"hours\\"] >= 5]"\nassert abs(studious_avg - 88.6667) < 0.01, f"studious_avg is {studious_avg}"',
      hint: 'studious = df[df["hours"] >= 5], then len(studious) and studious["score"].mean()', sol: STUDY + '\nstudious = df[df["hours"] >= 5]\nn_studious = len(studious)\nstudious_avg = studious["score"].mean()\nprint(n_studious, studious_avg)',
      why: 'Filter first, then summarize. Students who studied 5 or more hours averaged about 88.7, well above the class average of 78.3.' },
    { t: 'order', q: 'Put the lines in order to load a CSV file in Colab and find the average price.',
      items: ['<code>import pandas as pd</code>', '<code>df = pd.read_csv("houses.csv")</code>', '<code>prices = df["price"]</code>', '<code>print(prices.mean())</code>'],
      why: 'Import pandas, load the file into a DataFrame, pick the column, then summarize it.' },
    { t: 'code', title: 'New column', q: 'Add a column <code>"per_sqft"</code>: each house\'s price divided by its size.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({"size": [1000, 1500, 2000], "price": [250000, 330000, 460000]})\n# add the new column here\n\nprint(df)\n',
      test: 'import numpy as np\nassert "per_sqft" in df.columns, "Add a column named per_sqft"\nassert np.allclose(df["per_sqft"], [250, 220, 230]), f"per_sqft is {list(df[\'per_sqft\'])}. Divide price by size."',
      hint: 'df["per_sqft"] = df["price"] / df["size"]', sol: 'import pandas as pd\n\ndf = pd.DataFrame({"size": [1000, 1500, 2000], "price": [250000, 330000, 460000]})\ndf["per_sqft"] = df["price"] / df["size"]\nprint(df)',
      why: 'Column math works on every row at once, like NumPy. Making new columns from old ones is called feature engineering.' },
    { t: 'type', scene: { py: 'import pandas as pd\n\ns = pd.Series([3, 9, 6])\nprint(s.max() - s.min())' }, q: 'What will this print?', ans: ['6'], ph: 'the output',
      why: 'The max is 9 and the min is 3, so the difference is 6.' },
    { t: 'code', title: 'Top scorer', q: 'Store the <b>name</b> of the student with the highest score in <code>best</code>.',
      start: STUDY + '\nbest = \nprint(best)\n',
      test: 'assert best == "Fay", f"best is {best!r}. Sort by score, highest first, and take the first name."',
      hint: 'df.sort_values("score", ascending=False)["name"].iloc[0]', sol: STUDY + '\nbest = df.sort_values("score", ascending=False)["name"].iloc[0]\nprint(best)',
      why: 'Sort with the highest score on top, then .iloc[0] takes the first row. df.loc[df["score"].idxmax(), "name"] also works.' }
  ],
  teacher: { classwork: { D: [
    { q: 'In pandas, what is a DataFrame?', a: ['A table with rows and named columns', 'A single number', 'A chart', 'A Python error'], c: 0 },
    { q: 'A model predicts whether an email is spam. What is the label?', a: ['Spam or not spam', 'The number of words', 'The sender', 'The time it was sent'], c: 0 },
    { q: 'df["Price"] gives a KeyError, but the column is called price. Why?', a: ['Column names must match exactly, including capital letters', 'pandas cannot read prices', 'The table is empty', 'You must use a loop'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '2.3', title: 'Cleaning Data', tagline: 'Missing values, duplicates, wrong types and messy labels',
  goal: 'Find and fix the problems in real data: count and fill missing values, drop duplicate rows, change text to numbers, and turn messy labels into 1 and 0.',
  learn: [
    { h: 'Real data is messy', html: `<p>Before any model trains, someone has to <b>clean the data</b>. Data scientists say this takes most of their time. Common problems:</p>
      <ul><li><b>Missing values</b>: a blank cell, shown as <code>NaN</code> ("not a number").</li>
      <li><b>Duplicates</b>: the same row twice.</li>
      <li><b>Wrong types</b>: numbers stored as text, like <code>"12"</code>.</li>
      <li><b>Messy labels</b>: <code>"yes"</code>, <code>"Yes"</code> and <code>"YES"</code> all meaning the same thing.</li>
      <li><b>Outliers</b>: values far from the rest, like a height of 999 cm.</li></ul>
      <p>A model trained on messy data makes messy predictions: <b>garbage in, garbage out</b>.</p>` },
    { h: 'Missing values', html: `<p><code>df.isna().sum()</code> counts the missing values in each column. Then you choose:</p>
      <ul><li><code>df.dropna()</code> removes rows with a missing value. Simple, but you lose data.</li>
      <li><code>df["age"].fillna(df["age"].median())</code> fills the gaps with the median. The <b>median</b> (middle value) is not pulled around by outliers the way the mean is.</li></ul>
      <p>Most pandas methods give back a <b>new</b> result. To keep it, store it: <code>df["age"] = df["age"].fillna(...)</code>.</p>`,
      run: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"age": [15, np.nan, 16, 14, np.nan], "hours": [3, 4, np.nan, 2, 5]})\nprint(df.isna().sum())\nprint(len(df.dropna()), "rows left after dropna")\ndf["age"] = df["age"].fillna(df["age"].median())\nprint(df)' },
    { h: 'Duplicates, types and labels', html: `<p><code>df.drop_duplicates()</code> removes repeated rows. <code>df["size"].astype(int)</code> turns text like <code>"12"</code> into numbers.</p>
      <p>Models need numbers, not words. <code>.str.lower()</code> makes text lowercase, and <code>.map({"yes": 1, "no": 0})</code> turns words into numbers.</p>`,
      run: 'import pandas as pd\n\ndf = pd.DataFrame({"size": ["12", "15", "12"], "spam": ["Yes", "no", "Yes"]})\ndf = df.drop_duplicates()\ndf["size"] = df["size"].astype(int)\ndf["label"] = df["spam"].str.lower().map({"yes": 1, "no": 0})\nprint(df)\nprint(df["size"].sum())' }
  ],
  vocab: [['data cleaning', 'finding and fixing problems in data before using it', 'limpieza de datos'],
    ['missing value (NaN)', 'an empty spot in the data; NaN means "not a number"', 'valor faltante'],
    ['duplicate', 'a row that appears more than once', 'duplicado'],
    ['outlier', 'a value far away from the others', 'valor atípico'],
    ['median', 'the middle value when the data is sorted', 'mediana'],
    ['data type', 'the kind of values in a column, like int or text', 'tipo de dato'],
    ['encode', 'turn categories like "yes" and "no" into numbers', 'codificar'],
    ['garbage in, garbage out', 'bad data leads to bad results', 'basura entra, basura sale']],
  frames: ['This column has ___ missing values, so I will ___.', 'I used the median because ___.', 'I encoded ___ as 1 and ___ as 0.'],
  recap: 'Clean data before training: count missing values with isna().sum(), drop or fill them (the median resists outliers), remove duplicates, fix types with astype, and encode labels as numbers. Store each result, or it is lost.',
  challenges: [
    { t: 'multi', q: 'You get a dataset of students. Which of these need cleaning? Choose all that apply.',
      a: ['A blank age for one student', 'The same student appears twice', 'A grade column with "9", "9th" and "Nine"', 'A height of 999 cm', 'An age column that holds whole numbers', 'A name column'], c: [0, 1, 2, 3],
      why: 'Blank values, duplicate rows, inconsistent labels and impossible outliers all need fixing. A tidy number column and a name column are fine.' },
    { t: 'type', scene: { py: 'import pandas as pd\n\ns = pd.Series([4, None, 7, None, 9])\nprint(s.isna().sum())' }, q: 'What will this print?', ans: ['2'], ph: 'the output',
      why: 'isna() marks each missing value as True, and sum() counts the Trues: 2 missing values.' },
    { t: 'mc', q: 'House prices in a town are mostly about $300,000, but one mansion costs $9,000,000. Some prices are missing. Why fill them with the <b>median</b> instead of the mean?',
      a: ['The median is not pulled up by the one huge price', 'The median is always bigger', 'The mean cannot be computed with pandas', 'The median removes the mansion from the data'], c: 0,
      why: 'One outlier drags the mean far up. The median is the middle value, so it stays close to a typical house.' },
    { t: 'code', title: 'Fill did not stick', q: 'This should fill the missing ages with the median, but they are still missing afterwards. Fix it.',
      start: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"age": [15, np.nan, 16, 14, np.nan, 17]})\ndf["age"].fillna(df["age"].median())\nprint(df)\n',
      test: 'assert df["age"].isna().sum() == 0, "There are still missing ages. Store the result back in df[\\"age\\"]."\nassert list(df["age"]) == [15, 15.5, 16, 14, 15.5, 17], f"The ages are {list(df[\'age\'])}. Fill with the median, 15.5."',
      hint: 'fillna gives back a new column. Put df["age"] = in front.', sol: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"age": [15, np.nan, 16, 14, np.nan, 17]})\ndf["age"] = df["age"].fillna(df["age"].median())\nprint(df)',
      why: 'fillna makes a new, filled column but does not change df by itself. Assigning it back with df["age"] = ... keeps it.' },
    { t: 'code', title: 'Count missing', q: 'Store the number of missing values in the <code>score</code> column in <code>n_missing</code>.',
      start: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"score": [88, np.nan, 75, np.nan, 92, np.nan, 60]})\nn_missing = \nprint(n_missing)\n',
      test: 'assert n_missing == 3, f"n_missing is {n_missing}. Use df[\\"score\\"].isna().sum()"',
      hint: 'df["score"].isna().sum()', sol: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"score": [88, np.nan, 75, np.nan, 92, np.nan, 60]})\nn_missing = df["score"].isna().sum()\nprint(n_missing)',
      why: 'Always count missing values first. Here 3 of 7 scores are missing, which is a lot to drop.' },
    { t: 'code', title: 'Drop duplicates', q: 'Some rows were entered twice. Store the table without duplicate rows in <code>clean</code>.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Ava", "Ben", "Ava", "Cruz", "Ben", "Dee"],\n                   "score": [68, 81, 68, 90, 81, 59]})\nclean = \nprint(clean)\n',
      test: 'assert len(clean) == 4, f"clean has {len(clean)} rows, but there are 4 different students"\nassert len(df) == 6, "Keep df as it is and store the result in clean"',
      hint: 'clean = df.drop_duplicates()', sol: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Ava", "Ben", "Ava", "Cruz", "Ben", "Dee"],\n                   "score": [68, 81, 68, 90, 81, 59]})\nclean = df.drop_duplicates()\nprint(clean)',
      why: 'drop_duplicates keeps the first copy of each repeated row. Duplicates make a model think some examples matter more than they do.' },
    { t: 'sort', q: 'Which pandas tool fixes each problem?', bins: ['fillna or dropna', 'drop_duplicates', 'astype', 'str.lower'],
      items: [['Some ages are blank', 0], ['The same order was saved twice', 1], ['Prices were saved as text like "250"', 2], ['Labels are "Spam", "spam" and "SPAM"', 3], ['A survey answer was skipped', 0]],
      why: 'Missing values: fill or drop. Repeated rows: drop_duplicates. Text that should be numbers: astype. Inconsistent capital letters: str.lower.' },
    { t: 'code', title: 'Text to numbers', q: 'The sizes were saved as text. Turn the <code>size</code> column into whole numbers, then store its total in <code>total</code>.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({"size": ["12", "15", "9"]})\n# convert the column here\n\ntotal = df["size"].sum()\nprint(total)\n',
      test: 'assert df["size"].dtype.kind in "iu", f"size still has type {df[\'size\'].dtype}. Use .astype(int) and store it back."\nassert total == 36, f"total is {total!r}. Text adds up by joining, like \\"12159\\"."',
      hint: 'df["size"] = df["size"].astype(int)', sol: 'import pandas as pd\n\ndf = pd.DataFrame({"size": ["12", "15", "9"]})\ndf["size"] = df["size"].astype(int)\ntotal = df["size"].sum()\nprint(total)',
      why: 'Adding text joins it: "12" + "15" + "9" is "12159". After astype(int), the sum is 36.' },
    { t: 'code', title: 'Yes or no to 1 or 0', q: 'Make a column <code>"label"</code> that is 1 for spam and 0 for not spam. Watch out for capital letters.',
      start: 'import pandas as pd\n\ndf = pd.DataFrame({"spam": ["yes", "no", "Yes", "no", "YES"]})\n# make df["label"] here\n\nprint(df)\n',
      test: 'assert "label" in df.columns, "Add a column named label"\nassert list(df["label"]) == [1, 0, 1, 0, 1], f"label is {list(df[\'label\'])}. Make the text lowercase first, then map yes to 1 and no to 0."',
      hint: 'df["label"] = df["spam"].str.lower().map({"yes": 1, "no": 0})', sol: 'import pandas as pd\n\ndf = pd.DataFrame({"spam": ["yes", "no", "Yes", "no", "YES"]})\ndf["label"] = df["spam"].str.lower().map({"yes": 1, "no": 0})\nprint(df)',
      why: 'Without .str.lower(), "Yes" and "YES" are not in the map and become NaN. Models need clean numeric labels.' },
    { t: 'type', scene: { py: 'import numpy as np\n\nprint(np.median([3, 5, 100]))' }, q: 'What will this print?', ans: ['5.0', '5'], ph: 'the output',
      near: ['^36', 'That is the mean. The median is the middle value.'],
      why: 'Sorted, the values are 3, 5, 100. The middle one is 5. The mean would be 36, pulled up by 100.' },
    { t: 'order', q: 'Put the steps of a data project in a sensible order.',
      items: ['Load the data', 'Look at it: head(), shape and isna().sum()', 'Remove duplicate rows', 'Fill or drop missing values', 'Train a model on the clean data'],
      why: 'Always look before you change anything, clean step by step, and only then train.' },
    { t: 'code', title: 'Clean the survey', q: 'Clean the survey: drop duplicate rows, fill missing <code>hours</code> with the median of the remaining hours, and store the average hours in <code>avg_hours</code>.',
      start: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"name": ["Ava", "Ben", "Ben", "Cruz", "Dee", "Eli"],\n                   "hours": [2, 6, 6, np.nan, 4, 10]})\n# 1. drop duplicates\n\n# 2. fill missing hours with the median\n\navg_hours = df["hours"].mean()\nprint(df)\nprint(avg_hours)\n',
      test: 'assert len(df) == 5, f"df has {len(df)} rows. Drop the duplicate Ben row first, and store it back in df."\nassert df["hours"].isna().sum() == 0, "Fill the missing hours"\nassert abs(avg_hours - 5.4) < 1e-9, f"avg_hours is {avg_hours}. Drop duplicates before you compute the median (it should be 5)."',
      hint: 'df = df.drop_duplicates(), then df["hours"] = df["hours"].fillna(df["hours"].median())',
      sol: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"name": ["Ava", "Ben", "Ben", "Cruz", "Dee", "Eli"],\n                   "hours": [2, 6, 6, np.nan, 4, 10]})\ndf = df.drop_duplicates()\ndf["hours"] = df["hours"].fillna(df["hours"].median())\navg_hours = df["hours"].mean()\nprint(df)\nprint(avg_hours)',
      why: 'Order matters: with the duplicate Ben gone, the median of 2, 6, 4, 10 is 5, so Cruz gets 5 and the average is 5.4.' }
  ],
  teacher: { classwork: { D: [
    { q: 'What does NaN mean in a pandas table?', a: ['A missing value', 'The number zero', 'A duplicate row', 'A text column'], c: 0 },
    { q: 'Why do models need "yes" and "no" turned into 1 and 0?', a: ['Models do math, so they need numbers', 'Words take up more memory', 'pandas cannot store words', 'It removes duplicates'], c: 0 },
    { q: 'df.dropna() removes rows with missing values. What is the downside?', a: ['You lose data from those rows', 'It adds new missing values', 'It sorts the table', 'It changes text to numbers'], c: 0 }
  ] } }
});

AIO.lesson({
  id: '2.4', title: 'Charts and Patterns', tagline: 'Mean, median and spread, groupby, correlation and matplotlib charts',
  goal: 'Summarize data with mean, median and standard deviation, compare groups with groupby, measure correlation, pick the right chart, and draw charts with matplotlib.',
  learn: [
    { h: 'Describe the data', html: `<p>Three numbers tell you a lot about a column:</p>
      <ul><li><b>Mean</b>: the average. <b>Median</b>: the middle value. If they are far apart, look for outliers.</li>
      <li><b>Standard deviation</b> (std): how spread out the values are. Small std means the values are close to the mean.</li></ul>
      <p><code>df.describe()</code> shows count, mean, std, min, max and the quartiles (the 50% row is the median).</p>`,
      run: 'import numpy as np\n\npay = np.array([30, 32, 35, 38, 40, 400])\nprint("mean:", pay.mean())\nprint("median:", np.median(pay))\nprint("std:", round(pay.std(), 1))' },
    { h: 'Compare groups and find relationships', html: `<p><code>df.groupby("grade")["score"].mean()</code> splits the table by grade and averages each group.</p>
      <p><b>Correlation</b> measures how two columns move together, from −1 to 1. Near 1: when one goes up, the other usually goes up. Near −1: one goes up, the other goes down. Near 0: no straight-line pattern.</p>
      <p><b>Correlation is not causation.</b> Ice cream sales and sunburns rise together, but hot weather causes both.</p>`,
      run: STUDY + '\nprint(df.groupby("grade")["score"].mean())\nprint(round(df["hours"].corr(df["score"]), 3))' },
    { h: 'Pick the right chart', html: `<ul><li><b>Histogram</b>: how the values of <b>one</b> column are spread out.</li>
      <li><b>Scatter plot</b>: the relationship between <b>two</b> number columns.</li>
      <li><b>Bar chart</b>: compare <b>groups</b> or categories.</li>
      <li><b>Line chart</b>: how something changes <b>over time</b>.</li></ul>
      <p>In Colab, charts use <code>import matplotlib.pyplot as plt</code>. Always label your axes. Press Run to draw a chart here.</p>`,
      run: STUDY + 'import matplotlib.pyplot as plt\n\nplt.scatter(df["hours"], df["score"])\nplt.xlabel("Hours studied")\nplt.ylabel("Test score")\nplt.title("More study, higher scores")\nplt.show()' }
  ],
  vocab: [['mean', 'the average: add the values and divide by how many', 'media (promedio)'],
    ['standard deviation', 'a measure of how spread out the values are', 'desviación estándar'],
    ['distribution', 'how the values of a column are spread out', 'distribución'],
    ['groupby', 'split a table into groups and summarize each one', 'agrupar (groupby)'],
    ['correlation', 'a number from −1 to 1 that shows how two columns move together', 'correlación'],
    ['causation', 'when one thing actually makes another happen', 'causalidad'],
    ['histogram', 'a chart of how the values of one column are spread out', 'histograma'],
    ['scatter plot', 'a chart of dots that shows the relationship between two columns', 'diagrama de dispersión']],
  frames: ['The mean is ___ but the median is ___, so ___.', 'I would use a ___ chart because ___.', 'These columns have a correlation of ___, which means ___.'],
  recap: 'Mean, median and standard deviation describe a column. groupby compares groups, and correlation (−1 to 1) shows how two columns move together, but it does not prove cause. Use a histogram for one column, a scatter plot for two, a bar chart for groups and a line chart for time.',
  challenges: [
    { t: 'sort', q: 'Which chart fits each question best?', bins: ['Histogram', 'Scatter plot', 'Bar chart', 'Line chart'],
      items: [['How are the test scores in my class spread out?', 0], ['Do taller people tend to weigh more?', 1], ['Which of 5 schools has the most students?', 2], ['How did a stock price change this year?', 3], ['Does screen time relate to sleep hours?', 1]],
      why: 'One column\'s spread: histogram. Two number columns: scatter. Groups: bar. Change over time: line.' },
    { t: 'mc', q: 'Study hours and test scores have a correlation of 0.9. What does that mean?',
      a: ['Students who study more tend to score higher', 'Studying more causes exactly 0.9 more points', '90% of students studied', 'There is no relationship'], c: 0,
      no: { 1: 'Correlation shows a pattern, not an exact amount, and not cause.' },
      why: '0.9 is close to 1: a strong positive relationship. As hours go up, scores usually go up too.' },
    { t: 'mc', q: 'In a city, ice cream sales and sunburn cases go up and down together. What is the best conclusion?',
      a: ['Something else, like hot sunny weather, probably causes both', 'Ice cream causes sunburns', 'Sunburns make people buy ice cream', 'The data must be wrong'], c: 0,
      why: 'Correlation is not causation. A hidden third factor (sunny weather) explains both.' },
    { t: 'code', title: 'Missing plt', q: 'This should draw a histogram of the scores, but it crashes with a NameError. Fix it.',
      start: 'scores = [68, 81, 90, 59, 77, 95, 84, 72, 88, 66]\nplt.hist(scores)\nplt.xlabel("Score")\nplt.show()\n',
      test: 'import matplotlib.pyplot as plt\nassert plt.get_fignums(), "Draw the histogram with plt.hist(scores)"',
      hint: 'Charts need import matplotlib.pyplot as plt at the top.', sol: 'import matplotlib.pyplot as plt\n\nscores = [68, 81, 90, 59, 77, 95, 84, 72, 88, 66]\nplt.hist(scores)\nplt.xlabel("Score")\nplt.show()',
      why: 'plt is a nickname you give matplotlib.pyplot when you import it. Without the import line, Python does not know the name plt.' },
    { t: 'code', title: 'Average by grade', q: 'Use groupby to store the average score of each grade in <code>by_grade</code>.',
      start: STUDY + '\nby_grade = \nprint(by_grade)\n',
      test: 'assert abs(by_grade[9] - 74.5) < 1e-9 and abs(by_grade[10] - 74.5) < 1e-9 and abs(by_grade[11] - 86) < 1e-9, f"by_grade is {dict(by_grade)}. Use df.groupby(\\"grade\\")[\\"score\\"].mean()"',
      hint: 'df.groupby("grade")["score"].mean()', sol: STUDY + '\nby_grade = df.groupby("grade")["score"].mean()\nprint(by_grade)',
      why: 'groupby splits the rows by grade, ["score"] picks the column, and mean() averages each group.' },
    { t: 'code', title: 'Mean or median?', q: 'One person in this group earns far more than the rest. Store the mean in <code>mean_pay</code> and the median in <code>median_pay</code>.',
      start: 'import numpy as np\n\npay = np.array([30, 32, 35, 38, 40, 400])\nmean_pay = \nmedian_pay = \nprint(mean_pay, median_pay)\n',
      test: 'assert abs(mean_pay - 95.8333) < 0.01, f"mean_pay is {mean_pay}. Use pay.mean()"\nassert median_pay == 36.5, f"median_pay is {median_pay}. Use np.median(pay)"',
      hint: 'pay.mean() and np.median(pay)', sol: 'import numpy as np\n\npay = np.array([30, 32, 35, 38, 40, 400])\nmean_pay = pay.mean()\nmedian_pay = np.median(pay)\nprint(mean_pay, median_pay)',
      why: 'The mean (about 95.8) is higher than five of the six people earn. The median (36.5) describes a typical person much better when there is an outlier.' },
    { t: 'type', scene: { py: 'import numpy as np\n\nprint(np.std([2, 4, 4, 4, 5, 5, 7, 9]))' }, q: 'What will this print? (The mean of these numbers is 5.)', ans: ['2.0', '2'], ph: 'the output',
      hint: 'Average the squared distances from 5, then take the square root.',
      why: 'The squared distances from 5 are 9, 1, 1, 1, 0, 0, 4, 16. Their average is 4, and the square root of 4 is 2.' },
    { t: 'code', title: 'Correlation', q: 'Store the correlation between <code>hours</code> and <code>score</code> in <code>r</code>.',
      start: STUDY + '\nr = \nprint(r)\n',
      test: 'assert abs(r - 0.9943) < 0.001, f"r is {r}. Use df[\\"hours\\"].corr(df[\\"score\\"])"',
      hint: 'df["hours"].corr(df["score"])', sol: STUDY + '\nr = df["hours"].corr(df["score"])\nprint(r)',
      why: 'r is about 0.99, a very strong positive relationship in this small sample. With only six students, be careful about big conclusions.' },
    { t: 'code', title: 'Scatter plot', q: 'Draw a scatter plot with hours on the x-axis and score on the y-axis. Label both axes.',
      start: STUDY + 'import matplotlib.pyplot as plt\n\n# draw the scatter plot and label the axes\n\nplt.show()\n',
      test: 'import matplotlib.pyplot as plt\nassert plt.get_fignums(), "Draw a chart with plt.scatter(...)"\nax = plt.gca()\nassert len(ax.collections) > 0, "Use plt.scatter(df[\\"hours\\"], df[\\"score\\"]) to draw dots"\nassert ax.get_xlabel() and ax.get_ylabel(), "Label both axes with plt.xlabel(...) and plt.ylabel(...)"',
      hint: 'plt.scatter(df["hours"], df["score"]), then plt.xlabel("Hours") and plt.ylabel("Score")',
      sol: STUDY + 'import matplotlib.pyplot as plt\n\nplt.scatter(df["hours"], df["score"])\nplt.xlabel("Hours studied")\nplt.ylabel("Score")\nplt.show()',
      why: 'The dots rise from left to right: a positive relationship, matching the correlation of about 0.99.' },
    { t: 'multi', q: 'Which of these does <code>df.describe()</code> show for a number column? Choose all that apply.',
      a: ['The mean', 'The standard deviation', 'The min and max', 'The median (the 50% row)', 'Which rows are duplicates', 'A chart of the data'], c: [0, 1, 2, 3],
      why: 'describe() gives count, mean, std, min, the quartiles (25%, 50%, 75%) and max. It does not find duplicates or draw charts.' },
    { t: 'order', q: 'Put the lines in order to load a file and print the average score of each grade.',
      items: ['<code>import pandas as pd</code>', '<code>df = pd.read_csv("study.csv")</code>', '<code>by_grade = df.groupby("grade")["score"].mean()</code>', '<code>print(by_grade)</code>'],
      why: 'Import, load, group and summarize, then print.' },
    { t: 'type', q: 'Round 1 style: what is the mean minus the median of 1, 2, 3, 4 and 100? Type a whole number.', ans: ['19'], ph: 'a number',
      near: ['^0$', 'Compute each one: the mean is pulled up by 100.'], hint: 'The mean is 110 ÷ 5. The median is the middle value.',
      why: 'The mean is 110 ÷ 5 = 22 and the median is 3, so the difference is 19. Round 1 Part 1 asks quick questions like this without a computer.' }
  ],
  teacher: { classwork: { D: [
    { q: 'Which chart shows the relationship between two number columns?', a: ['Scatter plot', 'Bar chart', 'Pie chart', 'Line chart'], c: 0 },
    { q: 'A correlation of −0.8 between phone use and sleep means:', a: ['More phone use tends to go with less sleep', 'Phones cause sleep', 'There is no pattern', '80% of people sleep less'], c: 0 },
    { q: 'What does df.groupby("grade")["score"].mean() give?', a: ['The average score for each grade', 'The number of grades', 'The highest score', 'A sorted table'], c: 0 }
  ] } }
});
})(window.AIO);
