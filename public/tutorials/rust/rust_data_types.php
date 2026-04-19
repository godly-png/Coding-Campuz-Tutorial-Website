<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rust Data Types - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Rust Data Types</h1>
        <p class="w3-text-grey">Rust Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Rust</span> prevents common bugs at compile time while delivering C-level performance. It guarantees memory safety without a garbage collector.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Data types</strong> define what kind of value a <span class="premium-highlight">variable</span> can hold.</p><p><strong>Common data types:</strong></p><ul><li><strong>Integer</strong> — Whole numbers (1, 42, -7)</li><li><strong>Float/Double</strong> — Decimal numbers (3.14, 0.5)</li><li><strong>String</strong> — Text ("Hello", 'World')</li><li><strong>Boolean</strong> — True or False</li><li><strong><span class="premium-highlight">Array</span>/List</strong> — Collection of values</li></ul><p>Understanding data types helps you write correct code and avoid bugs.</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Rust Data Types</strong> defines the foundational rules of how it is written in Rust.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>fn main() {
    // Integers
    let i8: i8 = 127;
    let i32: i32 = 42;
    let u64: u64 = 1000000;
    
    // Floats
    let f64: f64 = 3.14159;
    
    // Boolean
    let active: bool = true;
    
    // Character
    let emoji: char = '🦀';
    
    // String
    let name: &str = "Rust";
    let owned: String = String::from("Hello");
    
    println!("i32: {}, f64: {}", i32, f64);
    println!("bool: {}, char: {}", active, emoji);
    println!("str: {}, String: {}", name, owned);
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Rust Data Types</strong> as part of the <strong>Rust Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Rust implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>