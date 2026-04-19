import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateLessonContent } from '../src/contentGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYLLABUS_PATH = path.join(__dirname, '../w3schools_syllabus.json');
const TUTORIALS_BASE = path.join(__dirname, '../public/tutorials');

// Mapping from Syllabus Super-Category to Directory Name
// (Matching URL_MAPPING in App.jsx)
const TOPIC_MAPPING = {
  "Intro to HTML & CSS": "htmlcss",
  "Intro to Programming": "programming",
  "Data Science": "datascience",
  "Rust": "rust",
  "Bash": "bash",
  "HTML": "html",
  "CSS": "css",
  "Python": "python",
  "JavaScript": "javascript",
  "SQL": "sql",
  "PHP": "php",
  "Java": "java",
  "How To": "howto",
  "W3.CSS": "w3css",
  "C": "c",
  "C#": "csharp",
  "C++": "cpp",
  "React": "react",
  "MySQL": "mysql",
  "MongoDB": "mongodb",
  "ASP": "asp",
  "AI": "ai",
  "R": "r",
  "Kotlin": "kotlin",
  "Go": "go",
  "Swift": "swift",
  "Sass": "sass",
  "Vue": "vue",
  "Gen AI": "gen_ai",
  "SciPy": "python/scipy",
  "AWS": "aws",
  "XML": "xml",
  "Excel": "excel",
  "Django": "django",
  "jQuery": "jquery",
  "Cybersecurity": "cybersecurity",
  "Node.js": "nodejs",
  "Pandas": "python/pandas",
  "NumPy": "python/numpy",
  "DSA": "dsa",
  "TypeScript": "typescript",
  "Angular": "angular",
  "AngularJS": "angularjs",
  "Git": "git",
  "PostgreSQL": "postgresql"
};

async function generate() {
  console.log("Reading syllabus...");
  const syllabus = JSON.parse(fs.readFileSync(SYLLABUS_PATH, 'utf-8'));

  let totalFiles = 0;

  for (let [superCat, categories] of Object.entries(syllabus)) {
    superCat = superCat.trim(); // Critical fix for trailing spaces like 'Kotlin '
    const baseDir = TOPIC_MAPPING[superCat];
    if (!baseDir) {
      console.log(`Skipping super-category: ${superCat}`);
      continue;
    }

    const targetDir = path.join(TUTORIALS_BASE, baseDir);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    console.log(`Processing ${superCat} (${baseDir})...`);

    for (const [category, topics] of Object.entries(categories)) {
      if (!Array.isArray(topics)) continue;

      for (const topic of topics) {
        await processTopic(topic, superCat, category, baseDir, targetDir);
      }
    }
  }

  async function processTopic(topic, superCat, category, baseDir, targetDir) {
    if (!topic.title || topic.title === '...') return;

    // Use link to derive filename if possible, else use title
    let rawFilename = topic.link?.replace('.asp', '.html').split('/').pop() || 
                      topic.title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '.html';
    
    // Sanitize filename for Windows
    let filename = rawFilename.replace(/[?={}%]/g, '-').replace(/--+/g, '-');

    if (filename === '.html' || !filename) return;

    const filePath = path.join(targetDir, filename);
    
    // Skip if file is already large/custom (optional, but user wants full refresh)
    // if (fs.existsSync(filePath) && fs.statSync(filePath).size > 2000) return;

    const blocks = generateLessonContent(superCat, topic.title, category);
    const html = buildHtml(topic.title, category, superCat, blocks);

    fs.writeFileSync(filePath, html);
    totalFiles++;
    
    // Recurse for children
    if (topic.children && topic.children.length > 0) {
      for (const child of topic.children) {
        await processTopic(child, superCat, category, baseDir, targetDir);
      }
    }
  }

  function buildHtml(title, category, superCat, blocks) {
    let contentHtml = '';

    const introText = blocks.find(b => b.type === 'intro')?.content || '';
    
    const syntaxBlock = blocks.find(b => b.type === 'section_header' && b.content.match(/>Syntax<\/h2>/))?.content || '';
    
    const exampleHeader = blocks.find(b => b.type === 'section_header' && b.content.match(/>Example<\/h2>/))?.content || '';
    const exampleCode = blocks.find(b => (b.type === 'code_block' || b.type === 'compiler'))?.code || '';

    const summaryHeader = blocks.find(b => b.type === 'section_header' && b.content.match(/>Summary<\/h2>/))?.content || '';
    const summaryText = blocks.find(b => b.type === 'text' && (b.content.includes('tutorial') || b.content.includes('Summary') || b.content.includes('In this lesson')) )?.content || '';

    contentHtml = `
      <div class="w3-container w3-padding-32">
        <div class="intro-text">${introText}</div>
      </div>

      <div class="w3-container">
        ${syntaxBlock}
        <div class="w3-padding-16">
          ${blocks.find(b => b.type === 'text' && b.content.includes('Syntax'))?.content || ''}
        </div>
      </div>

      <div class="w3-container">
        ${exampleHeader}
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>${exampleCode}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        ${summaryHeader}
        <div class="w3-panel w3-light-grey w3-padding-16">
          ${summaryText}
        </div>
      </div>
    `;

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${title} - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>${title}</h1>
        <p class="w3-text-grey">${category}</p>
        ${contentHtml}
    </div>
</body>
</html>
`.trim();
  }

  console.log(`Done! Generated ${totalFiles} files.`);
}

generate().catch(console.error);
