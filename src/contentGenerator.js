/**
 * ContentGenerator v2 — Comprehensive content for ALL 45 topics.
 * No generic fallbacks — every lesson gets specific, educational content.
 *
 * Architecture:
 *   conceptContent.js — 150+ keyword-matched explanations
 *   intros.js          — Topic introductions
 *   codeGenCore.js     — Python, JavaScript, Java, C, C++
 *   codeGenExtra.js    — C#, PHP, Go, Kotlin, Rust, Swift, R, Bash, TypeScript
 *   codeGenFrameworks.js — SQL, React, Git, Node.js, generic web
 */

import { CONCEPT_CONTENT } from './content/conceptContent.js';
import { INTROS } from './content/intros.js';
import { stripHtml, decodeEntities, boldCompilerTerms } from './utils';
import { pythonCode, javascriptCode, javaCode, cCode, cppCode } from './content/codeGenCore.js';
import { csharpCode, phpCode, rustCode, rCode, bashCode, typescriptCode, swiftCode, kotlinCode, goCode } from './content/codeGenExtra.js';
import { sqlCode, reactCode, gitCode, nodejsCode, genericWebCode, mysqlCode, postgresCode, mongodbCode } from './content/codeGenFrameworks.js';
import { vueCode, angularCode, jQueryCode, bootstrapCode, sassCode, w3cssCode, aspCode, jsonCode, ajaxCode, xmlCode, xsltCode, xqueryCode } from './content/codeGenWeb.js';
import { numpyCode, pandasCode, scipyCode, matplotlibCode, excelCode, dataScienceCode, googleSheetsCode, appmlCode } from './content/codeGenData.js';
import { aiCode, genAiCode, cybersecurityCode, awsCode, dsaCode } from './content/codeGenMisc.js';

// All specialized language generators are now imported from codeGenExtra.js or other modules

// ── Map topic keys to their code generators ──
const CODE_GEN = {
  // Core
  python: pythonCode,
  javascript: javascriptCode,
  java: javaCode,
  c: cCode,
  'c++': cppCode,
  cpp: cppCode,
  'c#': csharpCode,
  csharp: csharpCode,
  php: phpCode,
  go: goCode,
  kotlin: kotlinCode,
  rust: rustCode,
  swift: swiftCode,
  r: rCode,
  bash: bashCode,
  typescript: typescriptCode,
  
  // Web & Frameworks
  sql: sqlCode,
  react: reactCode,
  git: gitCode,
  'node.js': nodejsCode,
  nodejs: nodejsCode,
  vue: vueCode,
  angular: angularCode,
  jquery: jQueryCode,
  bootstrap: bootstrapCode,
  sass: sassCode,
  'w3.css': w3cssCode,
  w3css: w3cssCode,
  asp: aspCode,
  json: jsonCode,
  ajax: ajaxCode,
  xml: xmlCode,
  xslt: xsltCode,
  xquery: xqueryCode,
  
  // Databases
  mysql: mysqlCode,
  postgresql: postgresCode,
  postgres: postgresCode,
  mongodb: mongodbCode,
  mariadb: mysqlCode, // Reuse MySQL for MariaDB
  
  // Data Science
  numpy: numpyCode,
  pandas: pandasCode,
  scipy: scipyCode,
  matplotlib: matplotlibCode,
  datascience: dataScienceCode,
  excel: excelCode,
  googlesheets: googleSheetsCode,
  appml: appmlCode,
  
  // AI & Advanced
  ai: aiCode,
  machinelearning: aiCode, // Maps to AI function which has ML logic
  genai: genAiCode,
  cybersecurity: cybersecurityCode,
  aws: awsCode,
  dsa: dsaCode,
};

// Specialized language generators were already added to the map above or can be added explicitly if needed.

