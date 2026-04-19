<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>String Functions - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>String Functions</h1>
        <p class="w3-text-grey">C Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong><span class="premium-highlight">function</span></strong> is a reusable block of code that performs a specific task.</p><p><strong>Benefits:</strong></p><ul><li><strong>Reusability</strong> — Write once, use many times</li><li><strong>Organization</strong> — Break complex problems into pieces</li><li><strong>Testing</strong> — Test each <span class="premium-highlight">function</span> independently</li></ul><p><strong><span class="premium-highlight">Key</span> terms:</strong> Parameters (inputs), Return value (output), Calling (executing).</p> <p><p>A <strong>string</strong> is a sequence of characters — basically, text. Strings are one of the most commonly used data types.</p><p><strong>What you can do with strings:</strong></p><ul><li>Concatenate (join) strings together</li><li>Find the length of a string</li><li>Extract parts (slicing/substring)</li><li>Convert case (upper/lower)</li><li>Search and replace text</li><li>Split and join</li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>String Functions</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>
#include <string.h>

int main() {
    char greeting[] = "Hello, C!";
    
    printf("String: %s\n", greeting);
    printf("Length: %d\n", (int)strlen(greeting));
    
    // Copy
    char copy[20];
    strcpy(copy, greeting);
    printf("Copy: %s\n", copy);
    
    // Concatenate
    char full[40] = "Hello";
    strcat(full, ", World!");
    printf("Concat: %s\n", full);
    
    // Compare
    printf("Equal: %d\n", strcmp("abc", "abc") == 0);
    
    return 0;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>String Functions</strong> as part of the <strong>C Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>