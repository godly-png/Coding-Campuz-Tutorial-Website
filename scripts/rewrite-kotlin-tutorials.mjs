import fs from "node:fs/promises";
import path from "node:path";

const order = [
  "index",
  "intro",
  "get-started",
  "syntax",
  "output",
  "comments",
  "variables",
  "data-types",
  "operators",
  "strings",
  "booleans",
  "if-else",
  "when",
  "while-loop",
  "break-continue",
  "arrays",
  "for-loop",
  "ranges",
  "functions",
  "oop",
  "classes-objects",
  "constructors",
  "class-functions",
  "inheritance",
  "compiler",
  "exercises",
  "quiz",
  "syllabus",
  "study-plan",
  "certificate",
];

const lessons = {
  index: {
    title: "Kotlin HOME",
    intro:
      "Kotlin is a modern programming language that runs on the JVM and is widely used for Android, backend services, and general-purpose development. This tutorial walks through Kotlin from basic syntax to object-oriented concepts.",
    syntax: `fun main() {
    println("Hello, Kotlin!")
}`,
    example: `fun main() {
    println("Welcome to the Kotlin tutorial")
}`,
    explanation: [
      "A Kotlin program usually starts with a `main` function.",
      "`println()` prints text to the console.",
      "Kotlin aims to be concise, safe, and readable.",
    ],
    tryText: "Change the welcome message and run the program again.",
  },
  intro: {
    title: "Kotlin Intro",
    intro:
      "Kotlin was designed to be practical, expressive, and safer than older JVM languages in many common scenarios. It works well with Java and is officially supported for Android development.",
    syntax: `fun main() {
    // Kotlin code here
}`,
    example: `fun main() {
    val language = "Kotlin"
    println("$language is concise and modern")
}`,
    explanation: [
      "Kotlin reduces boilerplate compared with many traditional languages.",
      "It includes null-safety features that help prevent common runtime errors.",
      "Kotlin can be used for mobile, backend, desktop, and scripting tasks.",
    ],
    tryText: "Print one reason you want to learn Kotlin.",
  },
  "get-started": {
    title: "Kotlin Get Started",
    intro:
      "To get started with Kotlin, install the Kotlin compiler or use IntelliJ IDEA, then create a `main` function and run your first program.",
    syntax: `fun main() {
    println("My first Kotlin program")
}`,
    example: `fun main() {
    val name = "Learner"
    println("Hello, $name")
}`,
    explanation: [
      "Kotlin files typically use the `.kt` extension.",
      "You can run Kotlin in IntelliJ IDEA, Android Studio, or from the command line.",
      "Start with short console programs before moving into larger apps.",
    ],
    tryText: "Replace `Learner` with your own name and print it.",
  },
  syntax: {
    title: "Kotlin Syntax",
    intro:
      "Kotlin syntax is designed to be compact and readable. Functions, variables, strings, and conditions usually need fewer characters than in older JVM languages.",
    syntax: `fun main() {
    val age = 21
    println(age)
}`,
    example: `fun main() {
    val city = "Pune"
    println("City: $city")
}`,
    explanation: [
      "Statements do not need semicolons in normal Kotlin style.",
      "`val` declares a read-only variable and `var` declares a mutable one.",
      "String templates like `$city` make output cleaner to write.",
    ],
    tryText: "Create one variable and print it with a string template.",
  },
  output: {
    title: "Kotlin Output",
    intro:
      "Kotlin uses functions like `print()` and `println()` to display output. `println()` adds a new line after printing, while `print()` does not.",
    syntax: `print("Hello ")
println("Kotlin")`,
    example: `fun main() {
    print("Score: ")
    println(95)
}`,
    explanation: [
      "`print()` is useful when you want to continue on the same line.",
      "`println()` is the most common choice for simple output.",
      "You can print strings, numbers, booleans, and expressions.",
    ],
    tryText: "Print your name with `print()` and your age with `println()`.",
  },
  comments: {
    title: "Kotlin Comments",
    intro:
      "Comments explain code for humans. Kotlin supports single-line and multi-line comments.",
    syntax: `// Single-line comment

/*
Multi-line
comment
*/`,
    example: `fun main() {
    // Print a greeting
    println("Learning Kotlin comments")
}`,
    explanation: [
      "Use `//` for short notes.",
      "Use `/* ... */` for longer comment blocks.",
      "Good comments explain intent, not obvious syntax.",
    ],
    tryText: "Add one useful comment above a line of code in the example.",
  },
  variables: {
    title: "Kotlin Variables",
    intro:
      "Variables store values used by the program. Kotlin has `val` for read-only values and `var` for values that can change.",
    syntax: `val name = "Ava"
var score = 10`,
    example: `fun main() {
    val language = "Kotlin"
    var version = 2

    println("$language $version")
}`,
    explanation: [
      "Use `val` when the value should not change after assignment.",
      "Use `var` when you need to update the value later.",
      "Kotlin often infers the type automatically from the value.",
    ],
    tryText: "Create one `val` and one `var`, then print both.",
  },
  "data-types": {
    title: "Kotlin Data Types",
    intro:
      "Kotlin has built-in types for numbers, text, booleans, arrays, and more. Understanding basic types makes later Kotlin topics much easier.",
    syntax: `val age: Int = 21
val price: Double = 49.99
val name: String = "Mira"
val active: Boolean = true`,
    example: `fun main() {
    val age = 21
    val price = 49.99
    val name = "Mira"
    val active = true

    println("$name $age $price $active")
}`,
    explanation: [
      "Kotlin distinguishes between integer, decimal, text, and boolean values.",
      "You can declare types explicitly or let Kotlin infer them.",
      "Choosing the right type improves safety and readability.",
    ],
    tryText: "Create one string, one integer, one double, and one boolean variable.",
  },
  operators: {
    title: "Kotlin Operators",
    intro:
      "Operators perform actions on values, such as math, comparisons, assignments, and logical checks.",
    syntax: `+  -  *  /  %
==  !=  >  <
&&  ||  !`,
    example: `fun main() {
    val a = 10
    val b = 3

    println(a + b)
    println(a > b)
    println(a % b)
}`,
    explanation: [
      "Arithmetic operators work with numbers.",
      "Comparison operators return `true` or `false`.",
      "Logical operators combine boolean expressions.",
    ],
    tryText: "Use two numbers and print one arithmetic and one comparison result.",
  },
  strings: {
    title: "Kotlin Strings",
    intro:
      "Strings store text values. Kotlin strings support templates, concatenation, and many useful operations.",
    syntax: `val name = "CodeForge"
println("Hello, $name")`,
    example: `fun main() {
    val first = "Kotlin"
    val second = "Strings"

    println("$first $second")
}`,
    explanation: [
      "Strings are written in double quotes.",
      "String templates like `$first` make output easier to read.",
      "You can also join strings using `+`.",
    ],
    tryText: "Create two string variables and print them in one sentence.",
  },
  booleans: {
    title: "Kotlin Booleans",
    intro:
      "Booleans store only two values: `true` or `false`. They are used heavily in conditions and decision-making code.",
    syntax: `val isLoggedIn = true
val isAdmin = false`,
    example: `fun main() {
    val isAdult = true
    println("Adult: $isAdult")
}`,
    explanation: [
      "Booleans often come from comparisons such as `age >= 18`.",
      "They are central to `if`, `when`, and loop conditions.",
      "Use meaningful names like `isActive` or `hasAccess`.",
    ],
    tryText: "Create one boolean variable and print it with a label.",
  },
  "if-else": {
    title: "Kotlin If...Else",
    intro:
      "The `if...else` structure lets Kotlin choose between code paths based on a condition.",
    syntax: `if (score >= 50) {
    println("Pass")
} else {
    println("Fail")
}`,
    example: `fun main() {
    val age = 16

    if (age >= 18) {
        println("Eligible")
    } else {
        println("Not eligible")
    }
}`,
    explanation: [
      "The `if` block runs when the condition is true.",
      "The `else` block runs when the condition is false.",
      "Kotlin also allows `if` to be used as an expression in many cases.",
    ],
    tryText: "Change the age value and see which branch runs.",
  },
  when: {
    title: "Kotlin When",
    intro:
      "The `when` expression is Kotlin’s flexible alternative to many `if...else if` chains and traditional switch statements.",
    syntax: `when (day) {
    "Mon" -> println("Start")
    else -> println("Other")
}`,
    example: `fun main() {
    val grade = "B"

    when (grade) {
        "A" -> println("Excellent")
        "B" -> println("Good")
        else -> println("Keep practicing")
    }
}`,
    explanation: [
      "`when` compares a value against multiple branches.",
      "It is often clearer than a long series of `if...else if` checks.",
      "The `else` branch handles values that do not match earlier cases.",
    ],
    tryText: "Add another branch and test a different grade value.",
  },
  "while-loop": {
    title: "Kotlin While Loop",
    intro:
      "A `while` loop repeats a block of code while its condition stays true.",
    syntax: `while (condition) {
    // code
}`,
    example: `fun main() {
    var count = 1

    while (count <= 5) {
        println(count)
        count++
    }
}`,
    explanation: [
      "The condition is checked before each iteration.",
      "Make sure the loop variable changes, or the loop may never end.",
      "`while` is useful when you do not know the exact number of repetitions in advance.",
    ],
    tryText: "Print numbers from 1 to 3 using a `while` loop.",
  },
  "break-continue": {
    title: "Kotlin Break/Continue",
    intro:
      "Kotlin uses `break` to exit a loop early and `continue` to skip to the next iteration.",
    syntax: `for (i in 1..5) {
    if (i == 3) break
}

for (i in 1..5) {
    if (i == 3) continue
}`,
    example: `fun main() {
    for (i in 1..5) {
        if (i == 3) continue
        println(i)
    }
}`,
    explanation: [
      "`break` stops the loop completely.",
      "`continue` skips the rest of the current iteration.",
      "These statements are useful when loops need special control flow.",
    ],
    tryText: "Use `break` to stop a loop when the value reaches 4.",
  },
  arrays: {
    title: "Kotlin Arrays",
    intro:
      "Arrays store multiple values of the same type in a fixed-size collection.",
    syntax: `val colors = arrayOf("red", "green", "blue")`,
    example: `fun main() {
    val scores = arrayOf(90, 85, 88)

    println(scores[1])
    println(scores.joinToString())
}`,
    explanation: [
      "Array indexes start at `0`.",
      "Use `arrayOf()` to create a simple array.",
      "Arrays have fixed size after creation.",
    ],
    tryText: "Create an array of three names and print the first one.",
  },
  "for-loop": {
    title: "Kotlin For Loop",
    intro:
      "A `for` loop repeats code over a range or collection. It is one of the most common ways to iterate in Kotlin.",
    syntax: `for (i in 1..5) {
    println(i)
}`,
    example: `fun main() {
    for (i in 1..5) {
        println("Step $i")
    }
}`,
    explanation: [
      "A range like `1..5` includes both start and end values.",
      "`for` loops are simple and readable for counting or collection traversal.",
      "You can also loop through arrays and lists directly.",
    ],
    tryText: "Print numbers from 5 down to 1 with a `for` loop.",
  },
  ranges: {
    title: "Kotlin Ranges",
    intro:
      "Ranges represent sequences of values, often used in loops and checks.",
    syntax: `1..5
1 until 5
10 downTo 1
1..10 step 2`,
    example: `fun main() {
    for (i in 1..10 step 2) {
        println(i)
    }
}`,
    explanation: [
      "`1..5` includes both 1 and 5.",
      "`until` excludes the end value.",
      "`step` changes the increment, and `downTo` counts backward.",
    ],
    tryText: "Create a range that prints even numbers from 2 to 10.",
  },
  functions: {
    title: "Kotlin Functions",
    intro:
      "Functions group reusable logic into named blocks. They make programs easier to organize and maintain.",
    syntax: `fun greet() {
    println("Hello")
}`,
    example: `fun greet(name: String) {
    println("Hello, $name")
}

fun main() {
    greet("Ava")
}`,
    explanation: [
      "Functions start with the `fun` keyword.",
      "They can accept parameters and return values.",
      "Well-named functions make code easier to read and test.",
    ],
    tryText: "Create a function that prints your favorite topic and call it from `main()`.",
  },
  oop: {
    title: "Kotlin OOP",
    intro:
      "Object-oriented programming in Kotlin organizes code around classes, objects, properties, and behavior. It helps model real-world concepts clearly.",
    syntax: `class Car {
    val brand = "Tesla"
}`,
    example: `class User(val name: String)

fun main() {
    val user = User("Mira")
    println(user.name)
}`,
    explanation: [
      "OOP groups related data and behavior together.",
      "Kotlin supports classes, inheritance, constructors, and methods.",
      "You can write concise object-oriented code with less boilerplate than many older languages.",
    ],
    tryText: "Create a simple class with one property and print it from `main()`.",
  },
  "classes-objects": {
    title: "Kotlin Classes/Objects",
    intro:
      "A class defines a blueprint, and an object is an actual instance created from that class.",
    syntax: `class Person {
    var name = "Ava"
}

val p = Person()`,
    example: `class Person {
    var name = "Ava"
}

fun main() {
    val person = Person()
    println(person.name)
}`,
    explanation: [
      "Classes describe structure and behavior.",
      "Objects are created by calling the class name like a function.",
      "Properties are accessed using dot notation such as `person.name`.",
    ],
    tryText: "Create an object and change one property before printing it.",
  },
  constructors: {
    title: "Kotlin Constructors",
    intro:
      "Constructors let you pass values when creating an object, which is useful for setting up properties immediately.",
    syntax: `class User(val name: String, val age: Int)`,
    example: `class User(val name: String, val age: Int)

fun main() {
    val user = User("Ravi", 22)
    println("\${user.name} \${user.age}")
}`,
    explanation: [
      "Primary constructors are declared in the class header.",
      "Constructor parameters can become properties by adding `val` or `var`.",
      "This keeps class definitions short and clear.",
    ],
    tryText: "Create a `Book` class with constructor parameters for title and pages.",
  },
  "class-functions": {
    title: "Kotlin Class Functions",
    intro:
      "Class functions define behavior inside a class. They are also called methods.",
    syntax: `class Greeter {
    fun sayHello() {
        println("Hello")
    }
}`,
    example: `class Greeter {
    fun sayHello(name: String) {
        println("Hello, $name")
    }
}

fun main() {
    val greeter = Greeter()
    greeter.sayHello("Ava")
}`,
    explanation: [
      "Methods work like normal functions, but belong to a class.",
      "They can access the object’s properties directly.",
      "Class functions make objects useful by giving them behavior.",
    ],
    tryText: "Add another function to the class that prints a goodbye message.",
  },
  inheritance: {
    title: "Kotlin Inheritance",
    intro:
      "Inheritance lets one class build on another. In Kotlin, classes are final by default, so you must mark a base class as `open` to inherit from it.",
    syntax: `open class Animal

class Dog : Animal()`,
    example: `open class Animal {
    fun sound() {
        println("Animal sound")
    }
}

class Dog : Animal()

fun main() {
    val dog = Dog()
    dog.sound()
}`,
    explanation: [
      "Use `open` on a class or method that should be inherited or overridden.",
      "The child class uses `:` followed by the parent class name.",
      "Inheritance is useful when several classes share common behavior.",
    ],
    tryText: "Create a parent class and one child class that reuses a method.",
  },
  compiler: {
    title: "Kotlin Compiler",
    intro:
      "The Kotlin compiler turns Kotlin source code into runnable bytecode or native output depending on the target. Most beginners use the JVM compiler first.",
    syntax: `kotlinc Main.kt -include-runtime -d main.jar
java -jar main.jar`,
    example: `fun main() {
    println("Compile and run Kotlin")
}`,
    explanation: [
      "`kotlinc` compiles Kotlin source files.",
      "On the JVM, Kotlin code usually runs as compiled bytecode.",
      "IDE tools often compile automatically while you work.",
    ],
    tryText: "Save the example in a Kotlin file and compile it with your toolchain.",
  },
  exercises: {
    title: "Kotlin Exercises",
    intro:
      "Exercises help turn reading into skill. After each Kotlin topic, try a small program that uses the same syntax in a slightly different way.",
    syntax: `1. Read the concept
2. Type the example
3. Change one value
4. Verify the output`,
    example: `fun main() {
    val numbers = arrayOf(2, 4, 6, 8)
    var sum = 0

    for (number in numbers) {
        sum += number
    }

    println("Sum: $sum")
}`,
    explanation: [
      "Small focused exercises are better than copying long examples passively.",
      "Changing values yourself helps you understand what each line does.",
      "Exercises are a good bridge from syntax to problem solving.",
    ],
    tryText: "Change the array values and check that the sum updates correctly.",
  },
  quiz: {
    title: "Kotlin Quiz",
    intro:
      "A quiz page is a good review point for Kotlin syntax, variables, conditions, loops, and functions.",
    syntax: `val answer = "B"
if (answer == "B") println("Correct")`,
    example: `fun main() {
    val answer = "B"

    if (answer == "B") {
        println("Correct")
    } else {
        println("Try again")
    }
}`,
    explanation: [
      "Quiz-style review helps reinforce the main Kotlin concepts quickly.",
      "Conditions and simple values are enough to build basic checks.",
      "You can expand this pattern into a full interactive quiz later.",
    ],
    tryText: "Change the answer value and test both branches.",
  },
  syllabus: {
    title: "Kotlin Syllabus",
    intro:
      "A practical Kotlin syllabus starts with syntax and variables, then moves through control flow, functions, collections, and object-oriented programming.",
    syntax: `1. Basics
2. Control flow
3. Functions
4. Arrays and ranges
5. Classes and inheritance`,
    example: `fun main() {
    println("Week 1: Basics")
    println("Week 2: Conditions and loops")
    println("Week 3: Functions and classes")
}`,
    explanation: [
      "Start with simple console programs to build confidence.",
      "Practice loops and conditions before jumping into classes.",
      "End with small projects that combine functions and objects.",
    ],
    tryText: "Print your own 3-step Kotlin syllabus.",
  },
  "study-plan": {
    title: "Kotlin Study Plan",
    intro:
      "A study plan helps learners turn a long tutorial into steady progress. Short daily practice works better than reading everything at once.",
    syntax: `Day 1: Learn syntax
Day 2: Practice loops
Day 3: Build a small program`,
    example: `fun main() {
    val tasks = listOf(
        "Read one lesson",
        "Type one example",
        "Solve one mini exercise"
    )

    for (task in tasks) {
        println(task)
    }
}`,
    explanation: [
      "Consistency matters more than long study sessions.",
      "Typing examples is more effective than only reading them.",
      "Mini projects help combine multiple Kotlin topics naturally.",
    ],
    tryText: "Replace the task list with your own weekly Kotlin plan.",
  },
  certificate: {
    title: "Kotlin Certificate",
    intro:
      "A certificate page usually marks completion, but the real goal is being able to write small Kotlin programs confidently without relying on placeholders.",
    syntax: `println("Kotlin path completed")`,
    example: `fun main() {
    val completedTopics = listOf(
        "Variables",
        "Conditions",
        "Loops",
        "Functions",
        "Classes"
    )

    println(completedTopics.joinToString())
}`,
    explanation: [
      "Completion is most meaningful when paired with real coding practice.",
      "Review the key Kotlin topics before moving on to larger projects.",
      "Build one small app to prove you can combine the concepts together.",
    ],
    tryText: "Replace the topic list with the lessons you have finished.",
  },
};

const targets = ["tutorials/kotlin", "public/tutorials/kotlin"];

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
  return `<!-- Generated by scripts/rewrite-kotlin-tutorials.mjs -->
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

  console.log(`Rewrote ${order.length} Kotlin tutorial pages in ${targets.join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
