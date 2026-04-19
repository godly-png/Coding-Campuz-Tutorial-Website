<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TS Basic Generics - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>TS Basic Generics</h1>
        <p class="w3-text-grey">TypeScript tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">TypeScript</span> adds static typing to JavaScript, catching bugs at compile time and improving developer tooling and code quality.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Generics</strong> let you write code that works with any data type while maintaining type safety. Instead of writing separate functions for each type, write one generic version.</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>TS Basic Generics</strong> defines the foundational rules of how it is written in TypeScript.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>// TypeScript Generics
function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("Hello"));
console.log(identity<number>(42));

// Generic interface
interface Box<T> {
  value: T;
  label: string;
}

const numBox: Box<number> = { value: 42, label: "age" };
const strBox: Box<string> = { value: "hello", label: "greeting" };

console.log(`${numBox.label}: ${numBox.value}`);
console.log(`${strBox.label}: ${strBox.value}`);

// Generic constraint
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}
console.log(getLength("hello"));  // 5
console.log(getLength([1,2,3])); // 3</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>TS Basic Generics</strong> as part of the <strong>TypeScript tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into TypeScript implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>