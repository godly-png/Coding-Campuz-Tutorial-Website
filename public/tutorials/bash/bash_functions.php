<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Bash Functions - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Bash Functions</h1>
        <p class="w3-text-grey">Scripting</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Bash</span> is the most common Unix shell and command language — essential for system administration, automation, and scripting.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong><span class="premium-highlight">function</span></strong> is a reusable block of code that performs a specific task.</p><p><strong>Benefits:</strong></p><ul><li><strong>Reusability</strong> — Write once, use many times</li><li><strong>Organization</strong> — Break complex problems into pieces</li><li><strong>Testing</strong> — Test each <span class="premium-highlight">function</span> independently</li></ul><p><strong><span class="premium-highlight">Key</span> terms:</strong> Parameters (inputs), Return value (output), Calling (executing).</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Bash Functions</strong> defines the foundational rules of how it is written in Bash.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#!/bin/bash
# Functions
greet() {
  echo "Hello, $1!"
}

add() {
  echo $(($1 + $2))
}

# Function with return
is_even() {
  if [ $(($1 % 2)) -eq 0 ]; then
    return 0  # true
  else
    return 1  # false
  fi
}

greet "Alice"
greet "Bash"

RESULT=$(add 5 3)
echo "5 + 3 = $RESULT"

if is_even 4; then
  echo "4 is even"
fi</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Bash Functions</strong> as part of the <strong>Scripting</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Bash implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>