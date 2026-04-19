<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rust Borrowing - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Rust Borrowing</h1>
        <p class="w3-text-grey">Rust Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Rust</span> prevents common bugs at compile time while delivering C-level performance. It guarantees memory safety without a garbage collector.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Borrowing</strong> lets you reference data without taking ownership. Multiple reads OR one write at a time — this prevents data races.</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Rust Borrowing</strong> defines the foundational rules of how it is written in Rust.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>fn main() {
    let s = String::from("hello");
    
    // Immutable borrow
    let len = string_length(&s);
    println!("Length of '{}': {}", s, len);
    
    // Mutable borrow
    let mut text = String::from("Hello");
    add_world(&mut text);
    println!("{}", text);
}

fn string_length(s: &String) -> usize {
    s.len()
}

fn add_world(s: &mut String) {
    s.push_str(", World!");
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Rust Borrowing</strong> as part of the <strong>Rust Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Rust implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>