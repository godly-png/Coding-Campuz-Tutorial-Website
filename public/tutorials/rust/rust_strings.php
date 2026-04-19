<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rust Strings - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Rust Strings</h1>
        <p class="w3-text-grey">Rust Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Rust</span> prevents common bugs at compile time while delivering C-level performance. It guarantees memory safety without a garbage collector.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong>string</strong> is a sequence of characters — basically, text. Strings are one of the most commonly used data types.</p><p><strong>What you can do with strings:</strong></p><ul><li>Concatenate (join) strings together</li><li>Find the length of a string</li><li>Extract parts (slicing/substring)</li><li>Convert case (upper/lower)</li><li>Search and replace text</li><li>Split and join</li></ul>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Rust Strings</strong> defines the foundational rules of how it is written in Rust.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>fn main() {
    // String (owned, heap)
    let mut s = String::from("Hello");
    s.push_str(", Rust!");
    println!("{}", s);
    println!("Length: {}", s.len());
    println!("Contains: {}", s.contains("Rust"));
    println!("Upper: {}", s.to_uppercase());
    
    // &str (borrowed, stack)
    let slice: &str = &s[0..5];
    println!("Slice: {}", slice);
    
    // Format
    let name = "World";
    let greeting = format!("Hello, {}!", name);
    println!("{}", greeting);
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Rust Strings</strong> as part of the <strong>Rust Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Rust implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>