<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rust Vectors - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Rust Vectors</h1>
        <p class="w3-text-grey">Rust Data Structures</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Rust</span> prevents common bugs at compile time while delivering C-level performance. It guarantees memory safety without a garbage collector.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        The <span class="premium-highlight">structure</span> of <span class="premium-highlight">Rust</span> code determines how data flows and how logic is organized. A clean, well-defined <span class="premium-highlight">structure</span> leads to more maintainable and scalable applications. <p><p>A <strong>vector</strong> is a dynamic <span class="premium-highlight">array</span> that can grow and shrink. Vectors provide fast random access and automatic memory management.</p></p> <p><p>A <strong>struct</strong> groups related data under one name. It's a fundamental building block for organizing complex data without methods/behavior.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Rust Vectors</strong> defines the foundational rules of how it is written in Rust.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>fn main() {
    let mut nums: Vec<i32> = vec![1, 2, 3];
    
    nums.push(4);
    nums.push(5);
    
    println!("Vector: {:?}", nums);
    println!("Length: {}", nums.len());
    println!("First: {}", nums[0]);
    
    // Iterate
    for n in &nums {
        print!("{} ", n);
    }
    println!();
    
    // Functional
    let doubled: Vec<i32> = nums.iter().map(|x| x * 2).collect();
    println!("Doubled: {:?}", doubled);
    
    let sum: i32 = nums.iter().sum();
    println!("Sum: {}", sum);
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Rust Vectors</strong> as part of the <strong>Rust Data Structures</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Rust implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>