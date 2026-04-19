<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PostgreSQL Joins - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>PostgreSQL Joins</h1>
        <p class="w3-text-grey">PostgreSQL Syntax</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">PostgreSQL</span> is a powerful, open-source relational database known for standards compliance, extensibility, and advanced features.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong>JOIN</strong> clause is used to combine rows from two or more tables, based on a related column between them.</p><ul><li><strong>INNER JOIN</strong> — Returns records that have matching values in both tables</li><li><strong>LEFT JOIN</strong> — Returns all records from the left table, and the matched records from the right table</li><li><strong>RIGHT JOIN</strong> — Returns all records from the right table, and the matched records from the left table</li><li><strong>FULL JOIN</strong> — Returns all records when there is a match in either left or right table</li></ul> <p><p><strong><span class="premium-highlight">Syntax</span></strong> is the set of rules that defines how <span class="premium-highlight">PostgreSQL</span> programs are written. Think of it like grammar in a language — if you don't follow the rules, the computer won't understand your code.</p><p><strong><span class="premium-highlight">Key</span> <span class="premium-highlight">syntax</span> rules in <span class="premium-highlight">PostgreSQL</span>:</strong></p><ul><li>Every <span class="premium-highlight">statement</span> must follow the correct <span class="premium-highlight">structure</span></li><li>Capitalization matters (most languages are case-sensitive)</li><li>Missing brackets, quotes, or semicolons will cause errors</li><li>Indentation improves readability (and is required in some languages)</li></ul><p>Don't worry about memorizing everything — you'll learn the <span class="premium-highlight">syntax</span> naturally as you practice.</p></p> <p><p><strong>JOIN</strong> combines rows from two or more tables based on a related column.</p><ul><li><strong>INNER JOIN</strong> — Matching rows only</li><li><strong>LEFT JOIN</strong> — All from left + matching from right</li><li><strong>RIGHT JOIN</strong> — All from right + matching from left</li><li><strong>FULL JOIN</strong> — All rows from both tables</li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>PostgreSQL Joins</strong> defines the foundational rules of how it is written in PostgreSQL.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>-- PostgreSQL: PostgreSQL Joins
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
      <p>In this lesson, you explored <strong>PostgreSQL Joins</strong> as part of the <strong>PostgreSQL Syntax</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into PostgreSQL implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>