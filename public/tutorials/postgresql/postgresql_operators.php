<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PostgreSQL Operators - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>PostgreSQL Operators</h1>
        <p class="w3-text-grey">PostgreSQL Syntax</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">PostgreSQL</span> is a powerful, open-source relational database known for standards compliance, extensibility, and advanced features.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Operators</strong> are symbols that perform operations on values and variables.</p><p><strong>Types of operators:</strong></p><ul><li><strong>Arithmetic:</strong> + - * / % (math)</li><li><strong>Comparison:</strong> == != > < >= <= (comparisons)</li><li><strong>Logical:</strong> AND, OR, NOT (combine conditions)</li><li><strong>Assignment:</strong> = += -= *= /= (assign values)</li></ul> <p><p><strong><span class="premium-highlight">Syntax</span></strong> is the set of rules that defines how <span class="premium-highlight">PostgreSQL</span> programs are written. Think of it like grammar in a language — if you don't follow the rules, the computer won't understand your code.</p><p><strong><span class="premium-highlight">Key</span> <span class="premium-highlight">syntax</span> rules in <span class="premium-highlight">PostgreSQL</span>:</strong></p><ul><li>Every <span class="premium-highlight">statement</span> must follow the correct <span class="premium-highlight">structure</span></li><li>Capitalization matters (most languages are case-sensitive)</li><li>Missing brackets, quotes, or semicolons will cause errors</li><li>Indentation improves readability (and is required in some languages)</li></ul><p>Don't worry about memorizing everything — you'll learn the <span class="premium-highlight">syntax</span> naturally as you practice.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>PostgreSQL Operators</strong> defines the foundational rules of how it is written in PostgreSQL.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>-- PostgreSQL: PostgreSQL Operators
SELECT version();

CREATE TABLE IF NOT EXISTS inventory (
  id SERIAL PRIMARY KEY,
  item_name TEXT NOT NULL,
  quantity INTEGER DEFAULT 0
);

INSERT INTO inventory (item_name, quantity) 
VALUES ('Laptop', 10), ('Mouse', 50)
ON CONFLICT (id) DO NOTHING;

SELECT * FROM inventory;</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>PostgreSQL Operators</strong> as part of the <strong>PostgreSQL Syntax</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into PostgreSQL implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>