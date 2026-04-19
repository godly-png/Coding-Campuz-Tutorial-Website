<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TS Functions - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>TS Functions</h1>
        <p class="w3-text-grey">TypeScript tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">TypeScript</span> adds static typing to JavaScript, catching bugs at compile time and improving developer tooling and code quality.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong><span class="premium-highlight">function</span></strong> is a reusable block of code that performs a specific task.</p><p><strong>Benefits:</strong></p><ul><li><strong>Reusability</strong> — Write once, use many times</li><li><strong>Organization</strong> — Break complex problems into pieces</li><li><strong>Testing</strong> — Test each <span class="premium-highlight">function</span> independently</li></ul><p><strong><span class="premium-highlight">Key</span> terms:</strong> Parameters (inputs), Return value (output), Calling (executing).</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>TS Functions</strong> defines the foundational rules of how it is written in TypeScript.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>// TypeScript Functions
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => a * b;

// Optional & default parameters
function greet(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

// Rest parameters
function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}

console.log(`5+3 = ${add(5, 3)}`);
console.log(`4*6 = ${multiply(4, 6)}`);
console.log(greet("TypeScript"));
console.log(`Sum: ${sum(1, 2, 3, 4, 5)}`);</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>TS Functions</strong> as part of the <strong>TypeScript tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into TypeScript implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>