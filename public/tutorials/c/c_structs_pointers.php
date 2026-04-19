<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C Structs & Pointers - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C Structs & Pointers</h1>
        <p class="w3-text-grey">C Structures</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        The <span class="premium-highlight">structure</span> of <span class="premium-highlight">C</span> code determines how data flows and how logic is organized. A clean, well-defined <span class="premium-highlight">structure</span> leads to more maintainable and scalable applications. <p><p>A <strong>pointer</strong> stores the memory address of another <span class="premium-highlight">variable</span>. Pointers give direct access to memory, enabling efficient data manipulation.</p></p> <p><p>A <strong>struct</strong> groups related data under one name. It's a fundamental building block for organizing complex data without methods/behavior.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C Structs & Pointers</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>

int main() {
    int x = 42;
    int *ptr = &x;
    
    printf("Value: %d\n", x);
    printf("Address: %p\n", (void*)&x);
    printf("Pointer: %p\n", (void*)ptr);
    printf("Dereferenced: %d\n", *ptr);
    
    // Modify through pointer
    *ptr = 100;
    printf("x is now: %d\n", x);
    
    // Array and pointers
    int arr[] = {10, 20, 30};
    int *p = arr;
    for (int i = 0; i < 3; i++) {
        printf("arr[%d] = %d\n", i, *(p + i));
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
      <p>In this lesson, you explored <strong>C Structs & Pointers</strong> as part of the <strong>C Structures</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>