/**
 * Code generators for Web Technologies.
 * Vue, Angular, SASS, jQuery, W3.CSS, ASP
 */

export const vueCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `<!-- Vue.js Hello World -->\n<div id="app">\n  {{ message }}\n</div>\n\n<script>\n  const { createApp } = Vue;\n  createApp({\n    data() {\n      return {\n        message: 'Hello, Vue!'\n      }\n    }\n  }).mount('#app')\n</script>`;
  if (t.includes('directive') || t.includes('v-')) return `<!-- Vue Directives -->\n<div id="app">\n  <p v-if="seen">Now you see me</p>\n  <ul>\n    <li v-for="todo in todos" :key="todo.id">{{ todo.text }}</li>\n  </ul>\n  <button @click="reverseMessage">Reverse Message</button>\n</div>\n\n<script>\nconst { createApp } = Vue;\ncreateApp({\n  data() {\n    return {\n      seen: true,\n      todos: [\n        { id: 1, text: 'Learn Vue' },\n        { id: 2, text: 'Build something' }\n      ]\n    }\n  },\n  methods: {\n    reverseMessage() {\n      this.todos.reverse()\n    }\n  }\n}).mount('#app')\n</script>`;
  if (t.includes('component')) return `<!-- Vue Components -->\n<div id="app">\n  <todo-item \n    v-for="item in shoppingList"\n    :todo="item"\n    :key="item.id"\n  ></todo-item>\n</div>\n\n<script>\nconst { createApp } = Vue;\nconst app = createApp({\n  data() {\n    return {\n      shoppingList: [\n        { id: 0, text: 'Vegetables' },\n        { id: 1, text: 'Cheese' }\n      ]\n    }\n  }\n});\n\napp.component('todo-item', {\n  props: ['todo'],\n  template: '<li>{{ todo.text }}</li>'\n});\n\napp.mount('#app')\n</script>`;
  return `<!-- Vue.js: ${title} -->\n<div id="app">\n  <h1>${title}</h1>\n  <p>Learn ${title} with Vue's reactive system.</p>\n  <pre>{{ $data }}</pre>\n</div>`;
};

export const angularCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `// Angular Component\nimport { Component } from '@angular/core';\n\n@Component({\n  selector: 'app-root',\n  template: '<h1>{{title}}</h1>',\n  styles: ['h1 { font-family: sans-serif; }']\n})\nexport class AppComponent {\n  title = 'Hello, Angular!';\n}`;
  if (t.includes('directive')) return `<!-- Angular Directives -->\n<div *ngIf="isVisible">\n  <p>Visible Content</p>\n</div>\n\n<ul>\n  <li *ngFor="let item of items">{{ item }}</li>\n</ul>\n\n<button (click)="toggle()">Toggle</button>`;
  return `<!-- Angular: ${title} -->\n<div class="angular-container">\n  <h1>{{ topic }}</h1>\n  <p>Practice ${title} in Angular component architecture.</p>\n</div>`;
};

export const jQueryCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('intro') || t.includes('home')) return `$(document).ready(function(){\n  $("button").click(function(){\n    $("p.intro").hide();\n  });\n});\n\n<button>Click to hide intro</button>\n<p class="intro">This will disappear.</p>\n<p>This will stay.</p>`;
  if (t.includes('event')) return `$("p").on({\n  mouseenter: function(){\n    $(this).css("background-color", "lightgray");\n  },  \n  mouseleave: function(){\n    $(this).css("background-color", "lightblue");\n  }, \n  click: function(){\n    $(this).css("background-color", "yellow");\n  }  \n});\n\n<p>Interact with me!</p>`;
  if (t.includes('ajax')) return `$(document).ready(function(){\n  $("button").click(function(){\n    $.get("https://jsonplaceholder.typicode.com/posts/1", function(data, status){\n      alert("Data: " + data.title + "\\nStatus: " + status);\n    });\n  });\n});\n\n<button>Send HTTP GET Request</button>`;
  return `<!-- jQuery: ${title} -->\n<script>\n  $(function() {\n    console.log("jQuery logic for ${title} loaded.");\n    $("#header").text("${title}");\n  });\n</script>\n<h2 id="header"></h2>`;
};

