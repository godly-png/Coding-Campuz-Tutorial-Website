<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Bash Secure Copy (scp) - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Bash Secure Copy (scp)</h1>
        <p class="w3-text-grey">Networking</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Bash</span> is the most common Unix shell and command language — essential for system administration, automation, and scripting.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>This comprehensive lesson covers <strong><span class="premium-highlight">Bash</span> Secure Copy (scp)</strong> in the context of <span class="premium-highlight">Bash</span>. You will learn the best practices and foundational concepts required to <span class="premium-highlight">master</span> this feature.</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Bash Secure Copy (scp)</strong> defines the foundational rules of how it is written in Bash.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#!/bin/bash
# cp - copy files and directories
echo "cp commands:"
echo "cp file1 file2       - copy file"
echo "cp -r dir1 dir2      - copy directory"
echo "cp -i file1 file2    - interactive (ask before overwrite)"
echo "cp -v file1 file2    - verbose"
echo "cp *.txt backup/     - copy multiple files"

echo "\nDemo:"
echo "Hello" > /tmp/original.txt
cp /tmp/original.txt /tmp/copy.txt
cat /tmp/copy.txt
rm -f /tmp/original.txt /tmp/copy.txt</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Bash Secure Copy (scp)</strong> as part of the <strong>Networking</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Bash implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>