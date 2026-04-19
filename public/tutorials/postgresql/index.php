<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PostgreSQL Home - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>PostgreSQL Home</h1>
        <p class="w3-text-grey">PostgreSQL Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">PostgreSQL</span> is a powerful, open-source relational database known for standards compliance, extensibility, and advanced features.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>Welcome to the <span class="premium-highlight">PostgreSQL</span> course on CodeForge! This is your starting point for mastering <span class="premium-highlight">PostgreSQL</span> from scratch.</p><p>This course is designed for <strong>complete beginners</strong>. No prior experience is needed.</p><ul><li>Each lesson builds on the previous one</li><li>Every concept has interactive code examples</li><li>You can edit and run code directly in your browser</li></ul><p>Use the sidebar navigation to explore topics, or click <strong>"Continue Learning"</strong> to follow the recommended path.</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>PostgreSQL Home</strong> defines the foundational rules of how it is written in PostgreSQL.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>-- PostgreSQL: PostgreSQL Home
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
      <p>In this lesson, you explored <strong>PostgreSQL Home</strong> as part of the <strong>PostgreSQL Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into PostgreSQL implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>