<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rust While Loops - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Rust While Loops</h1>
        <p class="w3-text-grey">Rust Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Rust</span> prevents common bugs at compile time while delivering C-level performance. It guarantees memory safety without a garbage collector.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong>while <span class="premium-highlight">loop</span></strong> keeps running as long as its <span class="premium-highlight">condition</span> is true. Useful when you don't know how many iterations you need.</p><p><strong>Be careful:</strong> If the <span class="premium-highlight">condition</span> never becomes false, you'll create an <strong>infinite <span class="premium-highlight">loop</span></strong>!</p> <p><p><strong>Loops</strong> repeat a block of code multiple times. Instead of writing the same code 100 times, you write it once inside a <span class="premium-highlight">loop</span>.</p><ul><li><strong>For <span class="premium-highlight">loop</span></strong> — Runs a specific number of times</li><li><strong>While <span class="premium-highlight">loop</span></strong> — Runs as long as a <span class="premium-highlight">condition</span> is true</li><li><strong>For-each</strong> — Iterates over items in a collection</li></ul><p><strong><span class="premium-highlight">Loop</span> control:</strong> <code>break</code> (exit early), <code>continue</code> (skip iteration).</p></p> <p><p><strong><span class="premium-highlight">Object</span>-Oriented Programming (OOP)</strong> organizes code around objects. The four pillars are:</p><ul><li><strong>Encapsulation</strong> — Bundling data and methods</li><li><strong>Abstraction</strong> — Hiding complexity</li><li><strong>Inheritance</strong> — Reusing code from parent classes</li><li><strong>Polymorphism</strong> — Same interface, different behavior</li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Rust While Loops</strong> defines the foundational rules of how it is written in Rust.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>fn main() {
    // For loop with range
    for i in 0..5 {
        println!("Count: {}", i);
    }
    
    // Iterate over collection
    let fruits = vec!["apple", "banana", "cherry"];
    for fruit in &fruits {
        println!("Fruit: {}", fruit);
    }
    
    // While loop
    let mut n = 0;
    while n < 3 {
        println!("While: {}", n);
        n += 1;
    }
    
    // loop with break
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 10 { break count * 2; }
    };
    println!("Result: {}", result);
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Rust While Loops</strong> as part of the <strong>Rust Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Rust implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>