<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Multidimensional arrays - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Multidimensional arrays</h1>
        <p class="w3-text-grey">C# Tutorial</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p>C# is a modern, versatile language by Microsoft for Windows apps, Unity games, web backends with ASP.NET, and cross-platform development.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Multidimensional arrays</strong> are arrays containing one or more arrays. PHP supports arrays that are two, three, four, five, or more levels deep.</p> <p><p>An <strong><span class="premium-highlight">array</span></strong> stores multiple values in a single <span class="premium-highlight">variable</span>. You can access elements by their index (position).</p><ul><li>Access elements by index (starting from 0)</li><li>Add or remove elements</li><li><span class="premium-highlight">Loop</span> through all elements</li><li>Sort, filter, and transform data</li></ul></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Multidimensional arrays</strong> defines the foundational rules of how it is written in C#.</p>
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
    int[] numbers = {10, 20, 30, 40, 50};
    
    Console.WriteLine($"First: {numbers[0]}");
    Console.WriteLine($"Length: {numbers.Length}");
    
    Array.Sort(numbers);
    Console.WriteLine($"Sorted: {string.Join(", ", numbers)}");
    
    // Find
    int idx = Array.IndexOf(numbers, 30);
    Console.WriteLine($"30 at index: {idx}");
    
    foreach (int n in numbers) {
      Console.WriteLine(n);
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
      <p>In this lesson, you explored <strong>Multidimensional arrays</strong> as part of the <strong>C# Tutorial</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C# implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>