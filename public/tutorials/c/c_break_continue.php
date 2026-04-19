<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C Break/Continue - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C Break/Continue</h1>
        <p class="w3-text-grey">C Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>The <strong>continue</strong> <span class="premium-highlight">statement</span> skips the rest of the current iteration and jumps to the next one. Use it to skip certain values without stopping the entire <span class="premium-highlight">loop</span>.</p> <p><p>The <strong>break</strong> <span class="premium-highlight">statement</span> exits a <span class="premium-highlight">loop</span> immediately, regardless of the <span class="premium-highlight">loop</span> <span class="premium-highlight">condition</span>. Use it when you've found what you're looking for or need to stop early.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C Break/Continue</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>

int main() {
    printf("C Break/Continue\n");
    
    int data[] = {10, 20, 30, 40, 50};
    int n = 5, sum = 0;
    for (int i = 0; i < n; i++) sum += data[i];
    printf("Sum: %d, Avg: %d\n", sum, sum/n);
    
    return 0;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C Break/Continue</strong> as part of the <strong>C Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>