export const bootstrapCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('grid')) return `<div class="container">\n  <div class="row">\n    <div class="col-sm-4 bg-primary text-white p-3">Column 1</div>\n    <div class="col-sm-4 bg-dark text-white p-3">Column 2</div>\n    <div class="col-sm-4 bg-primary text-white p-3">Column 3</div>\n  </div>\n</div>`;
  if (t.includes('button')) return `<button type="button" class="btn btn-primary">Primary</button>\n<button type="button" class="btn btn-secondary">Secondary</button>\n<button type="button" class="btn btn-success">Success</button>\n<button type="button" class="btn btn-danger">Danger</button>`;
  return `<div class="p-5 bg-light border rounded-3">\n  <h2>Bootstrap: ${title}</h2>\n  <p>Learn how to use ${title} with the world's most popular CSS framework.</p>\n  <button class="btn btn-outline-primary" type="button">Action</button>\n</div>`;
};

export const sassCode = (title) => {
  const t = title.toLowerCase();
  if (t.includes('variable')) return `$primary-color: #3498db;\n$secondary-color: #2ecc71;\n$font-stack: 'Inter', sans-serif;\n\nbody {\n  font: 100% $font-stack;\n  color: $primary-color;\n}\n\n.button {\n  background-color: $secondary-color;\n  padding: 10px 20px;\n}`;
  if (t.includes('nest')) return `nav {\n  ul {\n    margin: 0;\n    padding: 0;\n    list-style: none;\n  }\n  li { display: inline-block; }\n  a {\n    display: block;\n    padding: 6px 12px;\n    text-decoration: none;\n    &:hover {\n      background-color: #eee;\n    }\n  }\n}`;
  return `/* SASS: ${title} */\n@mixin flex-center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.container {\n  @include flex-center;\n  height: 100vh;\n  .child {\n    color: darken(#3498db, 10%);\n  }\n}`;
};

export const w3cssCode = (title) => {
  return `<link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css">\n\n<div class="w3-container w3-teal w3-margin-bottom">\n  <h1>${title}</h1>\n  <p>Responsive design with W3.CSS.</p>\n</div>\n\n<div class="w3-row-padding">\n  <div class="w3-third">\n    <div class="w3-card w3-container"><h3>Card 1</h3><p>Content...</p></div>\n  </div>\n  <div class="w3-third">\n    <div class="w3-card w3-container"><h3>Card 2</h3><p>Content...</p></div>\n  </div>\n</div>`;
};

export const aspCode = (title) => {
  return `<%@ Page Language="C#" %>\n<!DOCTYPE html>\n<html>\n<head><title>ASP.NET Demo</title></head>\n<body>\n  <form id="form1" runat="server">\n    <div class="container">\n      <h2>ASP.NET Web Forms: ${title}</h2>\n      <asp:Label id="Label1" runat="server" Text="Hello from Server!" />\n      <br />\n      <asp:Button id="Button1" Text="Click Me" runat="server" OnClick="BtnClick" />\n    </div>\n  </form>\n</body>\n</html>`;
};

export const jsonCode = (title) => {
  return `{\n  "topic": "JSON",\n  "concept": "${title}",\n  "description": "JavaScript Object Notation",\n  "isValid": true,\n  "examples": [\n    "Data interchange",\n    "Configuration files",\n    "API responses"\n  ]\n}`;
};

export const ajaxCode = (title) => {
  return `// Native Fetch API (Modern AJAX)\nfetch('https://jsonplaceholder.typicode.com/posts/1')\n  .then(response => response.json())\n  .then(json => console.log(json))\n  .catch(err => console.error('AJAX Error:', err));\n\n// Legacy XMLHttpRequest\n/*\nvar xhttp = new XMLHttpRequest();\nxhttp.onreadystatechange = function() {\n  if (this.readyState == 4 && this.status == 200) {\n    document.getElementById("demo").innerHTML = this.responseText;\n  }\n};\nxhttp.open("GET", "ajax_info.txt", true);\nxhttp.send();\n*/`;
};

export const xmlCode = (title) => {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<note>\n  <to>Tove</to>\n  <from>Jani</from>\n  <heading>${title}</heading>\n  <body>Don't forget me this weekend!</body>\n</note>`;
};

export const xsltCode = (title) => {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">\n<xsl:template match="/">\n  <html>\n  <body>\n    <h2>My CD Collection: ${title}</h2>\n    <table border="1">\n      <tr bgcolor="#9acd32">\n        <th>Title</th>\n        <th>Artist</th>\n      </tr>\n      <xsl:for-each select="catalog/cd">\n        <tr>\n          <td><xsl:value-of select="title"/></td>\n          <td><xsl:value-of select="artist"/></td>\n        </tr>\n      </xsl:for-each>\n    </table>\n  </body>\n  </html>\n</xsl:template>\n</xsl:stylesheet>`;
};

export const xqueryCode = (title) => {
  return `(: XQuery for ${title} :)\nfor $x in doc("books.xml")/bookstore/book\nwhere $x/price > 30\norder by $x/title\nreturn $x/title`;
};


