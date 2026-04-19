<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C Create Files - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C Create Files</h1>
        <p class="w3-text-grey">C Files</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>The <strong>CREATE</strong> <span class="premium-highlight">statement</span> creates database objects like tables, views, and indexes.</p> <p><p><strong>File handling</strong> allows your program to read from and write to files on disk.</p><ul><li><strong>Read</strong> — Load data from a file</li><li><strong>Write</strong> — Save data to a new file</li><li><strong>Append</strong> — Add data to existing file</li><li><strong>Delete</strong> — Remove a file</li></ul><p>Always close files when done, or use context managers.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C Create Files</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>

int main() {
    // Write to file
    FILE *f = fopen("test.txt", "w");
    if (f != NULL) {
        fprintf(f, "Hello, C!\n");
        fprintf(f, "File handling\n");
        fclose(f);
        printf("File written!\n");
    }
    
    // Read from file
    f = fopen("test.txt", "r");
    if (f != NULL) {
        char line[100];
        while (fgets(line, sizeof(line), f)) {
            printf("%s", line);
        }
        fclose(f);
    }
    
    return 0;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C Create Files</strong> as part of the <strong>C Files</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>