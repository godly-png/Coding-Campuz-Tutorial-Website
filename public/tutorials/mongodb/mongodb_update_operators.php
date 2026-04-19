<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>MongoDB Update Operators - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>MongoDB Update Operators</h1>
        <p class="w3-text-grey">MongoDB Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">MongoDB</span> is a NoSQL document database that stores data as flexible JSON-like documents, ideal for modern web applications.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Operators</strong> are symbols that perform operations on values and variables.</p><p><strong>Types of operators:</strong></p><ul><li><strong>Arithmetic:</strong> + - * / % (math)</li><li><strong>Comparison:</strong> == != > < >= <= (comparisons)</li><li><strong>Logical:</strong> AND, OR, NOT (combine conditions)</li><li><strong>Assignment:</strong> = += -= *= /= (assign values)</li></ul> <p><p>The <strong>UPDATE</strong> <span class="premium-highlight">statement</span> modifies existing records. Always use WHERE to target specific records!</p></p> <p><p><strong>Date and time</strong> handling lets you work with calendar dates, timestamps, and time calculations.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>MongoDB Update Operators</strong> defines the foundational rules of how it is written in MongoDB.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>// MongoDB Shell: MongoDB Update Operators
db.users.insertMany([
  { name: "Alice", age: 25, active: true },
  { name: "Bob", age: 30, active: false }
]);

// Query
db.users.find({ age: { $gt: 20 } }).sort({ name: 1 });

// Update
db.users.updateOne({ name: "Alice" }, { $set: { age: 26 } });</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>MongoDB Update Operators</strong> as part of the <strong>MongoDB Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into MongoDB implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>