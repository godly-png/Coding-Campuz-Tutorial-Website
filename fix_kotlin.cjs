const fs = require('fs');
const file = 'src/content/codeGenExtra.js';
let content = fs.readFileSync(file, 'utf8');
const lines = content.split('\n');

// Line 192 (0-indexed: 191) - replace the entire bash default return
// Use string concatenation instead of template literal to avoid ${} issues
lines[191] = "  return '#!/bin/bash\\necho \"' + title + '\"\\nDATA=(10 20 30 40 50)\\nSUM=0\\nfor n in \"${DATA[@]}\"; do SUM=$((SUM + n)); done\\necho \"Sum: $SUM, Avg: $((SUM / ${#DATA[@]}))\"';";

content = lines.join('\n');
fs.writeFileSync(file, content);
console.log('Fixed bash default return on line 192');
