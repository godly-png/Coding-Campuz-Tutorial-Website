<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Format Specifiers - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Format Specifiers</h1>
        <p class="w3-text-grey">C Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Forms</strong> collect user input: text fields, checkboxes, radio buttons, dropdowns, and submit buttons.</p> <p><p>A <strong>for <span class="premium-highlight">loop</span></strong> repeats code a specific number of times. It's the most common type of <span class="premium-highlight">loop</span>.</p><p>Use a for <span class="premium-highlight">loop</span> when you know how many times you want to repeat something, or when iterating through a collection.</p></p> <p><p><strong>Conditional statements</strong> let your program make decisions. The <code>if</code> <span class="premium-highlight">statement</span> runs a block of code only when a <span class="premium-highlight">condition</span> is true.</p><ul><li><code>if</code> — Runs code if <span class="premium-highlight">condition</span> is true</li><li><code>else if</code> / <code>elif</code> — Checks another <span class="premium-highlight">condition</span></li><li><code>else</code> — Runs if no conditions were true</li></ul><p>This is the foundation of all program logic.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Format Specifiers</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>

int main() {
    int age = 18;
    
    if (age >= 18) {
        printf("Adult\n");
    } else if (age >= 13) {
        printf("Teenager\n");
    } else {
        printf("Child\n");
    }
    
    // Ternary
    char *status = (age >= 18) ? "adult" : "minor";
    printf("Status: %s\n", status);
    
    return 0;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Format Specifiers</strong> as part of the <strong>C Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>