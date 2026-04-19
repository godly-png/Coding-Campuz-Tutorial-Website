/**
 * Code generators for Data Science topics.
 * NumPy, Pandas, SciPy, Matplotlib, Data Science concepts, Excel
 */

export const numpyCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `import numpy as np\n\n# Create a basic array\narr = np.array([1, 2, 3, 4, 5])\n\nprint("Array:", arr)\nprint("Type:", type(arr))\nprint("Shape:", arr.shape)`;
  if (t.includes('create') || t.includes('array')) return `import numpy as np\n\n# Creating arrays\na = np.zeros((2,2))   # Create an array of all zeros\nb = np.ones((1,2))    # Create an array of all ones\nc = np.full((2,2), 7) # Create a constant array\nd = np.eye(2)         # Create a 2x2 identity matrix\ne = np.random.random((2,2)) # Create an array with random values\n\nprint(e)`;
  if (t.includes('indexing') || t.includes('slicing')) return `import numpy as np\n\na = np.array([[1,2,3,4], [5,6,7,8], [9,10,11,12]])\n\n# Slicing\nb = a[:2, 1:3]\nprint("Slice:\\n", b)\n\n# Integer indexing\nprint("Element at [0,1]:", a[0, 1])`;
  if (t.includes('data type')) return `import numpy as np\n\nx = np.array([1, 2])\nprint("Int type:", x.dtype)\n\nx = np.array([1.0, 2.0])\nprint("Float type:", x.dtype)\n\nx = np.array([1, 2], dtype=np.int64)\nprint("Forced type:", x.dtype)`;
  if (t.includes('reshape')) return `import numpy as np\n\narr = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])\nnewarr = arr.reshape(4, 3)\n\nprint("Original shape:", arr.shape)\nprint("Reshaped:\\n", newarr)`;
  if (t.includes('math') || t.includes('arithmetic')) return `import numpy as np\n\nx = np.array([[1,2],[3,4]], dtype=np.float64)\ny = np.array([[5,6],[7,8]], dtype=np.float64)\n\nprint("Addition:\\n", x + y)\nprint("Square Root:\\n", np.sqrt(x))\nprint("Dot Product:", x.dot(y))`;
  return `import numpy as np\n\n# Tutorial: ${title}\nprint("Learning NumPy: ${title}")\narr = np.array([10, 20, 30, 40, 50])\nprint("Mean:", np.mean(arr))\nprint("Std Dev:", np.std(arr))`;
};

export const pandasCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `import pandas as pd\n\ndata = {\n  "calories": [420, 380, 390],\n  "duration": [50, 40, 45]\n}\n\n# Load data into a DataFrame\ndf = pd.DataFrame(data)\n\nprint("DataFrame Created:\\n", df)`;
  if (t.includes('dataframe')) return `import pandas as pd\n\ndata = {\n  "name": ["Alice", "Bob", "Charlie"],\n  "age": [25, 30, 35],\n  "city": ["New York", "London", "Paris"]\n}\n\ndf = pd.DataFrame(data)\nprint("Full DataFrame:\\n", df)\nprint("\\nColumns:", df.columns.tolist())\nprint("Shape:", df.shape)`;
  if (t.includes('series')) return `import pandas as pd\n\na = [1, 7, 2]\nmyvar = pd.Series(a, index = ["x", "y", "z"])\n\nprint("Pandas Series:\\n", myvar)\nprint("Value at index y:", myvar["y"])`;
  if (t.includes('csv')) return `import pandas as pd\n\n# Simulated CSV loading\n# df = pd.read_csv('data.csv')\n\nprint("Pandas can load data from CSV, Excel, SQL, and JSON with simple commands:")\nprint("df = pd.read_csv('filename.csv')")`;
  if (t.includes('cleaning') || t.includes('null')) return `import pandas as pd\n\ndf = pd.DataFrame({\n  "A": [1, 2, None, 4],\n  "B": [5, None, None, 8]\n})\n\nprint("Original with Nulls:\\n", df)\nprint("\\nCleaned (dropna):\\n", df.dropna())\nprint("\\nFilled (fillna(0)):\\n", df.fillna(0))`;
  if (t.includes('correlat')) return `import pandas as pd\n\ndf = pd.DataFrame({\n  "A": [1, 2, 3, 4, 5],\n  "B": [5, 4, 3, 2, 1],\n  "C": [2, 3, 2, 3, 2]\n})\n\nprint("Correlation Matrix:\\n", df.corr())`;
  if (t.includes('filter') || t.includes('query')) return `import pandas as pd\n\ndf = pd.DataFrame({\n  "Name": ["Alice", "Bob", "Charlie", "David"],\n  "Age": [25, 30, 35, 40]\n})\n\n# Filtering\nadults = df[df['Age'] > 30]\nprint("Adults (>30):\\n", adults)`;
  return `import pandas as pd\n\n# Tutorial: ${title}\nprint("Learning Pandas: ${title}")\ndf = pd.DataFrame({"X": [1,2,3], "Y": [4,5,6]})\nprint("Mean of X:", df['X'].mean())`;
};

