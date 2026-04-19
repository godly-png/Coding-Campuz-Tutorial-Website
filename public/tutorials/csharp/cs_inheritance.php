<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C# Inheritance - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C# Inheritance</h1>
        <p class="w3-text-grey">C# Classes</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p>C# is a modern, versatile language by Microsoft for Windows apps, Unity games, web backends with ASP.NET, and cross-platform development.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Inheritance</strong> allows a <span class="premium-highlight">class</span> to inherit properties and methods from a parent <span class="premium-highlight">class</span>. This promotes code reuse.</p><ul><li>Child <span class="premium-highlight">class</span> gets everything from parent</li><li>Child can add its own features</li><li>Child can override parent methods</li></ul> <p><p>A <strong><span class="premium-highlight">class</span></strong> is a blueprint for creating objects. It defines properties (data) and methods (behavior).</p><ul><li><strong><span class="premium-highlight">Class</span></strong> — The blueprint/template</li><li><strong><span class="premium-highlight">Object</span></strong> — An instance of a <span class="premium-highlight">class</span></li><li><strong>Properties</strong> — Data stored in the <span class="premium-highlight">object</span></li><li><strong>Methods</strong> — Functions belonging to the <span class="premium-highlight">object</span></li><li><strong>Constructor</strong> — Initializes the <span class="premium-highlight">object</span></li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C# Inheritance</strong> defines the foundational rules of how it is written in C#.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>using System;

class Animal {
  public string Name { get; set; }
  public Animal(string name) { Name = name; }
  public virtual string Speak() => $"{Name} makes a sound";
}

class Dog : Animal {
  public Dog(string n) : base(n) {}
  public override string Speak() => $"{Name} says Woof!";
}

class Cat : Animal {
  public Cat(string n) : base(n) {}
  public override string Speak() => $"{Name} says Meow!";
}

class Program {
  static void Main() {
    Animal[] pets = { new Dog("Buddy"), new Cat("Whiskers") };
    foreach (var pet in pets) {
      Console.WriteLine(pet.Speak());
    }
  }
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C# Inheritance</strong> as part of the <strong>C# Classes</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C# implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>