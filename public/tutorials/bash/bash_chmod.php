<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Bash Modify (chmod) - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Bash Modify (chmod)</h1>
        <p class="w3-text-grey">File Permissions</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Bash</span> is the most common Unix shell and command language — essential for system administration, automation, and scripting.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>File handling</strong> allows your program to read from and write to files on disk.</p><ul><li><strong>Read</strong> — Load data from a file</li><li><strong>Write</strong> — Save data to a new file</li><li><strong>Append</strong> — Add data to existing file</li><li><strong>Delete</strong> — Remove a file</li></ul><p>Always close files when done, or use context managers.</p> <p><p><strong>Conditional statements</strong> let your program make decisions. The <code>if</code> <span class="premium-highlight">statement</span> runs a block of code only when a <span class="premium-highlight">condition</span> is true.</p><ul><li><code>if</code> — Runs code if <span class="premium-highlight">condition</span> is true</li><li><code>else if</code> / <code>elif</code> — Checks another <span class="premium-highlight">condition</span></li><li><code>else</code> — Runs if no conditions were true</li></ul><p>This is the foundation of all program logic.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Bash Modify (chmod)</strong> defines the foundational rules of how it is written in Bash.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#!/bin/bash
AGE=18

if [ $AGE -ge 18 ]; then
  echo "Adult"
elif [ $AGE -ge 13 ]; then
  echo "Teenager"
else
  echo "Child"
fi

# String comparison
NAME="Alice"
if [ "$NAME" == "Alice" ]; then
  echo "Hello, Alice!"
fi

# File check
if [ -f "/etc/hosts" ]; then
  echo "/etc/hosts exists"
fi

# Multiple conditions
if [ $AGE -ge 18 ] && [ $AGE -lt 65 ]; then
  echo "Working age"
fi</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Bash Modify (chmod)</strong> as part of the <strong>File Permissions</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Bash implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>