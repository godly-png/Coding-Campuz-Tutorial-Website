<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C# OOP - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C# OOP</h1>
        <p class="w3-text-grey">C# Classes</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p>C# is a modern, versatile language by Microsoft for Windows apps, Unity games, web backends with ASP.NET, and cross-platform development.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong><span class="premium-highlight">class</span></strong> is a blueprint for creating objects. It defines properties (data) and methods (behavior).</p><ul><li><strong><span class="premium-highlight">Class</span></strong> — The blueprint/template</li><li><strong><span class="premium-highlight">Object</span></strong> — An instance of a <span class="premium-highlight">class</span></li><li><strong>Properties</strong> — Data stored in the <span class="premium-highlight">object</span></li><li><strong>Methods</strong> — Functions belonging to the <span class="premium-highlight">object</span></li><li><strong>Constructor</strong> — Initializes the <span class="premium-highlight">object</span></li></ul> <p><p><strong><span class="premium-highlight">Object</span>-Oriented Programming (OOP)</strong> organizes code around objects. The four pillars are:</p><ul><li><strong>Encapsulation</strong> — Bundling data and methods</li><li><strong>Abstraction</strong> — Hiding complexity</li><li><strong>Inheritance</strong> — Reusing code from parent classes</li><li><strong>Polymorphism</strong> — Same interface, different behavior</li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C# OOP</strong> defines the foundational rules of how it is written in C#.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>using System;

class Dog {
  public string Name { get; set; }
  public string Breed { get; set; }
  
  public Dog(string name, string breed) {
    Name = name;
    Breed = breed;
  }
  
  public string Bark() => $"{Name} says Woof!";
  public string Info() => $"{Name} is a {Breed}";
}

class Program {
  static void Main() {
    var d1 = new Dog("Buddy", "Golden Retriever");
    var d2 = new Dog("Max", "German Shepherd");
    
    Console.WriteLine(d1.Bark());
    Console.WriteLine(d2.Info());
  }
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C# OOP</strong> as part of the <strong>C# Classes</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C# implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>