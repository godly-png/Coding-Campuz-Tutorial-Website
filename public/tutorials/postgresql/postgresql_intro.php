<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PostgreSQL Intro - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>PostgreSQL Intro</h1>
        <p class="w3-text-grey">PostgreSQL Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">PostgreSQL</span> is a powerful, open-source relational database known for standards compliance, extensibility, and advanced features.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><span class="premium-highlight">PostgreSQL</span> is one of the most widely-used technologies in software development. In this introduction, you'll understand what <span class="premium-highlight">PostgreSQL</span> is, why it matters, and how to get started.</p><p><strong>Why learn <span class="premium-highlight">PostgreSQL</span>?</strong></p><ul><li>High demand in the job market</li><li>Large community and extensive documentation</li><li>Powers real-world applications used by millions</li></ul><p>By the end of this lesson, you'll have a clear picture of what <span class="premium-highlight">PostgreSQL</span> can do and be ready to write your first code.</p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>PostgreSQL Intro</strong> defines the foundational rules of how it is written in PostgreSQL.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>-- PostgreSQL: PostgreSQL Intro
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
      <p>In this lesson, you explored <strong>PostgreSQL Intro</strong> as part of the <strong>PostgreSQL Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into PostgreSQL implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>