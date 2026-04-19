import fs from "node:fs/promises";
import path from "node:path";

const order = [
  "index",
  "intro",
  "get-started",
  "syntax",
  "selectors",
  "events",
  "hide-show",
  "fade",
  "slide",
  "animate",
  "stop",
  "callback",
  "chaining",
  "get",
  "set",
  "add",
  "remove",
  "css-classes",
  "css",
  "dimensions",
  "ancestors",
  "descendants",
  "siblings",
  "filtering",
  "ajax-intro",
  "load",
  "get-post",
  "noconflict",
  "filters",
  "editor",
  "quiz",
  "exercises",
  "syllabus",
  "study-plan",
  "certificate",
  "overview",
  "selectors-2",
  "events-2",
  "effects",
  "html-css",
  "traversing",
  "ajax",
  "misc",
  "properties",
  "examples",
];

const lessons = {
  index: {
    title: "jQuery HOME",
    intro:
      "jQuery is a JavaScript library that makes DOM selection, events, effects, and AJAX easier to write. This tutorial walks through the most common jQuery patterns page by page.",
    syntax: `$(selector).action();`,
    example: `$(function () {
  $("button").on("click", function () {
    $("p").toggle();
  });
});`,
    explanation: [
      "The `$()` function is the entry point to jQuery.",
      "A selector chooses elements, and an action runs on them.",
      "Most jQuery code runs after the DOM is ready.",
    ],
    tryText: "Change the selector or action and see how the behavior changes.",
  },
  intro: {
    title: "jQuery Intro",
    intro:
      "jQuery was created to simplify common JavaScript tasks such as selecting elements, handling events, changing HTML and CSS, and making AJAX requests.",
    syntax: `$("p").hide();`,
    example: `$(function () {
  $("#introBtn").on("click", function () {
    $(".intro-text").css("color", "teal");
  });
});`,
    explanation: [
      "jQuery wraps common browser tasks in a shorter syntax.",
      "It is often used in legacy codebases and quick interactive pages.",
      "Learning it helps you read and maintain older front-end projects.",
    ],
    tryText: "Select a class or id on your page and change one CSS property.",
  },
  "get-started": {
    title: "jQuery Get Started",
    intro:
      "To start using jQuery, include the library in your page and write code after the DOM is loaded.",
    syntax: `<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script>
  $(function () {
    // jQuery code here
  });
</script>`,
    example: `<!DOCTYPE html>
<html>
<head>
  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
</head>
<body>
  <button id="startBtn">Click me</button>
  <p id="message">Ready</p>

  <script>
    $(function () {
      $("#startBtn").on("click", function () {
        $("#message").text("jQuery is working");
      });
    });
  </script>
</body>
</html>`,
    explanation: [
      "Include jQuery before the script that uses it.",
      "Use `$(function () {})` to run code when the DOM is ready.",
      "Start with small interactions like text updates or click handlers.",
    ],
    tryText: "Change the button text and update a different element on click.",
  },
  syntax: {
    title: "jQuery Syntax",
    intro:
      "The standard jQuery pattern is `$(selector).action()`. You select elements first, then call methods to hide, show, style, or update them.",
    syntax: `$(selector).action();`,
    example: `$(function () {
  $("button").on("click", function () {
    $("#box").hide();
  });
});`,
    explanation: [
      "Selectors can target tags, classes, ids, and more.",
      "Actions include methods like `hide()`, `show()`, `text()`, and `css()`.",
      "Method names describe what jQuery should do to the selected elements.",
    ],
    tryText: "Replace `hide()` with `show()` or `toggle()` and compare the result.",
  },
  selectors: {
    title: "jQuery Selectors",
    intro:
      "jQuery selectors are based on CSS selector syntax, so you can target elements by tag, class, id, attributes, and hierarchy.",
    syntax: `$("p")
$(".card")
$("#title")
$("ul li:first")`,
    example: `$(function () {
  $("#pickBtn").on("click", function () {
    $(".note").css("background", "#ffe8a3");
  });
});`,
    explanation: [
      "Tag selectors target all matching elements like `p` or `div`.",
      "Class selectors use `.` and id selectors use `#`.",
      "Because jQuery uses CSS-like selectors, they are quick to learn.",
    ],
    tryText: "Try the same action with a tag selector, then with a class selector.",
  },
  events: {
    title: "jQuery Events",
    intro:
      "Events let you run code when users interact with the page, such as clicking, typing, focusing, or hovering.",
    syntax: `$("button").on("click", function () {
  // code
});`,
    example: `$(function () {
  $("#eventBtn").on("click", function () {
    $("#status").text("Button clicked");
  });
});`,
    explanation: [
      "Common events include `click`, `dblclick`, `mouseenter`, `mouseleave`, and `keyup`.",
      "The `on()` method is the modern flexible way to attach handlers.",
      "Events are central to building interactive pages with jQuery.",
    ],
    tryText: "Swap `click` for `mouseenter` and observe the new behavior.",
  },
  "hide-show": {
    title: "jQuery Hide/Show",
    intro:
      "The `hide()` and `show()` methods control whether selected elements are visible.",
    syntax: `$("#panel").hide();
$("#panel").show();`,
    example: `$(function () {
  $("#hideBtn").on("click", function () {
    $("#panel").hide();
  });

  $("#showBtn").on("click", function () {
    $("#panel").show();
  });
});`,
    explanation: [
      "`hide()` sets the element to not display on the page.",
      "`show()` makes a hidden element visible again.",
      "Use these methods for simple UI toggles and basic interactions.",
    ],
    tryText: "Replace the separate handlers with `toggle()` for one-button behavior.",
  },
  fade: {
    title: "jQuery Fade",
    intro:
      "Fade methods gradually change an element’s opacity, which gives smoother visual transitions than instantly hiding or showing it.",
    syntax: `$("#box").fadeIn();
$("#box").fadeOut();
$("#box").fadeToggle();`,
    example: `$(function () {
  $("#fadeBtn").on("click", function () {
    $("#card").fadeToggle(600);
  });
});`,
    explanation: [
      "Use `fadeIn()`, `fadeOut()`, or `fadeToggle()` for common fade effects.",
      "The duration can be passed in milliseconds.",
      "Fade methods are helpful for messages, modals, and soft UI transitions.",
    ],
    tryText: "Try a faster and slower duration to compare the effect.",
  },
  slide: {
    title: "jQuery Slide",
    intro:
      "Slide methods animate an element’s height, making them useful for accordions and collapsible content.",
    syntax: `$("#menu").slideDown();
$("#menu").slideUp();
$("#menu").slideToggle();`,
    example: `$(function () {
  $("#slideBtn").on("click", function () {
    $("#details").slideToggle(400);
  });
});`,
    explanation: [
      "Sliding gives a vertical open-close animation.",
      "`slideToggle()` is convenient for FAQ and dropdown-like content.",
      "This is commonly used when you want to reveal extra information progressively.",
    ],
    tryText: "Connect the button to a hidden section and use `slideDown()` first.",
  },
  animate: {
    title: "jQuery Animate",
    intro:
      "The `animate()` method changes numeric CSS properties over time, such as width, height, margin, or opacity.",
    syntax: `$("#box").animate({ left: "200px", opacity: 0.5 });`,
    example: `$(function () {
  $("#animateBtn").on("click", function () {
    $("#box").animate({
      width: "200px",
      opacity: 0.6
    }, 700);
  });
});`,
    explanation: [
      "`animate()` works with numeric CSS properties.",
      "You pass an object containing the target property values.",
      "This method is useful when built-in effects are not enough.",
    ],
    tryText: "Try animating `height` or `marginLeft` instead of `width`.",
  },
  stop: {
    title: "jQuery stop()",
    intro:
      "The `stop()` method stops the current animation before it finishes. This is useful when repeated user actions would otherwise queue too many animations.",
    syntax: `$("#box").stop();`,
    example: `$(function () {
  $("#startBtn").on("click", function () {
    $("#panel").slideDown(2000);
  });

  $("#stopBtn").on("click", function () {
    $("#panel").stop();
  });
});`,
    explanation: [
      "`stop()` prevents animation queues from growing too large.",
      "It is often used with hover or repeated button interactions.",
      "Use it when you want the UI to feel more responsive.",
    ],
    tryText: "Start a long animation, then stop it midway with another button.",
  },
  callback: {
    title: "jQuery Callback",
    intro:
      "A callback function runs after an effect or action has completed. This helps you chain logic in a predictable order.",
    syntax: `$("#box").hide(400, function () {
  alert("Hidden");
});`,
    example: `$(function () {
  $("#callbackBtn").on("click", function () {
    $("#note").fadeOut(500, function () {
      $("#result").text("Fade finished");
    });
  });
});`,
    explanation: [
      "Callbacks solve timing issues where code must wait until an effect ends.",
      "The callback is passed as a function argument.",
      "This pattern is useful for sequential UI updates.",
    ],
    tryText: "After hiding one element, update another element inside the callback.",
  },
  chaining: {
    title: "jQuery Chaining",
    intro:
      "Chaining lets you call multiple jQuery methods on the same selected elements in one expression.",
    syntax: `$("#box").css("color", "red").slideUp().slideDown();`,
    example: `$(function () {
  $("#chainBtn").on("click", function () {
    $("#message")
      .text("Updated with chaining")
      .css("color", "blue")
      .fadeOut(300)
      .fadeIn(300);
  });
});`,
    explanation: [
      "Chaining reduces repetition because you do not need to reselect the same element.",
      "It makes related actions easier to group together.",
      "Keep chains readable by splitting them across lines when they get longer.",
    ],
    tryText: "Add one more chained method like `addClass()` or `slideUp()`.",
  },
  get: {
    title: "jQuery Get",
    intro:
      "Get methods read values from the page, such as text, HTML, form input values, or attributes.",
    syntax: `$("#box").text();
$("#box").html();
$("#name").val();
$("#link").attr("href");`,
    example: `$(function () {
  $("#readBtn").on("click", function () {
    const name = $("#name").val();
    $("#output").text("Hello " + name);
  });
});`,
    explanation: [
      "`text()` gets plain text content.",
      "`html()` gets inner HTML content.",
      "`val()` gets the current value of form controls.",
    ],
    tryText: "Read an input value and display it in a paragraph.",
  },
  set: {
    title: "jQuery Set",
    intro:
      "Set methods update text, HTML, form values, or attributes on selected elements.",
    syntax: `$("#box").text("New text");
$("#box").html("<strong>Bold</strong>");
$("#name").val("Ava");`,
    example: `$(function () {
  $("#setBtn").on("click", function () {
    $("#headline").text("Updated headline");
    $("#email").val("team@example.com");
  });
});`,
    explanation: [
      "These methods change the existing page content or values.",
      "Use `text()` when you want plain text, and `html()` for markup.",
      "Setting values is common in forms, previews, and inline editing.",
    ],
    tryText: "Set a default value into an input and change a heading on click.",
  },
  add: {
    title: "jQuery Add",
    intro:
      "Add methods insert new content into the page relative to an existing element.",
    syntax: `$("#list").append("<li>Item</li>");
$("#list").prepend("<li>First</li>");
$("#box").before("<p>Before</p>");
$("#box").after("<p>After</p>");`,
    example: `$(function () {
  $("#addBtn").on("click", function () {
    $("#tasks").append("<li>New task</li>");
  });
});`,
    explanation: [
      "`append()` adds content at the end inside the element.",
      "`prepend()` adds content at the beginning inside the element.",
      "`before()` and `after()` add content outside the selected element.",
    ],
    tryText: "Append a new list item each time the button is clicked.",
  },
  remove: {
    title: "jQuery Remove",
    intro:
      "Remove methods delete elements or clear their contents from the page.",
    syntax: `$("#box").remove();
$("#box").empty();`,
    example: `$(function () {
  $("#removeBtn").on("click", function () {
    $(".warning").remove();
  });
});`,
    explanation: [
      "`remove()` deletes the selected elements themselves.",
      "`empty()` removes only the child content inside the selected element.",
      "Use these methods carefully because removed nodes are gone from the DOM.",
    ],
    tryText: "Try `empty()` on a container to compare it with `remove()`.",
  },
  "css-classes": {
    title: "jQuery CSS Classes",
    intro:
      "Class methods make it easy to add, remove, toggle, or check CSS classes on elements.",
    syntax: `$("#box").addClass("active");
$("#box").removeClass("active");
$("#box").toggleClass("active");`,
    example: `$(function () {
  $("#classBtn").on("click", function () {
    $("#card").toggleClass("highlight");
  });
});`,
    explanation: [
      "Class toggling is cleaner than applying many inline styles manually.",
      "This approach works well for themes, active states, and validation styles.",
      "`hasClass()` lets you check whether a class is currently applied.",
    ],
    tryText: "Toggle a class that changes background color or border style.",
  },
  css: {
    title: "jQuery css()",
    intro:
      "The `css()` method reads or sets inline CSS properties on selected elements.",
    syntax: `$("#box").css("color");
$("#box").css("color", "red");
$("#box").css({ color: "red", padding: "12px" });`,
    example: `$(function () {
  $("#cssBtn").on("click", function () {
    $("#profile").css({
      color: "#0f766e",
      border: "2px solid #0f766e",
      padding: "12px"
    });
  });
});`,
    explanation: [
      "`css()` can get one property or set one or many properties.",
      "Use an object when you want to apply several styles together.",
      "Prefer classes for reusable design states, and `css()` for quick dynamic tweaks.",
    ],
    tryText: "Set two or three CSS properties at once with one `css()` call.",
  },
  dimensions: {
    title: "jQuery Dimensions",
    intro:
      "Dimension methods return or set an element’s size measurements, such as width, height, inner dimensions, and outer dimensions.",
    syntax: `$("#box").width();
$("#box").height();
$("#box").innerWidth();
$("#box").outerWidth();`,
    example: `$(function () {
  $("#sizeBtn").on("click", function () {
    const width = $("#panel").width();
    $("#report").text("Panel width: " + width + "px");
  });
});`,
    explanation: [
      "`width()` and `height()` return the content box dimensions.",
      "`innerWidth()` includes padding, and `outerWidth()` can include border and margin.",
      "These methods are useful for responsive logic and layout inspection.",
    ],
    tryText: "Read an element width and print it in another element.",
  },
  ancestors: {
    title: "jQuery Ancestors",
    intro:
      "Ancestor traversal moves upward in the DOM tree to parents, grandparents, or higher matching elements.",
    syntax: `$(this).parent();
$(this).parents();
$(this).parentsUntil(".wrapper");`,
    example: `$(function () {
  $("#ancestorBtn").on("click", function () {
    $("#child").parents(".card").css("border", "2px solid orange");
  });
});`,
    explanation: [
      "`parent()` gets the immediate parent only.",
      "`parents()` gets all ancestors, optionally filtered by a selector.",
      "Ancestor methods are helpful when a child action should affect a container.",
    ],
    tryText: "Click a nested child element and style its closest container.",
  },
  descendants: {
    title: "jQuery Descendants",
    intro:
      "Descendant traversal moves downward from a selected element to its children or deeper nested elements.",
    syntax: `$("#menu").children();
$("#menu").find("li");
$("#menu").find(".active");`,
    example: `$(function () {
  $("#descBtn").on("click", function () {
    $("#menu").find("li").css("color", "purple");
  });
});`,
    explanation: [
      "`children()` gets direct children only.",
      "`find()` searches deeper descendants that match a selector.",
      "These methods help when you want to update content inside one section only.",
    ],
    tryText: "Use `find()` to style only matching elements inside one container.",
  },
  siblings: {
    title: "jQuery Siblings",
    intro:
      "Sibling traversal targets elements at the same level in the DOM tree.",
    syntax: `$(this).siblings();
$(this).next();
$(this).prev();`,
    example: `$(function () {
  $("#sibBtn").on("click", function () {
    $("#current").siblings().addClass("dimmed");
  });
});`,
    explanation: [
      "`siblings()` gets all siblings except the element itself.",
      "`next()` and `prev()` move one step to nearby siblings.",
      "This is useful in tabs, lists, and comparison UIs.",
    ],
    tryText: "Highlight one item and fade its sibling items.",
  },
  filtering: {
    title: "jQuery Filtering",
    intro:
      "Filtering methods narrow a set of matched elements so you can target only the ones you need.",
    syntax: `$("li").first();
$("li").last();
$("li").eq(2);
$("li").not(".done");`,
    example: `$(function () {
  $("#filterBtn").on("click", function () {
    $("li").not(".done").css("font-weight", "700");
  });
});`,
    explanation: [
      "Filtering is useful after a broad selector matches many elements.",
      "Methods like `first()`, `last()`, and `eq()` pick by position.",
      "`not()` removes items from the matched set based on a selector.",
    ],
    tryText: "Select all items, then filter to only the unfinished ones.",
  },
  "ajax-intro": {
    title: "jQuery AJAX Intro",
    intro:
      "AJAX lets a page send or receive data without reloading the whole page. jQuery provides helpers that make these requests easier to write.",
    syntax: `$.ajax({
  url: "/api/data",
  method: "GET",
  success: function (response) {}
});`,
    example: `$("#loadProfile").on("click", function () {
  $.ajax({
    url: "/profile.json",
    method: "GET",
    success: function (data) {
      $("#result").text("Loaded successfully");
    }
  });
});`,
    explanation: [
      "AJAX improves user experience by updating only part of the page.",
      "jQuery offers shorthand methods plus the full `$.ajax()` API.",
      "Always think about loading, success, and error states in UI design.",
    ],
    tryText: "Change the success handler so it writes data into a result box.",
  },
  load: {
    title: "jQuery Load",
    intro:
      "The `load()` method fetches HTML from a URL and inserts it into the selected element.",
    syntax: `$("#content").load("snippet.html");`,
    example: `$(function () {
  $("#loadBtn").on("click", function () {
    $("#content").load("snippet.html");
  });
});`,
    explanation: [
      "`load()` is a simple shortcut for partial-page content loading.",
      "It is convenient for small demos, fragments, and reused HTML sections.",
      "The target element is replaced with the fetched content.",
    ],
    tryText: "Load a different HTML snippet into another container.",
  },
  "get-post": {
    title: "jQuery Get/Post",
    intro:
      "jQuery provides `$.get()` and `$.post()` as shorthand methods for common GET and POST requests.",
    syntax: `$.get("/api/items", function (data) {});
$.post("/api/items", { name: "Book" }, function (data) {});`,
    example: `$(function () {
  $("#saveBtn").on("click", function () {
    $.post("/save", { title: "Draft" }, function () {
      $("#status").text("Saved");
    });
  });
});`,
    explanation: [
      "`$.get()` is commonly used for reading data from the server.",
      "`$.post()` sends data, often from forms or user actions.",
      "These shorthands are concise when you do not need the full AJAX config object.",
    ],
    tryText: "Change the posted data object and update the success message.",
  },
  noconflict: {
    title: "jQuery noConflict()",
    intro:
      "The `noConflict()` method releases the `$` shortcut so another library can use it.",
    syntax: `var jq = $.noConflict();
jq("p").hide();`,
    example: `var jq = $.noConflict();

jq(function () {
  jq("#safeBtn").on("click", function () {
    jq(".safe-text").toggle();
  });
});`,
    explanation: [
      "This is useful on pages where multiple libraries use the `$` symbol.",
      "After calling `noConflict()`, use another variable like `jq` for jQuery.",
      "It helps avoid naming collisions in mixed codebases.",
    ],
    tryText: "Rename the alias from `jq` to your own preferred variable name.",
  },
  filters: {
    title: "jQuery Filters",
    intro:
      "jQuery filters are selector extensions and traversal helpers that narrow down matched elements.",
    syntax: `$(":first")
$(":last")
$(":even")
$(":odd")`,
    example: `$(function () {
  $("#filterListBtn").on("click", function () {
    $("li:even").css("background", "#eef2ff");
  });
});`,
    explanation: [
      "Filters help you target items by position, state, or type.",
      "They are useful for quick UI patterns like alternating row colors.",
      "Use them carefully so selectors remain readable.",
    ],
    tryText: "Try `:odd` or `:first` on a list of items.",
  },
  editor: {
    title: "jQuery Editor",
    intro:
      "An editor page usually combines form input, live preview, and DOM updates. jQuery is often used to power quick editing interfaces.",
    syntax: `$("#input").on("keyup", function () {
  $("#preview").text($(this).val());
});`,
    example: `$(function () {
  $("#editorInput").on("keyup", function () {
    $("#preview").text($(this).val());
  });
});`,
    explanation: [
      "This pattern creates immediate feedback while the user types.",
      "Keyup handlers are common in small editors and search boxes.",
      "Live preview is one of the easiest ways to combine jQuery events and content updates.",
    ],
    tryText: "Bind a textarea to a preview box and style the output live.",
  },
  quiz: {
    title: "jQuery Quiz",
    intro:
      "A quiz page is a good practice project for selectors, events, classes, and form value handling.",
    syntax: `$("input[name='answer']:checked").val();`,
    example: `$(function () {
  $("#checkAnswer").on("click", function () {
    const answer = $("input[name='answer']:checked").val();
    $("#result").text(answer === "b" ? "Correct" : "Try again");
  });
});`,
    explanation: [
      "Quizzes often rely on reading the checked radio button value.",
      "jQuery makes it easy to show immediate feedback without reloading the page.",
      "This is a practical exercise that combines multiple core topics.",
    ],
    tryText: "Change the correct answer key and update the response text.",
  },
  exercises: {
    title: "jQuery Exercises",
    intro:
      "Exercises help you move from reading jQuery syntax to actually using selectors, events, effects, and DOM updates in short tasks.",
    syntax: `1. Select an element
2. Attach an event
3. Change the DOM
4. Verify the result`,
    example: `$(function () {
  $("#exerciseBtn").on("click", function () {
    $(".exercise-card").toggleClass("active");
    $("#exerciseStatus").text("State changed");
  });
});`,
    explanation: [
      "Start with small tasks that can be completed in a few minutes.",
      "Repeat patterns like click handlers and text updates until they feel natural.",
      "Use exercises to build confidence before combining multiple methods in one feature.",
    ],
    tryText: "Add one more line that changes text color or visibility after the click.",
  },
  syllabus: {
    title: "jQuery Syllabus",
    intro:
      "A practical jQuery syllabus starts with setup and syntax, then moves through selectors, events, effects, DOM manipulation, traversing, and AJAX.",
    syntax: `1. Setup and syntax
2. Selectors and events
3. Effects and DOM updates
4. Traversing and AJAX`,
    example: `$(function () {
  const plan = [
    "Week 1: Syntax and selectors",
    "Week 2: Events and effects",
    "Week 3: DOM and AJAX"
  ];

  $("#plan").html("<li>" + plan.join("</li><li>") + "</li>");
});`,
    explanation: [
      "Group related topics so practice feels progressive instead of random.",
      "Review each section by building a small interaction.",
      "A clear syllabus helps users know what comes next in the tutorial.",
    ],
    tryText: "Change the plan items to match your own learning path.",
  },
  "study-plan": {
    title: "jQuery Study Plan",
    intro:
      "A study plan helps turn many small jQuery topics into a steady practice routine with repetition and mini projects.",
    syntax: `Day 1: Learn selectors
Day 2: Practice events
Day 3: Build a mini interaction`,
    example: `$(function () {
  const tasks = [
    "Read one lesson",
    "Type one example",
    "Build one mini demo"
  ];

  $("#tasks").html("<li>" + tasks.join("</li><li>") + "</li>");
});`,
    explanation: [
      "Consistency matters more than very long study sessions.",
      "Typing examples yourself helps you remember the method patterns.",
      "Mini projects connect several lessons into real UI behavior.",
    ],
    tryText: "Replace the task list with your own 3-day jQuery plan.",
  },
  certificate: {
    title: "jQuery Certificate",
    intro:
      "A certificate page usually marks completion, but the real goal is being able to build small jQuery-driven interactions without relying on placeholders.",
    syntax: `$("#done").text("Course completed");`,
    example: `$(function () {
  $("#completeBtn").on("click", function () {
    $("#badge").text("jQuery path completed");
    $("#badge").addClass("earned");
  });
});`,
    explanation: [
      "Completion pages often summarize the topics the learner has finished.",
      "The best proof of understanding is building something from the covered methods.",
      "Use this page to encourage review and practice, not only completion.",
    ],
    tryText: "Change the completion text and add a second UI effect like `fadeIn()`.",
  },
  overview: {
    title: "jQuery Overview",
    intro:
      "The jQuery overview page summarizes the major parts of the library: selecting elements, handling events, applying effects, changing HTML/CSS, traversing the DOM, and making AJAX requests.",
    syntax: `$(selector).method();`,
    example: `$(function () {
  $("#overviewBtn").on("click", function () {
    $("#overviewBox")
      .text("Selectors, events, effects, DOM, AJAX")
      .addClass("ready");
  });
});`,
    explanation: [
      "An overview helps learners connect separate lessons into one mental model.",
      "jQuery is strongest at quick DOM interactions and concise event handling.",
      "This page acts like a map of the rest of the tutorial.",
    ],
    tryText: "Update the summary text to include the topics you use most.",
  },
  "selectors-2": {
    title: "jQuery Selectors",
    intro:
      "This reference page focuses on the selector side of jQuery and acts as a quick recap of the most useful selector patterns.",
    syntax: `$("tag")
$(".class")
$("#id")
$("[data-role='card']")`,
    example: `$(function () {
  $("#refSelectorBtn").on("click", function () {
    $("[data-role='card']").css("outline", "2px solid #2563eb");
  });
});`,
    explanation: [
      "Tag, class, and id selectors are the most common patterns.",
      "Attribute selectors are useful when elements are identified by metadata.",
      "Reference pages are most helpful when the examples stay compact and memorable.",
    ],
    tryText: "Try replacing the attribute selector with a class selector.",
  },
  "events-2": {
    title: "jQuery Events",
    intro:
      "This event reference page collects the main event-driven patterns used in jQuery interfaces.",
    syntax: `$("button").on("click", handler);
$("#input").on("keyup", handler);`,
    example: `$(function () {
  $("#eventRefBtn").on("mouseenter", function () {
    $("#eventRefStatus").text("Pointer entered");
  });
});`,
    explanation: [
      "Use events to react to clicks, key presses, focus, hover, and form changes.",
      "The `on()` method is flexible and readable for most event work.",
      "Reference pages are useful when they focus on one core pattern at a time.",
    ],
    tryText: "Replace `mouseenter` with `focus` or `click` to compare behavior.",
  },
  effects: {
    title: "jQuery Effects",
    intro:
      "The effects reference page groups the main visual methods such as hide/show, fade, slide, and animate.",
    syntax: `hide()
show()
fadeToggle()
slideToggle()
animate({ opacity: 0.5 })`,
    example: `$(function () {
  $("#effectsBtn").on("click", function () {
    $("#effectsBox").fadeOut(200).fadeIn(200);
  });
});`,
    explanation: [
      "Effects improve perceived interactivity when used with restraint.",
      "Choose the simplest effect that communicates the state change clearly.",
      "The most common effect methods are short, readable, and easy to combine.",
    ],
    tryText: "Replace the fade chain with a slide effect or a custom animation.",
  },
  "html-css": {
    title: "jQuery HTML/CSS",
    intro:
      "This reference page summarizes the jQuery methods used to read and change content, attributes, classes, and inline styles.",
    syntax: `text()
html()
val()
attr()
addClass()
css()`,
    example: `$(function () {
  $("#htmlCssBtn").on("click", function () {
    $("#htmlCssBox").text("Updated content").addClass("active");
  });
});`,
    explanation: [
      "These methods cover most day-to-day DOM manipulation tasks.",
      "Use content methods for text and markup, class methods for design states, and `css()` for direct style changes.",
      "This is one of the most practical sections of the jQuery tutorial.",
    ],
    tryText: "Update both content and a class on the same element.",
  },
  traversing: {
    title: "jQuery Traversing",
    intro:
      "The traversing reference page summarizes how jQuery moves through parent, child, and sibling relationships in the DOM.",
    syntax: `parent()
parents()
children()
find()
siblings()
next()
prev()`,
    example: `$(function () {
  $("#travBtn").on("click", function () {
    $("#activeItem").siblings().css("opacity", "0.5");
  });
});`,
    explanation: [
      "Traversing helps you target related elements without writing long selectors everywhere.",
      "These methods are especially useful in repeated UI structures like cards, lists, and forms.",
      "A good traversing example usually starts from one known element and moves relative to it.",
    ],
    tryText: "Start from a child element and style its parent or sibling.",
  },
  ajax: {
    title: "jQuery AJAX",
    intro:
      "The AJAX reference page brings together the main request methods and reminds users how to load or submit data without refreshing the whole page.",
    syntax: `$.ajax({...})
$.get(url, callback)
$.post(url, data, callback)
$("#target").load("file.html")`,
    example: `$(function () {
  $("#ajaxRefBtn").on("click", function () {
    $.get("/status", function () {
      $("#ajaxRefStatus").text("Request completed");
    });
  });
});`,
    explanation: [
      "AJAX methods are useful for partial updates, forms, and dashboard data refreshes.",
      "Pick the shorthand or full method based on how much control you need.",
      "Always plan how the UI should respond during loading and after success or failure.",
    ],
    tryText: "Change the callback so it updates multiple pieces of UI state.",
  },
  misc: {
    title: "jQuery Misc",
    intro:
      "The miscellaneous section collects smaller but still useful jQuery topics such as filters, aliases, and compatibility helpers.",
    syntax: `$.noConflict();
$(":even");
$(":odd");`,
    example: `var jq = $.noConflict();

jq(function () {
  jq("#miscBtn").on("click", function () {
    jq("li:odd").toggleClass("accent");
  });
});`,
    explanation: [
      "Misc pages often cover methods that do not fit into the main effect or DOM categories.",
      "These tools are helpful when reading older jQuery-heavy projects.",
      "A short example is usually best for this kind of reference topic.",
    ],
    tryText: "Use a different filter or alias name in the example.",
  },
  properties: {
    title: "jQuery Properties",
    intro:
      "This page summarizes common jQuery-related properties and state checks used while working with DOM elements and forms.",
    syntax: `$("#box").prop("checked");
$("#box").is(":visible");
$("#input").val();`,
    example: `$(function () {
  $("#propBtn").on("click", function () {
    const checked = $("#agree").prop("checked");
    $("#propStatus").text("Checked: " + checked);
  });
});`,
    explanation: [
      "`prop()` is commonly used for properties like `checked`, `disabled`, and `selected`.",
      "State checks like `is(':visible')` help conditional UI logic.",
      "Property handling is especially common in forms and toggles.",
    ],
    tryText: "Read a checkbox property and print its value into a status element.",
  },
  examples: {
    title: "jQuery Examples",
    intro:
      "The examples page is where users combine selectors, events, effects, and DOM updates into small practical demos instead of isolated snippets.",
    syntax: `$(function () {
  // combine selectors, events, and DOM changes
});`,
    example: `$(function () {
  $("#exampleBtn").on("click", function () {
    $("#exampleCard")
      .toggleClass("active")
      .find(".label")
      .text("Example updated");
  });
});`,
    explanation: [
      "Examples are strongest when they combine multiple concepts from earlier lessons.",
      "This page works well as a bridge from tutorial reading to mini-projects.",
      "A compact, realistic demo teaches more than a purely abstract snippet.",
    ],
    tryText: "Add a second action such as `fadeToggle()` or `append()` to the example.",
  },
};

