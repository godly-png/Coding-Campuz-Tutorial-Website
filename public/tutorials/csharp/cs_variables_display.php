<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Display Variables - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Display Variables</h1>
        <p class="w3-text-grey">C# Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p>C# is a modern, versatile language by Microsoft for Windows apps, Unity games, web backends with ASP.NET, and cross-platform development.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong><span class="premium-highlight">variable</span></strong> is a named container that stores a value in your program's memory. You can think of it as a labeled box.</p><p><strong><span class="premium-highlight">Key</span> concepts:</strong></p><ul><li><strong>Declaration</strong> — Creating the <span class="premium-highlight">variable</span></li><li><strong>Assignment</strong> — Giving it a value</li><li><strong>Reassignment</strong> — Changing the value later</li></ul><p>Variables can store different types of data: numbers, text, booleans, and more.</p><p><strong>Naming rules:</strong></p><ul><li>Must start with a letter or underscore</li><li>Cannot contain spaces or special characters</li><li>Should be descriptive (e.g., <code>userName</code> not <code>x</code>)</li></ul> <p><p>The <strong>display</strong> <span class="premium-highlight">property</span> controls how elements render: block, inline, inline-block, flex, grid, and none.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Display Variables</strong> defines the foundational rules of how it is written in C#.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>using System;

class Program {
  static void Main() {
    string name = "Alice";
    int age = 25;
    double height = 5.6;
    bool isStudent = true;
    
    Console.WriteLine($"Name: {name}");
    Console.WriteLine($"Age: {age}");
    Console.WriteLine($"Height: {height}");
    Console.WriteLine($"Student: {isStudent}");
    
    // var for type inference
    var message = "Hello!";
    Console.WriteLine(message);
    
    // const
    const double PI = 3.14159;
    Console.WriteLine($"PI: {PI}");
  }
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Display Variables</strong> as part of the <strong>C# Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C# implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>