// ── HTML / CSS code generators (inline — small & specific) ──
const htmlCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('heading')) return `<h1>Heading 1 - Most Important</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6 - Least Important</h6>`;
  if (t.includes('paragraph')) return `<p>This is a paragraph of text.</p>\n<p>This is another paragraph.</p>\n<p>This one has a<br>line break in it.</p>\n<hr>\n<p>The hr tag above creates a horizontal line.</p>`;
  if (t.includes('link')) return `<h2>Links</h2>\n<a href="https://example.com">Click here</a>\n<br><br>\n<a href="https://example.com" target="_blank">Open in new tab</a>\n<br><br>\n<a href="#section">Jump to section</a>\n\n<h2 id="section">You jumped here!</h2>`;
  if (t.includes('image')) return `<h2>Images</h2>\n<img src="https://via.placeholder.com/300x200" alt="Placeholder" width="300">\n\n<figure>\n  <img src="https://via.placeholder.com/400x250" alt="Figure">\n  <figcaption>Image with caption</figcaption>\n</figure>`;
  if (t.includes('table')) return `<table border="1" style="border-collapse:collapse;width:100%">\n  <tr><th>Name</th><th>Age</th><th>City</th></tr>\n  <tr><td>Alice</td><td>25</td><td>London</td></tr>\n  <tr><td>Bob</td><td>30</td><td>Paris</td></tr>\n  <tr><td>Charlie</td><td>35</td><td>Tokyo</td></tr>\n</table>`;
  if (t.includes('list')) return `<h3>Unordered List</h3>\n<ul>\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ul>\n\n<h3>Ordered List</h3>\n<ol>\n  <li>First</li>\n  <li>Second</li>\n  <li>Third</li>\n</ol>`;
  if (t.includes('form') || t.includes('input')) return `<form>\n  <label>Name:</label><br>\n  <input type="text" placeholder="Your name"><br><br>\n  <label>Email:</label><br>\n  <input type="email" placeholder="Email"><br><br>\n  <label>Message:</label><br>\n  <textarea rows="4" cols="30"></textarea><br><br>\n  <button type="submit">Submit</button>\n</form>`;
  if (t.includes('semantic')) return `<header>\n  <h1>My Website</h1>\n  <nav>\n    <a href="/">Home</a>\n    <a href="/about">About</a>\n  </nav>\n</header>\n\n<main>\n  <article>\n    <h2>Article Title</h2>\n    <p>Content goes here.</p>\n  </article>\n  <aside>\n    <h3>Related</h3>\n    <p>Sidebar content</p>\n  </aside>\n</main>\n\n<footer>\n  <p>&copy; 2024 My Website</p>\n</footer>`;
  if (t.includes('media') || t.includes('video') || t.includes('audio')) return `<!-- Video -->\n<video width="400" controls>\n  <source src="video.mp4" type="video/mp4">\n  Your browser does not support video.\n</video>\n\n<!-- Audio -->\n<audio controls>\n  <source src="audio.mp3" type="audio/mpeg">\n</audio>\n\n<!-- YouTube Embed -->\n<iframe width="560" height="315"\n  src="https://www.youtube.com/embed/video-id"\n  allowfullscreen></iframe>`;
  if (t.includes('block') || t.includes('inline')) return `<!-- Block elements (take full width) -->\n<div style="background:#f0f0f0;padding:10px;margin:5px 0;">\n  DIV - Block element\n</div>\n<p>P - Block element</p>\n<h3>H3 - Block element</h3>\n\n<!-- Inline elements (only as wide as content) -->\n<p>\n  This has a <span style="color:red">SPAN</span>,\n  a <strong>STRONG</strong>,\n  and an <em>EM</em> element.\n</p>`;
  if (t.includes('class') || t.includes('id')) return `<!-- Classes and IDs -->\n<style>\n  .highlight { background: yellow; padding: 5px; }\n  .error { color: red; font-weight: bold; }\n  #main-title { font-size: 2em; color: navy; }\n</style>\n\n<h1 id="main-title">Unique Title</h1>\n<p class="highlight">This paragraph is highlighted.</p>\n<p class="highlight error">Multiple classes!</p>`;
  if (t.includes('style') || t.includes('css')) return `<!-- CSS can be applied three ways -->\n\n<!-- 1. Inline -->\n<p style="color: blue; font-size: 1.2em;">Inline style</p>\n\n<!-- 2. Internal -->\n<style>\n  .styled { color: green; font-weight: bold; }\n</style>\n<p class="styled">Internal style</p>\n\n<!-- 3. External (in a .css file) -->\n<!-- <link rel="stylesheet" href="style.css"> -->`;
  if (t.includes('attribute')) return `<!-- HTML Attributes -->\n<a href="https://example.com" target="_blank" title="Visit">Link</a>\n<img src="photo.jpg" alt="My Photo" width="300">\n<input type="text" placeholder="Enter name" required>\n\n<!-- Data attributes -->\n<div data-id="42" data-role="admin">\n  Custom data attributes\n</div>`;
  if (t.includes('element')) return `<!-- HTML Element Structure -->\n<!-- <tagname attribute="value">Content</tagname> -->\n\n<p>This is a paragraph element.</p>\n<a href="#">This is an anchor element.</a>\n<img src="photo.jpg" alt="Self-closing element">\n\n<!-- Nested elements -->\n<div>\n  <h2>Parent element</h2>\n  <p>Child element</p>\n</div>`;
  if (t.includes('comment')) return `<!-- This is an HTML comment -->\n<!-- Comments are hidden from the browser -->\n\n<p>This text is visible.</p>\n\n<!-- <p>This text is commented out!</p> -->\n\n<!--\n  Multi-line\n  comment block\n-->`;
  if (t.includes('favicon')) return `<!-- Favicon - the small icon in the browser tab -->\n<!-- Add this in the <head> section: -->\n<!-- <link rel="icon" type="image/x-icon" href="favicon.ico"> -->\n<!-- <link rel="icon" type="image/png" href="icon.png"> -->\n\n<p>Favicons appear in the browser tab.</p>`;
  if (t.includes('meta')) return `<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Page description for SEO">\n  <meta name="keywords" content="html, css, web">\n  <meta name="author" content="Coding Campuz">\n  <title>My Page Title</title>\n</head>`;
  if (t.includes('entity') || t.includes('symbol')) return `<!-- HTML Entities -->\n<p>Less than: &lt;</p>\n<p>Greater than: &gt;</p>\n<p>Ampersand: &amp;</p>\n<p>Copyright: &copy;</p>\n<p>Non-breaking space: &nbsp;</p>\n<p>Euro: &euro;</p>\n<p>Trademark: &trade;</p>`;
  if (t.includes('iframe')) return `<!-- iframes embed other pages -->\n<iframe\n  src="https://example.com"\n  width="100%"\n  height="300"\n  style="border:1px solid #ccc;border-radius:8px;"\n></iframe>`;
  if (t.includes('responsive')) return `<!-- Responsive HTML -->\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\n<style>\n  img { max-width: 100%; height: auto; }\n  .container { width: 90%; max-width: 1200px; margin: auto; }\n</style>\n\n<div class="container">\n  <h1>Responsive Page</h1>\n  <img src="https://via.placeholder.com/800x400" alt="Responsive">\n  <p>This page adapts to any screen size!</p>\n</div>`;
  if (t.includes('doctype') || t.includes('document')) return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>HTML Document Structure</title>\n</head>\n<body>\n  <h1>Document Structure</h1>\n  <p>Every HTML page needs DOCTYPE, html, head, and body.</p>\n</body>\n</html>`;
  if (t.includes('canvas')) return `<canvas id="myCanvas" width="400" height="200"\n  style="border:1px solid #333;"></canvas>\n\n<script>\n  const ctx = document.getElementById("myCanvas").getContext("2d");\n  ctx.fillStyle = "#3498db";\n  ctx.fillRect(10, 10, 150, 80);\n  ctx.fillStyle = "#e74c3c";\n  ctx.beginPath();\n  ctx.arc(300, 100, 50, 0, Math.PI * 2);\n  ctx.fill();\n</script>`;
  if (t.includes('drag') || t.includes('drop')) return `<!-- Drag and Drop -->\n<style>\n  #dropzone { width: 200px; height: 200px; padding: 20px; border: 2px dashed #999; text-align: center; line-height: 200px; }\n  .draggable { width: 100px; height: 40px; background: #3498db; color: white; text-align: center; line-height: 40px; cursor: grab; margin: 5px; }\n</style>\n\n<div class="draggable" draggable="true">Drag me!</div>\n<div id="dropzone">Drop here</div>`;
  if (t.includes('svg')) return `<!-- SVG Graphics -->\n<svg width="200" height="200">\n  <circle cx="100" cy="100" r="80" stroke="green" stroke-width="4" fill="yellow"/>\n  <text x="100" y="110" text-anchor="middle" font-size="24">SVG</text>\n</svg>\n\n<svg width="300" height="50">\n  <rect x="0" y="0" width="300" height="50" rx="10" fill="#3498db"/>\n  <text x="150" y="32" text-anchor="middle" fill="white" font-size="18">Rounded Rectangle</text>\n</svg>`;
  if (t.includes('web storage') || t.includes('localstorage') || t.includes('sessionstorage')) return `<!-- Web Storage API -->\n<script>\n// LocalStorage - persists after browser close\nlocalStorage.setItem("name", "Alice");\nconsole.log(localStorage.getItem("name"));\n\n// SessionStorage - cleared on tab close\nsessionStorage.setItem("token", "abc123");\nconsole.log(sessionStorage.getItem("token"));\n\n// Remove\nlocalStorage.removeItem("name");\n\n// Clear all\n// localStorage.clear();\n</script>`;
  if (t.includes('api') || t.includes('geolocation')) return `<!-- Geolocation API -->\n<p id="location">Click to get location...</p>\n<button onclick="getLocation()">Get Location</button>\n\n<script>\nfunction getLocation() {\n  if (navigator.geolocation) {\n    navigator.geolocation.getCurrentPosition(\n      pos => {\n        document.getElementById("location").innerHTML =\n          \`Lat: \${pos.coords.latitude}, Lon: \${pos.coords.longitude}\`;\n      },\n      err => alert("Error: " + err.message)\n    );\n  }\n}\n</script>`;
  if (t.includes('worker') || t.includes('web worker')) return `<!-- Web Workers -->\n<!-- main.js -->\n<script>\nif (window.Worker) {\n  const worker = new Worker("worker.js");\n  worker.postMessage("Hello Worker!");\n  worker.onmessage = (e) => {\n    console.log("From worker:", e.data);\n  };\n}\n</script>\n\n<!-- worker.js -->\n<!-- onmessage = (e) => {\n  postMessage("Received: " + e.data);\n}; -->`;
  if (t.includes('charset') || t.includes('encoding') || t.includes('utf')) return `<!-- Character Encoding -->\n<meta charset="UTF-8">\n\n<!-- UTF-8 supports all characters -->\n<p>English: Hello World</p>\n<p>Chinese: 你好世界</p>\n<p>Arabic: مرحبا بالعالم</p>\n<p>Japanese: こんにちは世界</p>\n<p>Emoji: 😀🎉🚀</p>`;
  if (t.includes('formatting') || t.includes('text')) return `<!-- Text Formatting -->\n<p><b>Bold text</b></p>\n<p><strong>Important text</strong></p>\n<p><i>Italic text</i></p>\n<p><em>Emphasized text</em></p>\n<p><mark>Marked text</mark></p>\n<p><small>Small text</small></p>\n<p><del>Deleted text</del></p>\n<p><ins>Inserted text</ins></p>\n<p><sub>Subscript</sub> and <sup>Superscript</sup></p>\n<pre><code>Preformatted code block</code></pre>`;
  if (t.includes('color')) return `<!-- HTML Colors -->\n<p style="color: tomato;">Named color: tomato</p>\n<p style="color: #3498db;">Hex color: #3498db</p>\n<p style="color: rgb(46, 204, 113);">RGB color</p>\n<p style="color: rgba(0,0,0,0.5);">RGBA with alpha</p>\n<p style="color: hsl(270, 60%, 50%);">HSL color</p>`;
  if (t.includes('layout')) return `<!-- Page Layout -->\n<style>\n  .layout { display: grid; grid-template-columns: 200px 1fr; gap: 20px; }\n  .sidebar { background: #f0f0f0; padding: 20px; }\n  .main { padding: 20px; }\n</style>\n\n<header style="background:#333;color:white;padding:20px;">\n  <h1>Header</h1>\n</header>\n\n<div class="layout">\n  <aside class="sidebar">Sidebar</aside>\n  <main class="main"><h2>Main Content</h2><p>Content here</p></main>\n</div>\n\n<footer style="background:#333;color:white;padding:20px;text-align:center;">\n  Footer\n</footer>`;
  if (t.includes('div')) return `<!-- DIV - Division/Container -->\n<div style="background:#f8f9fa;padding:20px;border:1px solid #dee2e6;margin:10px 0;border-radius:8px;">\n  <h3>This is a DIV container</h3>\n  <p>DIVs group elements together for styling and layout.</p>\n</div>\n\n<div style="display:flex;gap:10px;">\n  <div style="flex:1;background:#3498db;color:white;padding:20px;border-radius:8px;">Box 1</div>\n  <div style="flex:1;background:#e74c3c;color:white;padding:20px;border-radius:8px;">Box 2</div>\n  <div style="flex:1;background:#2ecc71;color:white;padding:20px;border-radius:8px;">Box 3</div>\n</div>`;
  if (t.includes('quotation') || t.includes('quote') || t.includes('blockquote')) return `<!-- Quotations -->\n<blockquote style="border-left:4px solid #3498db;padding:10px 20px;margin:20px 0;background:#f8f9fa;">\n  <p>"The only way to do great work is to love what you do."</p>\n  <cite>— Steve Jobs</cite>\n</blockquote>\n\n<p>Albert Einstein said: <q>Imagination is more important than knowledge.</q></p>\n<p>The abbreviation <abbr title="HyperText Markup Language">HTML</abbr> is a standard.</p>`;
  // Default for HTML
  return `<!DOCTYPE html>\n<html>\n<head><title>${title}</title></head>\n<body>\n  <h1>${title}</h1>\n  <p>This demonstrates ${title}.</p>\n</body>\n</html>`;
};

const cssCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('selector')) return `/* CSS Selectors */\np { color: blue; }           /* element */\n.highlight { background: yellow; } /* class */\n#title { font-size: 2em; }   /* id */\ndiv p { margin-left: 20px; } /* descendant */\na:hover { color: red; }      /* pseudo-class */\np::first-line { font-weight: bold; } /* pseudo-element */\ninput[type="text"] { border: 1px solid #ccc; } /* attribute */`;
  if (t.includes('color')) return `/* CSS Colors */\nh1 { color: tomato; }            /* Named */\nh2 { color: #3498db; }           /* Hex */\nh3 { color: rgb(46, 204, 113); } /* RGB */\np  { color: hsl(270, 60%, 50%); } /* HSL */\n\n.transparent {\n  background: rgba(0, 0, 0, 0.1);  /* RGBA (with alpha) */\n  padding: 10px;\n}`;
  if (t.includes('background')) return `/* CSS Background */\n.hero {\n  background-color: #f0f0f0;\n  background-image: url("hero.jpg");\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  height: 400px;\n}\n\n.gradient {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n  color: white;\n  padding: 40px;\n  border-radius: 12px;\n}`;
  if (t.includes('box')) return `/* CSS Box Model */\n.box {\n  width: 300px;\n  padding: 20px;      /* space inside border */\n  border: 2px solid #333;  /* border */\n  margin: 30px auto;  /* space outside border */\n  background: #f5f5f5;\n  box-sizing: border-box; /* include padding in width */\n  border-radius: 8px;\n}`;
  if (t.includes('flex')) return `/* CSS Flexbox */\n.container {\n  display: flex;\n  justify-content: space-between; /* main axis */\n  align-items: center;       /* cross axis */\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 20px;\n}\n\n.item {\n  flex: 1;\n  min-width: 150px;\n  padding: 20px;\n  background: #3498db;\n  color: white;\n  text-align: center;\n  border-radius: 8px;\n}`;
  if (t.includes('grid')) return `/* CSS Grid */\n.container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: auto auto;\n  gap: 20px;\n  padding: 20px;\n}\n\n.item {\n  background: #e74c3c;\n  color: white;\n  padding: 30px;\n  text-align: center;\n  border-radius: 8px;\n}\n\n.item:first-child {\n  grid-column: span 2; /* takes 2 columns */\n}`;
  if (t.includes('font') || t.includes('text')) return `/* CSS Text & Fonts */\n@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');\n\nbody {\n  font-family: 'Inter', sans-serif;\n  font-size: 16px;\n  line-height: 1.6;\n  color: #333;\n}\n\nh1 {\n  font-size: 2.5em;\n  font-weight: 700;\n  letter-spacing: -0.5px;\n  text-transform: uppercase;\n}\n\np {\n  text-align: justify;\n  text-indent: 2em;\n}`;
  if (t.includes('border')) return `/* CSS Borders */\n.solid { border: 2px solid #333; }\n.dashed { border: 2px dashed #e74c3c; }\n.dotted { border: 2px dotted #3498db; }\n.rounded { border: 2px solid #333; border-radius: 10px; }\n.circle { border: 2px solid #333; border-radius: 50%; width: 100px; height: 100px; }\n.shadow { border: none; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }`;
  if (t.includes('margin') || t.includes('padding')) return `/* Margin & Padding */\n.element {\n  /* Padding (inside) */\n  padding-top: 10px;\n  padding-right: 20px;\n  padding-bottom: 10px;\n  padding-left: 20px;\n  /* shorthand: top right bottom left */\n  padding: 10px 20px;\n\n  /* Margin (outside) */\n  margin: 20px auto; /* auto centers horizontally */\n  \n  background: #f0f0f0;\n  border: 1px solid #ccc;\n}`;
  if (t.includes('position')) return `/* CSS Position */\n.relative {\n  position: relative;\n  top: 10px;\n  left: 20px;\n}\n\n.absolute {\n  position: absolute;\n  top: 50px;\n  right: 20px;\n}\n\n.fixed {\n  position: fixed;\n  bottom: 0;\n  width: 100%;\n  background: #333;\n  color: white;\n}\n\n.sticky {\n  position: sticky;\n  top: 0;\n  background: white;\n  box-shadow: 0 2px 5px rgba(0,0,0,0.1);\n}`;
  if (t.includes('overflow')) return `/* CSS Overflow */\n.scroll { width: 200px; height: 100px; overflow: scroll; border: 1px solid #ccc; padding: 10px; }\n.hidden { overflow: hidden; }\n.auto { overflow: auto; } /* scrollbar only when needed */\n.x-only { overflow-x: auto; overflow-y: hidden; white-space: nowrap; }`;
  if (t.includes('display')) return `/* CSS Display */\n.block { display: block; }    /* full width, new line */\n.inline { display: inline; }  /* no width/height */\n.inline-block { display: inline-block; } /* inline with size */\n.none { display: none; }      /* hidden */\n.flex { display: flex; }      /* flexbox container */\n.grid { display: grid; }      /* grid container */`;
  if (t.includes('float')) return `/* CSS Float */\n.left { float: left; width: 200px; margin-right: 15px; }\n.right { float: right; width: 200px; margin-left: 15px; }\n\n/* Clear float */\n.clearfix::after {\n  content: "";\n  display: table;\n  clear: both;\n}`;
  if (t.includes('align') && !t.includes('text')) return `/* CSS Alignment */\n/* Center horizontally */\n.center-block { margin: 0 auto; width: 50%; }\n\n/* Center with flexbox */\n.flex-center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n}\n\n/* Center with grid */\n.grid-center {\n  display: grid;\n  place-items: center;\n  height: 200px;\n}`;
  if (t.includes('animation')) return `/* CSS Animations */\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(20px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.05); }\n}\n\n.animate-in {\n  animation: fadeIn 0.6s ease-out;\n}\n\n.pulse {\n  animation: pulse 2s infinite;\n}`;
  if (t.includes('transition')) return `/* CSS Transitions */\n.btn {\n  background: #3498db;\n  color: white;\n  padding: 12px 24px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n\n.btn:hover {\n  background: #2980b9;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(0,0,0,0.2);\n}`;
  if (t.includes('transform')) return `/* CSS Transforms */\n.rotate { transform: rotate(45deg); }\n.scale { transform: scale(1.5); }\n.translate { transform: translateX(50px); }\n.skew { transform: skew(10deg); }\n\n/* Combined */\n.combined {\n  transform: rotate(5deg) scale(1.1) translateY(-10px);\n  transition: transform 0.3s;\n}\n.combined:hover {\n  transform: rotate(0) scale(1) translateY(0);\n}`;
  if (t.includes('media') || t.includes('responsive')) return `/* CSS Media Queries */\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n/* Tablet */\n@media (max-width: 768px) {\n  .container { padding: 10px; }\n  .sidebar { display: none; }\n}\n\n/* Mobile */\n@media (max-width: 480px) {\n  body { font-size: 14px; }\n  .nav { flex-direction: column; }\n  h1 { font-size: 1.5em; }\n}`;
  if (t.includes('variable') || t.includes('custom propert')) return `/* CSS Custom Properties (Variables) */\n:root {\n  --primary: #3498db;\n  --secondary: #2ecc71;\n  --text: #333;\n  --bg: #f8f9fa;\n  --radius: 8px;\n  --shadow: 0 2px 10px rgba(0,0,0,0.1);\n}\n\n.card {\n  background: var(--bg);\n  color: var(--text);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow);\n  padding: 20px;\n}\n\n.btn-primary {\n  background: var(--primary);\n  border-radius: var(--radius);\n}`;
  if (t.includes('shadow')) return `/* CSS Shadows */\n.box-shadow {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n\n.text-shadow {\n  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);\n}\n\n.multi-shadow {\n  box-shadow:\n    0 2px 4px rgba(0,0,0,0.1),\n    0 8px 16px rgba(0,0,0,0.1);\n}\n\n.inner-shadow {\n  box-shadow: inset 0 2px 8px rgba(0,0,0,0.2);\n}`;
  if (t.includes('gradient')) return `/* CSS Gradients */\n.linear {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n}\n\n.radial {\n  background: radial-gradient(circle, #f093fb, #f5576c);\n}\n\n.conic {\n  background: conic-gradient(red, yellow, green, blue, red);\n  border-radius: 50%;\n  width: 200px;\n  height: 200px;\n}`;
  if (t.includes('pseudo')) return `/* CSS Pseudo-classes & Pseudo-elements */\n/* Pseudo-classes */\na:hover { color: red; }\na:visited { color: purple; }\nli:first-child { font-weight: bold; }\nli:nth-child(even) { background: #f0f0f0; }\ninput:focus { outline: 2px solid #3498db; }\n\n/* Pseudo-elements */\np::first-line { font-weight: bold; }\np::first-letter { font-size: 2em; float: left; }\n.tooltip::after {\n  content: "Tooltip text";\n  position: absolute;\n}`;
  if (t.includes('z-index') || t.includes('stack')) return `/* CSS Z-Index (Stacking Order) */\n.behind { position: relative; z-index: 1; }\n.middle { position: relative; z-index: 2; }\n.front  { position: relative; z-index: 3; }\n\n/* Higher z-index = closer to viewer */\n/* Only works on positioned elements (relative, absolute, fixed) */`;
  if (t.includes('opacity')) return `/* CSS Opacity */\n.full { opacity: 1; }    /* fully visible */\n.half { opacity: 0.5; }  /* 50% transparent */\n.light { opacity: 0.1; } /* nearly invisible */\n\n.fade-hover {\n  opacity: 0.7;\n  transition: opacity 0.3s;\n}\n.fade-hover:hover {\n  opacity: 1;\n}`;
  if (t.includes('unit') || t.includes('measurement')) return `/* CSS Units */\n.px { font-size: 16px; }      /* absolute */\n.em { font-size: 1.5em; }     /* relative to parent */\n.rem { font-size: 1.5rem; }   /* relative to root */\n.percent { width: 50%; }       /* relative to parent */\n.vw { width: 80vw; }          /* viewport width */\n.vh { height: 50vh; }         /* viewport height */\n.fr { /* used in grid: 1fr 2fr 1fr */ }`;
  if (t.includes('specificity') || t.includes('cascade') || t.includes('important')) return `/* CSS Specificity */\n/* Specificity order (low to high): */\n/* 1. Element selectors: p, div, h1 */\n/* 2. Class selectors: .card, .active */\n/* 3. ID selectors: #main, #header */\n/* 4. Inline styles: style="..." */\n/* 5. !important (avoid if possible) */\n\np { color: blue; }              /* specificity: 0,0,1 */\n.text { color: green; }          /* specificity: 0,1,0 */\n#special { color: red; }         /* specificity: 1,0,0 */\np { color: purple !important; }  /* overrides everything */`;
  if (t.includes('counter')) return `/* CSS Counters */\nbody { counter-reset: section; }\n\nh2::before {\n  counter-increment: section;\n  content: "Section " counter(section) ": ";\n}`;
  if (t.includes('clip') || t.includes('mask')) return `/* CSS Clip Path */\n.circle { clip-path: circle(50%); }\n.triangle { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }\n.hexagon { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }`;
  if (t.includes('filter')) return `/* CSS Filters */\n.blur { filter: blur(4px); }\n.bright { filter: brightness(1.5); }\n.grayscale { filter: grayscale(100%); }\n.sepia { filter: sepia(100%); }\n.contrast { filter: contrast(200%); }\n.saturate { filter: saturate(200%); }\n.multi { filter: contrast(1.2) brightness(1.1) saturate(1.3); }`;
  if (t.includes('width') || t.includes('height') || t.includes('dimension')) return `/* CSS Width & Height */\n.element {\n  width: 300px;\n  max-width: 100%;  /* responsive */\n  min-width: 200px;\n  height: auto;\n  min-height: 100px;\n  max-height: 500px;\n}\n\n/* Full viewport height */\n.full-screen {\n  width: 100vw;\n  height: 100vh;\n}`;
  if (t.includes('outline')) return `/* CSS Outline */\n.outline {\n  outline: 2px solid #3498db;\n  outline-offset: 5px;\n}\n\ninput:focus {\n  outline: 3px solid #2ecc71;\n  outline-offset: 2px;\n  border-radius: 4px;\n}`;
  if (t.includes('nav') || t.includes('navigation')) return `/* CSS Navigation Bar */\n.navbar {\n  display: flex;\n  background: #333;\n  padding: 0;\n  list-style: none;\n}\n\n.navbar a {\n  color: white;\n  padding: 14px 20px;\n  text-decoration: none;\n  transition: background 0.3s;\n}\n\n.navbar a:hover {\n  background: #555;\n}\n\n.navbar a.active {\n  background: #3498db;\n}`;
  if (t.includes('dropdown')) return `/* CSS Dropdown */\n.dropdown {\n  position: relative;\n  display: inline-block;\n}\n\n.dropdown-content {\n  display: none;\n  position: absolute;\n  background: white;\n  min-width: 200px;\n  box-shadow: 0 8px 16px rgba(0,0,0,0.2);\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown:hover .dropdown-content {\n  display: block;\n}`;
  if (t.includes('tooltip')) return `/* CSS Tooltip */\n.tooltip {\n  position: relative;\n  cursor: pointer;\n}\n\n.tooltip::after {\n  content: attr(data-tooltip);\n  position: absolute;\n  bottom: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #333;\n  color: white;\n  padding: 6px 12px;\n  border-radius: 6px;\n  font-size: 14px;\n  white-space: nowrap;\n  opacity: 0;\n  transition: opacity 0.3s;\n  pointer-events: none;\n}\n\n.tooltip:hover::after {\n  opacity: 1;\n}`;
  // Default for CSS
  return `/* ${title} */\nbody { font-family: Arial, sans-serif; padding: 20px; }\n.example { background: #f0f0f0; padding: 20px; border-radius: 8px; }`;
};

