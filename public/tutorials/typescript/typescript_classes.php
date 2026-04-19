<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TS Classes - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>TS Classes</h1>
        <p class="w3-text-grey">TypeScript tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">TypeScript</span> adds static typing to JavaScript, catching bugs at compile time and improving developer tooling and code quality.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong><span class="premium-highlight">class</span></strong> is a blueprint for creating objects. It defines properties (data) and methods (behavior).</p><ul><li><strong><span class="premium-highlight">Class</span></strong> — The blueprint/template</li><li><strong><span class="premium-highlight">Object</span></strong> — An instance of a <span class="premium-highlight">class</span></li><li><strong>Properties</strong> — Data stored in the <span class="premium-highlight">object</span></li><li><strong>Methods</strong> — Functions belonging to the <span class="premium-highlight">object</span></li><li><strong>Constructor</strong> — Initializes the <span class="premium-highlight">object</span></li></ul>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>TS Classes</strong> defines the foundational rules of how it is written in TypeScript.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>// TypeScript Classes
class Animal {
  constructor(
    public name: string,
    protected sound: string
  ) {}
  
  speak(): string {
    return `${this.name} says ${this.sound}`;
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name, "Woof");
  }
  
  fetch(item: string): string {
    return `${this.name} fetches the ${item}`;
  }
}

const dog = new Dog("Buddy");
console.log(dog.speak());
console.log(dog.fetch("ball"));</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>TS Classes</strong> as part of the <strong>TypeScript tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into TypeScript implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>