export const scipyCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('constant')) return `from scipy import constants\n\nprint("Pi:", constants.pi)\nprint("Speed of light:", constants.c)\nprint("Plank constant:", constants.h)\nprint("Mile in meters:", constants.mile)`;
  return `from scipy import stats\nimport numpy as np\n\nprint("SciPy for ${title}")\nx = np.array([1, 2, 3, 4, 5, 2, 3, 3])\nprint("Mode:", stats.mode(x).mode)`;
};

export const matplotlibCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('line')) return `import matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.array([1, 2, 3, 4])\ny = np.array([3, 8, 1, 10])\n\nplt.plot(x, y)\n# plt.show()\nprint("Line plot code generated for ${title}")`;
  if (t.includes('scatter')) return `import matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.random.normal(5, 1, 100)\ny = np.random.normal(10, 2, 100)\n\nplt.scatter(x, y)\nprint("Scatter plot code generated for ${title}")`;
  if (t.includes('bar')) return `import matplotlib.pyplot as plt\nimport numpy as np\n\nx = ["A", "B", "C"]\ny = [10, 25, 15]\n\nplt.bar(x, y)\nprint("Bar chart code generated for ${title}")`;
  return `import matplotlib.pyplot as plt\n\n# Matplotlib: ${title}\nprint("Graphing ${title} with Matplotlib library.")`;
};

export const excelCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `Excel: Getting Started\n\n1. Select a Cell (A1)\n2. Enter Data: "Sales"\n3. Use Formulas: =SUM(B1:B10)\n4. Create Charts for visualization`;
  if (t.includes('function') || t.includes('formula')) return `Excel Formulas for ${title}\n\n=SUM(range)      - Addition\n=AVERAGE(range)  - Mean\n=COUNT(range)    - Count numbers\n=VLOOKUP(val, table, col, 0) - Search`;
  if (t.includes('if')) return `Excel Logical Formulas\n\n=IF(A1 > 50, "Pass", "Fail")\n=COUNTIF(B1:B20, ">100")\n=SUMIF(A1:A10, ">5", B1:B10)`;
  if (t.includes('chart') || t.includes('graph')) return `Excel Visualization\n\n1. Select Data Range\n2. Insert Tab -> Charts\n3. Choose: Bar, Line, or Pie Chart`;
  return `Topic: ${title}\n\nExcel Formula:\n=PROPER("${title}") -> Converts to Proper Case.\n=UPPER("${title}") -> ALL CAPS.`;
};


export const dataScienceCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('mean') || t.includes('median') || t.includes('mode')) return `import numpy as np\nfrom scipy import stats\n\nspeed = [99,86,87,88,111,86,103,87,94,78,77,85,86]\n\nprint("Mean:", np.mean(speed))\nprint("Median:", np.median(speed))\nprint("Mode:", stats.mode(speed).mode[0])`;
  return `import numpy as np\n\n# Data Science: ${title}\ndata = np.random.normal(5.0, 1.0, 1000)\nprint("Standard Deviation:", np.std(data))\nprint("Variance:", np.var(data))`;
};

export const googleSheetsCode = (title) => {
  return `Google Sheets: ${title}\n\nFeatures:\n- Real-time collaboration\n- cloud-based storage\n- =GOOGLEFINANCE() for stock data\n- Script Editor (Apps Script) support`;
};

export const appmlCode = (title) => {
  return `AppML (Application Modeling Language):\n\n<appml_config>\n  <datasource>Customers</datasource>\n  <view>${title}</view>\n</appml_config>\n\nLearn how AppML combines HTML, CSS, and HTTP for low-code apps.`;
};
