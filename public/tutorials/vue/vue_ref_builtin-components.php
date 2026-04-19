<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Vue Built-in Components - CodeForge</title>
</head>
<body>
    <div id="main">
        <h1>Vue Built-in Components</h1>
        <p class="w3-text-grey">Vue Reference</p>
        
      <div class="w3-container w3-padding-32">
        <div class="intro-text"><div style="font-size:1.15em;line-height:1.8;color:#475569;margin-bottom:2rem;">
      <p><span class="premium-highlight">Vue</span>.js is a progressive JavaScript framework for building user interfaces. It's known for its simplicity and flexibility.</p>
      <div style="margin-top:1rem;color:#334155;font-weight:400;">
        <p>A <strong>reference</strong> is an alias for an existing <span class="premium-highlight">variable</span>. Changes through the reference affect the original <span class="premium-highlight">variable</span>.</p> <p><p>A <strong>component</strong> is a reusable, self-contained building block of a UI. Each component manages its own rendering and state.</p></p>
      </div>
    </div></div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Syntax</h2>
        <div class="w3-padding-16">
          <p style="color:#334155;font-size:1.05em;">The <strong><span class="premium-highlight">Syntax</span></strong> for <strong>Vue Built-in Components</strong> defines the foundational rules of how it is written in Vue.</p>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Example</h2>
        <div class="w3-example">
          <h3>Example:</h3>
          <div class="w3-code notranslate">
            <pre><!-- Vue Components -->
<div id="app">
  <todo-item 
    v-for="item in shoppingList"
    :todo="item"
    :key="item.id"
  ></todo-item>
</div>

<script>
const { createApp } = Vue;
const app = createApp({
  data() {
    return {
      shoppingList: [
        { id: 0, text: 'Vegetables' },
        { id: 1, text: 'Cheese' }
      ]
    }
  }
});

app.component('todo-item', {
  props: ['todo'],
  template: '<li>{{ todo.text }}</li>'
});

app.mount('#app')
</script></pre>
          </div>
        </div>
      </div>

      <div class="w3-container">
        <h2 style="color:#0f172a;font-size:1.5em;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:0.5rem;">Summary</h2>
        <div class="w3-panel w3-light-grey w3-padding-16">
          <div style="line-height:1.9;color:#334155;">
      <p>In this lesson, you explored <strong>Vue Built-in Components</strong> as part of the <strong>Vue Reference</strong> module. By understanding the <strong><span class="premium-highlight">Syntax</span></strong> and testing the live example, you've gained practical insight into Vue implementation.</p>
      <p>👉 Ready to advance? Navigate to the next topic to continue building your skills.</p>
    </div>
        </div>
      </div>
    
    </div>
</body>
</html>