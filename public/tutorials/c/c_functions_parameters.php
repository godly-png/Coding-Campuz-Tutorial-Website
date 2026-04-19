<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C Function Parameters - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C Function Parameters</h1>
        <p class="w3-text-grey">C Functions</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Parameters</strong> are variables listed in a <span class="premium-highlight">function</span> <span class="premium-highlight">definition</span>. <strong>Arguments</strong> are the actual values passed when calling the <span class="premium-highlight">function</span>.</p><ul><li>Required parameters</li><li>Default parameters</li><li><span class="premium-highlight">Variable</span>-length parameters (*args, **kwargs)</li></ul> <p><p>A <strong><span class="premium-highlight">function</span></strong> is a reusable block of code that performs a specific task.</p><p><strong>Benefits:</strong></p><ul><li><strong>Reusability</strong> — Write once, use many times</li><li><strong>Organization</strong> — Break complex problems into pieces</li><li><strong>Testing</strong> — Test each <span class="premium-highlight">function</span> independently</li></ul><p><strong><span class="premium-highlight">Key</span> terms:</strong> Parameters (inputs), Return value (output), Calling (executing).</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C Function Parameters</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>

// Function declaration
int add(int a, int b) {
    return a + b;
}

void greet(char *name) {
    printf("Hello, %s!\n", name);
}

// Pass by pointer
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    printf("5 + 3 = %d\n", add(5, 3));
    greet("Alice");
    
    int x = 10, y = 20;
    printf("Before: x=%d, y=%d\n", x, y);
    swap(&x, &y);
    printf("After: x=%d, y=%d\n", x, y);
    
    return 0;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C Function Parameters</strong> as part of the <strong>C Functions</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>