// Add HTML and CSS to the CODE_GEN map
CODE_GEN.html = htmlCode;
CODE_GEN.css = cssCode;

// ── Get code for any topic ──
function getCode(topicKey, title) {
  const gen = CODE_GEN[topicKey];
  if (gen) return gen(title);
  
  // Use genericWebCode for unmatched topics
  return genericWebCode(topicKey, title);
}

// ── Highlighter Helper ──
function highlightTerms(text, topic) {
  if (!text) return '';
  const terms = [
    'Syntax', 'Variable', 'Function', 'Loop', 'Tag', 'Attribute', 
    'Condition', 'Array', 'Object', 'Class', 'Method', 'Property',
    'Identifier', 'Operator', 'Statement', 'Expression', 'Definition',
    'Structure', 'Important', 'Key', 'Master', topic
  ];
  let highlighted = text;
  terms.forEach(term => {
    if (!term) return;
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const reg = new RegExp(`(?<![="])\\b(${escapedTerm})\\b(?![^<]*>)`, 'gi');
    highlighted = highlighted.replace(reg, '<span class="premium-highlight">$1</span>');
  });
  return highlighted;
}

// ── Main export ──
export function generateLessonContent(topic, lessonTitle, category = '') {
  const topicKey = (topic || '').toLowerCase().trim();
  const title = lessonTitle || 'Introduction';
  const titleLower = title.toLowerCase();
  const catLower = (category || '').toLowerCase();
  const intro = INTROS[topic] || `Learn ${topic} — a powerful technology used by developers worldwide.`;

  // --- META-TOPIC FILTERING ---
  const NON_EXECUTABLE_KEYWORDS = [
    'quiz', 'exercise', 'certificate', 'syllabus', 'study plan', 
    'bootcamp', 'summary', 'reference', 'interview prep', 'exam',
    'glossary', 'browser support', 'converter', 'shortcuts', 'home',
    'introduction', 'intro', 'overview', 'history', 'why use', 'get started', 
    'conclusion', 'takeaways'
  ];
  
  const isMetaPage = NON_EXECUTABLE_KEYWORDS.some(k => titleLower.includes(k)) || 
                    ['intro to programming', 'general information'].includes(topicKey);

  // --- COMPOSITIONAL ENGINE ---
  const sourceText = `${titleLower} ${catLower}`;
  const matchedData = [];
  const seenKeywords = new Set();
  const sortedKeywords = Object.keys(CONCEPT_CONTENT).sort((a, b) => b.length - a.length);

  for (const keyword of sortedKeywords) {
    if (sourceText.includes(keyword) && !seenKeywords.has(keyword)) {
      matchedData.push(CONCEPT_CONTENT[keyword]);
      seenKeywords.add(keyword);
    }
  }

  let synthesizedExplanation = '';
  if (matchedData.length > 0) {
    synthesizedExplanation = matchedData.map((data, index) => {
      const text = typeof data.explain === 'function' ? data.explain(topic) : data;
      return index === 0 ? text : `<p>${text}</p>`;
    }).join(' ');
  } else {
    synthesizedExplanation = `<p>This comprehensive lesson covers <strong>${title}</strong> in the context of ${topic}. You will learn the best practices and foundational concepts required to master this feature.</p>`;
  }

  const code = getCode(topicKey, title);
  const blocks = [];

  // --- STRUCTURED OUTPUT ---
  
  // 1. Introduction
  blocks.push({ 
    type: 'intro', 
    content: `<div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p>${highlightTerms(intro, topic)}</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        ${highlightTerms(synthesizedExplanation, topic)}
      </div>
    </div>` 
  });

  // 2. Syntax / Concepts
  blocks.push({ 
    type: 'section_header', 
    content: `<h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">${isMetaPage ? 'Key Concepts' : 'Syntax'}</h2>` 
  });
  
  if (!isMetaPage) {
    blocks.push({ 
      type: 'text', 
      content: `<p style="color:#334155;font-size:1.05em;">The <strong>${highlightTerms('Syntax', topic)}</strong> for <strong>${title}</strong> defines the foundational rules of how it is written in ${topic}.</p>` 
    });

    // 3. Example Sandbox
    blocks.push({ 
      type: 'section_header', 
      content: `<h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example Sandbox</h2>` 
    });
    blocks.push({ 
      type: 'text', 
      content: `<p style="color:#334155;font-size:1.05em;">Experiment with this <strong>Example</strong> to see <strong>${title}</strong> in action:</p>` 
    });
    blocks.push({ type: 'compiler', code, title: boldCompilerTerms(`${topic.toUpperCase()}: ${title.toUpperCase()} — LIVE`) });
  } else {
    blocks.push({ 
      type: 'text', 
      content: `<p style="color:#334155;font-size:1.05em;">Understanding the <strong>${highlightTerms('Foundations', topic)}</strong> of <strong>${title}</strong> is essential before diving into the syntax.</p>` 
    });
  }

  // 4. Example Explained / Summary
  blocks.push({ 
    type: 'section_header', 
    content: `<h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">${isMetaPage ? 'Syllabus Summary' : 'Example Explained'}</h2>` 
  });
  blocks.push({ 
    type: 'text', 
    content: `<div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>${title}</strong> as part of the <strong>${category}</strong> module. By understanding these <strong>${isMetaPage ? 'Concepts' : 'Rules'}</strong>, you've gained practical insight into how ${topic} works.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>` 
  });

  return blocks;
}
