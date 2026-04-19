/**
 * Code generators for Miscellaneous and Advanced topics.
 * AI, Gen AI, Cybersecurity, AWS, DSA
 */

export const aiCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `# Artificial Intelligence Introduction\n# AI is the simulation of human intelligence by machines.\n\nprint("AI Domains:")\nprint("- Machine Learning")\nprint("- Natural Language Processing")\nprint("- Computer Vision")\nprint("- Robotics")`;
  if (t.includes('machine learning')) return `# Machine Learning Concept\n# supervised, unsupervised, reinforcement learning\n\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\n# Data: Size of house (sqft) vs Price ($)\nX = np.array([[1000], [1500], [2000], [2500]])\ny = np.array([200000, 300000, 400000, 500000])\n\nmodel = LinearRegression().fit(X, y)\nprediction = model.predict([[1800]])\nprint(f"Predicted price for 1800 sqft: \${prediction[0]:.2f}")`;
  return `# AI Concept: ${title}\nprint("Exploring ${title} in the field of Artificial Intelligence.")`;
};

export const genAiCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('prompt')) return `### Prompt Engineering Strategy: ${title}\n\n1. Role: "You are a senior software architect."\n2. Task: "Explain the concept of ${title}."\n3. Format: "Use a table to compare pros and cons."\n4. Constraint: "Keep it under 200 words."`;
  if (t.includes('chatgpt')) return `# Integrating with Generative AI (Conceptual)\nimport openai\n\ndef ask_ai(prompt):\n    # This matches the OpenAI API v1.0+\n    response = openai.chat.completions.create(\n      model="gpt-3.5-turbo",\n      messages=[{"role": "user", "content": prompt}]\n    )\n    return response.choices[0].message.content\n\nprint("Generative AI is transforming development!")`;
  return `# Generative AI: ${title}\n# Focus on creating new content using LLMs and Diffusion models.`;
};

export const cybersecurityCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('sql injection')) return `# Cybersecurity: Preventing SQL Injection\n# BAD: query = "SELECT * FROM users WHERE id = " + user_id\n# GOOD (Parameterized):\n\ncursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))\nprint("Using parameterized queries prevents SQL injection.")`;
  if (t.includes('hash') || t.includes('password')) return `# Password Security\nimport hashlib, os\n\npassword = "mypassword123"\nsalt = os.urandom(32)\nkey = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, 100000)\n\nprint(f"Password protected using PBKDF2 with SHA-256 and salt.")`;
  return `# Cyber Security Topic: ${title}\necho "[PROTECT] Implementing security measures for ${title}..."`;
};

export const awsCode = (title) => {
  return `# AWS Cloud Infrastructure: ${title}\n# Common Services: S3, EC2, Lambda, DynamoDB\n\nimport boto3\n\n# Example: List S3 buckets\n# s3 = boto3.client('s3')\n# response = s3.list_buckets()\n\nprint("AWS provides scalable cloud computing solutions.")`;
};

export const dsaCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('bubble')) return `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr\n\nprint("Bubble Sorted:", bubble_sort([64, 34, 25, 12, 22]))`;
  if (t.includes('link') && t.includes('list')) return `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n\n# Linked List overcomes contiguous memory limitations of arrays.`;
  return `# Data Structures & Algorithms: ${title}\nprint("Optimizing code efficiency for ${title}...")`;
};

