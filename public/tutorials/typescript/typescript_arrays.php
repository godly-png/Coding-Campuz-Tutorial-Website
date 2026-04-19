<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TS Arrays - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>TS Arrays</h1>
        <p class="w3-text-grey">TypeScript tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">TypeScript</span> adds static typing to JavaScript, catching bugs at compile time and improving developer tooling and code quality.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>An <strong><span class="premium-highlight">array</span></strong> stores multiple values in a single <span class="premium-highlight">variable</span>. You can access elements by their index (position).</p><ul><li>Access elements by index (starting from 0)</li><li>Add or remove elements</li><li><span class="premium-highlight">Loop</span> through all elements</li><li>Sort, filter, and transform data</li></ul>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>TS Arrays</strong> defines the foundational rules of how it is written in TypeScript.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>// Arrays & Tuples
const numbers: number[] = [1, 2, 3, 4, 5];
const names: Array<string> = ["Alice", "Bob"];

console.log("Sum:", numbers.reduce((a, b) => a + b));
console.log("Names:", names.join(", "));

// Tuple
const pair: [string, number] = ["Alice", 25];
const [name, age] = pair;
console.log(`${name} is ${age}`);

// Readonly array
const frozen: readonly number[] = [1, 2, 3];
// frozen.push(4); // Error!</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>TS Arrays</strong> as part of the <strong>TypeScript tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into TypeScript implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>