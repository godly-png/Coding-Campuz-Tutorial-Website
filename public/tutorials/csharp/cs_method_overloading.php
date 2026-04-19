<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C# Method Overloading - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C# Method Overloading</h1>
        <p class="w3-text-grey">C# Methods</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p>C# is a modern, versatile language by Microsoft for Windows apps, Unity games, web backends with ASP.NET, and cross-platform development.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong><span class="premium-highlight">Method</span> overloading</strong> allows multiple methods with the same name but different parameters. The correct <span class="premium-highlight">method</span> is chosen based on the arguments passed.</p> <p><p>A <strong><span class="premium-highlight">method</span></strong> is a <span class="premium-highlight">function</span> that belongs to an <span class="premium-highlight">object</span> or <span class="premium-highlight">class</span>. Methods define the behavior of objects.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C# Method Overloading</strong> defines the foundational rules of how it is written in C#.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>using System;

class Program {
  static int Add(int a, int b) {
    return a + b;
  }
  
  static string Greet(string name = "World") {
    return $"Hello, {name}!";
  }
  
  static (int min, int max) MinMax(int[] arr) {
    Array.Sort(arr);
    return (arr[0], arr[arr.Length - 1]);
  }
  
  static void Main() {
    Console.WriteLine($"5+3 = {Add(5, 3)}");
    Console.WriteLine(Greet());
    Console.WriteLine(Greet("C#"));
    
    var result = MinMax(new int[]{3,1,4,1,5,9});
    Console.WriteLine($"Min: {result.min}, Max: {result.max}");
  }
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C# Method Overloading</strong> as part of the <strong>C# Methods</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C# implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>