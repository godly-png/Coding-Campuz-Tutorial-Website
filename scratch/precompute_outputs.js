import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import crypto from 'crypto';

// Import generators
import { pythonCode, javascriptCode, javaCode, cCode, cppCode } from '../src/content/codeGenCore.js';
import { csharpCode, phpCode, rustCode, rCode, bashCode, typescriptCode } from '../src/content/codeGenExtra.js';
import { sqlCode, reactCode, gitCode, nodejsCode, genericWebCode, mysqlCode, postgresCode, mongodbCode } from '../src/content/codeGenFrameworks.js';
import { vueCode, angularCode, jQueryCode, bootstrapCode, sassCode, w3cssCode, aspCode, jsonCode, ajaxCode, xmlCode, xsltCode, xqueryCode } from '../src/content/codeGenWeb.js';
import { numpyCode, pandasCode, scipyCode, matplotlibCode, excelCode, dataScienceCode, googleSheetsCode, appmlCode } from '../src/content/codeGenData.js';
import { aiCode, genAiCode, cybersecurityCode, awsCode, dsaCode } from '../src/content/codeGenMisc.js';

// Mapping
const CODE_GEN = {
  python: pythonCode, javascript: javascriptCode, java: javaCode, c: cCode, cpp: cppCode,
  csharp: csharpCode, php: phpCode, rust: rustCode, r: rCode, bash: bashCode, typescript: typescriptCode,
  sql: sqlCode, react: reactCode, git: gitCode, nodejs: nodejsCode, vue: vueCode, angular: angularCode,
  jquery: jQueryCode, bootstrap: bootstrapCode, sass: sassCode, w3css: w3cssCode, asp: aspCode,
  json: jsonCode, ajax: ajaxCode, xml: xmlCode, xslt: xsltCode, xquery: xqueryCode,
  mysql: mysqlCode, postgresql: postgresCode, mongodb: mongodbCode,
  numpy: numpyCode, pandas: pandasCode, scipy: scipyCode, matplotlib: matplotlibCode,
  excel: excelCode, datascience: dataScienceCode, googlesheets: googleSheetsCode, appml: appmlCode,
  ai: aiCode, genai: genAiCode, cybersecurity: cybersecurityCode, aws: awsCode, dsa: dsaCode
};

const syllabus = JSON.parse(fs.readFileSync('w3schools_syllabus.json', 'utf8'));
const cache = {};

function getHash(code) {
    // Normalizing code for consistent lookup
    return code.trim().replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
}

function runCode(code, topic) {
    const t = topic.toLowerCase();
    const tempFile = path.join('scratch', `temp_${Date.now()}_${Math.random().toString(36).slice(2)}`);
    try {
        if (t === 'python' || t === 'numpy' || t === 'pandas' || t === 'scipy' || t === 'datascience') {
            const fileName = tempFile + '.py';
            fs.writeFileSync(fileName, code);
            const result = execSync(`python ${fileName}`, { timeout: 5000 }).toString();
            fs.unlinkSync(fileName);
            return result.trim();
        }
        if (t === 'javascript' || t === 'nodejs' || t === 'node.js') {
            const fileName = tempFile + '.js';
            fs.writeFileSync(fileName, code);
            const result = execSync(`node ${fileName}`, { timeout: 5000 }).toString();
            fs.unlinkSync(fileName);
            return result.trim();
        }
    } catch (e) {
        if (fs.existsSync(tempFile + '.py')) fs.unlinkSync(tempFile + '.py');
        if (fs.existsSync(tempFile + '.js')) fs.unlinkSync(tempFile + '.js');
        return null;
    }
    return null;
}

console.log('--- Starting Compiler Precomputation ---');

for (const [topicName, syllabusData] of Object.entries(syllabus)) {
    const topicKey = topicName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const generator = CODE_GEN[topicKey];
    
    if (!generator) continue;

    console.log(`Processing Topic: ${topicName}`);

    // Flatten syllabus items
    const lessons = [];
    Object.values(syllabusData).forEach(categoryLessons => {
        categoryLessons.forEach(lesson => {
            lessons.push(lesson.title);
            if (lesson.children) {
                lesson.children.forEach(child => lessons.push(child.title));
            }
        });
    });

    for (const title of lessons) {
        const code = generator(title);
        if (!code) continue;

        const hash = getHash(code);
        if (cache[hash]) continue;

        const output = runCode(code, topicKey);
        if (output !== null) {
            cache[hash] = output;
        }
    }
}

const outputPath = path.join('src', 'content', 'compilerCache.json');
fs.writeFileSync(outputPath, JSON.stringify(cache, null, 2));

console.log(`--- Finished! Cache wrote to ${outputPath} ---`);
console.log(`Precomputed ${Object.keys(cache).length} code snippets.`);
