<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>C Structs and Memory - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>C Structs and Memory</h1>
        <p class="w3-text-grey">C Memory</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">C</span> is a foundational programming language that gives you direct control over hardware and memory — the basis of many modern languages.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p><strong>Memory Management</strong> in PHP is handled automatically via reference counting and garbage collection. Understanding how variables store data in memory helps optimize performance.</p> <p><p>A <strong>struct</strong> groups related data under one name. It's a fundamental building block for organizing complex data without methods/behavior.</p></p> <p><p><strong>React.memo</strong> prevents unnecessary re-renders by memoizing a component. It only re-renders when its props change.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>C Structs and Memory</strong> defines the foundational rules of how it is written in C.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre>#include <stdio.h>

struct Person {
    char name[50];
    int age;
    float height;
};

void printPerson(struct Person p) {
    printf("%s, age %d, height %.1f\n", p.name, p.age, p.height);
}

int main() {
    struct Person alice = {"Alice", 25, 5.6};
    struct Person bob = {"Bob", 30, 5.9};
    
    printPerson(alice);
    printPerson(bob);
    
    // Modify
    alice.age = 26;
    printf("Alice is now %d\n", alice.age);
    
    return 0;
}</pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>C Structs and Memory</strong> as part of the <strong>C Memory</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into C implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>