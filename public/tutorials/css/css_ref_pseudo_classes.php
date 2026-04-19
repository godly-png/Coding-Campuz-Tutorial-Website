<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CSS Pseudo-classes - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>CSS Pseudo-classes</h1>
        <p class="w3-text-grey">CSS References</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">CSS</span> (Cascading Style Sheets) controls the visual presentation of web pages — layout, colors, fonts, animations, and responsive design.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong>reference</strong> is an alias for an existing <span class="premium-highlight">variable</span>. Changes through the reference affect the original <span class="premium-highlight">variable</span>.</p> <p><p><strong>Pseudo-classes</strong> (:hover, :focus, :nth-child) and <strong>pseudo-elements</strong> (::before, ::after) style elements based on state or position.</p></p> <p><p>A <strong><span class="premium-highlight">class</span></strong> is a blueprint for creating objects. It defines properties (data) and methods (behavior).</p><ul><li><strong><span class="premium-highlight">Class</span></strong> — The blueprint/template</li><li><strong><span class="premium-highlight">Object</span></strong> — An instance of a <span class="premium-highlight">class</span></li><li><strong>Properties</strong> — Data stored in the <span class="premium-highlight">object</span></li><li><strong>Methods</strong> — Functions belonging to the <span class="premium-highlight">object</span></li><li><strong>Constructor</strong> — Initializes the <span class="premium-highlight">object</span></li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>CSS Pseudo-classes</strong> defines the foundational rules of how it is written in CSS.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>/* CSS Pseudo-classes & Pseudo-elements */
/* Pseudo-classes */
a:hover { color: red; }
a:visited { color: purple; }
li:first-child { font-weight: bold; }
li:nth-child(even) { background: #f0f0f0; }
input:focus { outline: 2px solid #3498db; }

/* Pseudo-elements */
p::first-line { font-weight: bold; }
p::first-letter { font-size: 2em; float: left; }
.tooltip::after {
  content: "Tooltip text";
  position: absolute;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>CSS Pseudo-classes</strong> as part of the <strong>CSS References</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into CSS implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>