<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TS Conditional Types - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>TS Conditional Types</h1>
        <p class="w3-text-grey">TypeScript tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">TypeScript</span> adds static typing to JavaScript, catching bugs at compile time and improving developer tooling and code quality.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Conditions</strong> evaluate expressions to determine which path your program should take. They are the decision points in your code.</p><ul><li>Use comparison operators (==, !=, >, <)</li><li>Combine with logical operators (AND, OR, NOT)</li><li>Nest conditions for complex decisions</li></ul>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>TS Conditional Types</strong> defines the foundational rules of how it is written in TypeScript.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>// TypeScript Types
let name: string = "Alice";
let age: number = 25;
let active: boolean = true;
let items: string[] = ["a", "b", "c"];
let tuple: [string, number] = ["Alice", 25];

// Union types
let id: string | number = "abc";
id = 123; // Also valid

// Type alias
type Point = { x: number; y: number };
const p: Point = { x: 10, y: 20 };

console.log(`${name}, ${age}, active: ${active}`);
console.log(`Point: (${p.x}, ${p.y})`);</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>TS Conditional Types</strong> as part of the <strong>TypeScript tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into TypeScript implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>