const targets = ["tutorials/jquery", "public/tutorials/jquery"];

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function renderNav(key) {
  const index = order.indexOf(key);
  const previous = index > 0 ? order[index - 1] : null;
  const next = index < order.length - 1 ? order[index + 1] : null;

  return [
    '<div class="nav-buttons">',
    previous ? `  <a href="${previous}.html">Previous</a>` : "  <span></span>",
    next ? `  <a href="${next}.html">Next</a>` : "  <span></span>",
    "</div>",
  ].join("\n");
}

function renderLesson(key, lesson) {
  return `<!-- Generated by scripts/rewrite-jquery-tutorials.mjs -->
<h1>${lesson.title}</h1>

<p>${lesson.intro}</p>

<h2>Syntax</h2>
<div class="code-box"><pre>${escapeHtml(lesson.syntax)}</pre></div>

<h2>Code Example</h2>
<div class="code-box"><pre>${escapeHtml(lesson.example)}</pre></div>

<h2>Explanation</h2>
<ul>
${lesson.explanation.map((item) => `  <li>${item}</li>`).join("\n")}
</ul>

<h2>Try it Yourself</h2>
<div class="try-box">
  <p>${lesson.tryText}</p>
  <div class="code-box"><pre>${escapeHtml(lesson.tryCode ?? lesson.example)}</pre></div>
</div>

${renderNav(key)}
`;
}

async function main() {
  for (const key of order) {
    const lesson = lessons[key];
    if (!lesson) throw new Error(`Missing lesson content for key: ${key}`);

    const html = renderLesson(key, lesson);
    for (const target of targets) {
      await fs.writeFile(path.join(process.cwd(), target, `${key}.html`), html, "utf8");
    }
  }

  console.log(`Rewrote ${order.length} jQuery tutorial pages in ${targets.join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
