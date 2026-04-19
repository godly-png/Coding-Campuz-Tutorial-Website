import fs from "node:fs/promises";
import path from "node:path";

const order = [
  "index",
  "introduction",
  "get-started",
  "syntax",
  "comments",
  "variables",
  "declare-variables",
  "declare-multiple",
  "variables-2",
  "naming-rules",
  "constants",
  "output",
  "output-functions",
  "formatting-verbs",
  "data-types",
  "basic-data-types",
  "boolean",
  "integer",
  "float",
  "string",
  "arrays",
  "slices",
  "create-slice",
  "modify-slice",
  "operators",
  "operators-2",
  "arithmetic",
  "assignment",
  "comparison",
  "logical",
  "bitwise",
  "conditions",
  "conditions-2",
  "if-statement",
  "if-else-statement",
  "else-if-statement",
  "nested-if",
  "switch",
  "single-case",
  "multi-case",
  "loops",
  "functions",
  "create-call-function",
  "parameters-arguments",
  "function-returns",
  "recursion",
  "struct",
  "maps",
  "exercises",
  "compiler",
  "syllabus",
  "study-plan",
  "certificate",
];

const lessons = {
  index: {
    title: "Go Home",
    intro:
      "Go is a fast, compiled programming language designed for simple syntax, strong tooling, and reliable concurrency. This tutorial starts with the basics and moves step by step into real Go programs.",
    syntax: `package main

import "fmt"

func main() {
  fmt.Println("Hello, Go!")
}`,
    example: `package main

import "fmt"

func main() {
  fmt.Println("Welcome to the Go tutorial")
}`,
    explanation: [
      "Every runnable Go program starts with a package declaration.",
      'The `main` package and `main()` function make the program executable.',
      'The `fmt` package is commonly used for printing output to the terminal.',
    ],
    tryText: "Change the message and run the program again to confirm the Go toolchain is working.",
  },
  introduction: {
    title: "Go Introduction",
    intro:
      "Go, often called Golang, was created at Google to make software easier to build and maintain. It focuses on readable code, fast compilation, and built-in support for modern backend development.",
    syntax: `package main

func main() {
}`,
    example: `package main

import "fmt"

func main() {
  fmt.Println("Go is simple, fast, and practical.")
}`,
    explanation: [
      "Go code is intentionally minimal, so programs are easier to read.",
      "The standard library includes tools for HTTP, JSON, files, testing, and more.",
      "Go is widely used for APIs, cloud tools, command-line apps, and distributed systems.",
    ],
    tryText: "Update the output with one reason you want to learn Go.",
  },
  "get-started": {
    title: "Go Get Started",
    intro:
      "To get started with Go, install the Go SDK, create a file named `main.go`, and run it with the Go command-line tools.",
    syntax: `go version
go run main.go
go build main.go`,
    example: `package main

import "fmt"

func main() {
  fmt.Println("My first Go program")
}`,
    explanation: [
      "`go version` confirms that Go is installed.",
      "`go run main.go` compiles and runs the file in one step.",
      "`go build main.go` creates an executable you can run separately.",
    ],
    tryText: "Save the program as `main.go`, then run it with `go run main.go`.",
  },
  syntax: {
    title: "Go Syntax",
    intro:
      "Go syntax is compact and strict. Code blocks use braces, statements do not end with semicolons in normal writing, and formatting is usually handled automatically by `gofmt`.",
    syntax: `package main

import "fmt"

func main() {
  fmt.Println("Go syntax")
}`,
    example: `package main

import "fmt"

func main() {
  age := 21
  fmt.Println("Age:", age)
}`,
    explanation: [
      "Go uses indentation for readability, but braces define the block.",
      "Short variable declaration uses `:=` inside functions.",
      "Go code is typically formatted with `gofmt`, so style stays consistent.",
    ],
    tryText: "Replace `age := 21` with your own value and print a different label.",
  },
  comments: {
    title: "Go Comments",
    intro:
      "Comments explain code for humans. Go supports single-line and multi-line comments, and good comments focus on intent rather than repeating the code.",
    syntax: `// Single-line comment

/*
Multi-line
comment
*/`,
    example: `package main

import "fmt"

func main() {
  // Print a welcome message
  fmt.Println("Learning Go comments")
}`,
    explanation: [
      "Use `//` for short notes above or beside code.",
      "Use `/* ... */` for longer explanations or temporary block comments.",
      "Keep comments meaningful, especially around business rules or tricky logic.",
    ],
    tryText: "Add one comment above `fmt.Println` that explains what the line does.",
  },
  variables: {
    title: "Go Variables",
    intro:
      "Variables store values that can change while a program runs. In Go, you can declare variables with `var` or use short declaration with `:=` inside functions.",
    syntax: `var name string = "Ava"
age := 25`,
    example: `package main

import "fmt"

func main() {
  var city string = "Pune"
  country := "India"

  fmt.Println(city, country)
}`,
    explanation: [
      "`var` works both inside and outside functions.",
      "`:=` is a shorthand that infers the type from the assigned value.",
      "Variable names should describe what the value represents.",
    ],
    tryText: "Create two variables for your name and favorite language, then print them.",
  },
  "declare-variables": {
    title: "Declare Variables",
    intro:
      "A basic Go variable declaration defines a name, optional type, and optional starting value.",
    syntax: `var score int
var name string = "Mira"`,
    example: `package main

import "fmt"

func main() {
  var score int = 90
  var player string = "Mira"

  fmt.Println(player, score)
}`,
    explanation: [
      "When you provide a type, Go checks that the assigned value matches it.",
      "If you omit a value, the variable gets the zero value for its type.",
      "Typed declarations are useful when you want the code to be explicit.",
    ],
    tryText: "Declare an `int` variable for marks and a `string` variable for a student name.",
  },
  "declare-multiple": {
    title: "Declare Multiple",
    intro:
      "Go lets you declare multiple variables in one statement, which is useful when values belong together.",
    syntax: `var a, b, c int = 1, 2, 3
name, age := "Riya", 19`,
    example: `package main

import "fmt"

func main() {
  var width, height int = 640, 480
  title, active := "Dashboard", true

  fmt.Println(width, height, title, active)
}`,
    explanation: [
      "Multiple declarations reduce repeated code when values share a type.",
      "You can mix `var` with explicit types or `:=` with inferred types.",
      "Keep grouped variables related so the code stays readable.",
    ],
    tryText: "Declare three integers in one line and print their sum.",
  },
  "variables-2": {
    title: "Variables",
    intro:
      "Go variables can be declared with a type, with inferred type, or without an initial value. The right form depends on where you are writing the code and how clear you want the type to be.",
    syntax: `var total int = 50
var discount = 10
price := 99.5`,
    example: `package main

import "fmt"

func main() {
  var total int = 50
  var discount = 10
  finalPrice := total - discount

  fmt.Println(finalPrice)
}`,
    explanation: [
      "If you assign a value, Go can often infer the type automatically.",
      "Use short declarations for local variables inside functions.",
      "Choose the declaration style that keeps the code easiest to understand.",
    ],
    tryText: "Create three variables that represent an item price, discount, and final price.",
  },
  "naming-rules": {
    title: "Naming Rules",
    intro:
      "Good Go variable names improve readability. Names should be clear, valid identifiers, and follow Go naming conventions.",
    syntax: `userName := "Asha"
totalAmount := 1250`,
    example: `package main

import "fmt"

func main() {
  userName := "Asha"
  totalAmount := 1250

  fmt.Println(userName, totalAmount)
}`,
    explanation: [
      "Names can use letters, digits, and underscores, but cannot start with a digit.",
      "Go commonly uses camelCase for local names like `userName`.",
      "Names starting with an uppercase letter are exported from a package.",
    ],
    tryText: "Rename a vague variable like `x` to something descriptive such as `totalAmount`.",
  },
  constants: {
    title: "Go Constants",
    intro:
      "Constants store values that must not change. They are useful for fixed numbers, labels, and configuration-like values known at compile time.",
    syntax: `const pi = 3.14159
const appName string = "CodeForge"`,
    example: `package main

import "fmt"

const appName = "CodeForge"

func main() {
  fmt.Println(appName)
}`,
    explanation: [
      "Use `const` when a value should stay fixed.",
      "Constants can be typed or untyped.",
      "Trying to reassign a constant causes a compile-time error.",
    ],
    tryText: "Create a constant for your app name and print it.",
  },
  output: {
    title: "Go Output",
    intro:
      "Go uses the `fmt` package for most terminal output. Different functions let you print plain text, values, or formatted strings.",
    syntax: `fmt.Print("Hello")
fmt.Println("Hello")
fmt.Printf("Age: %d", 21)`,
    example: `package main

import "fmt"

func main() {
  fmt.Print("Hello ")
  fmt.Println("Go")
  fmt.Printf("Score: %d\n", 95)
}`,
    explanation: [
      "`Print` writes output without a new line.",
      "`Println` adds spaces between values and ends with a new line.",
      "`Printf` uses formatting verbs such as `%d` and `%s`.",
    ],
    tryText: "Print your name with `Println`, then print a number with `Printf`.",
  },
  "output-functions": {
    title: "Output functions",
    intro:
      "The `fmt` package includes a family of output functions. Each one is useful in a slightly different situation.",
    syntax: `fmt.Print()
fmt.Println()
fmt.Printf()`,
    example: `package main

import "fmt"

func main() {
  fmt.Print("Go ")
  fmt.Println("output")
  fmt.Printf("Pi: %.2f\n", 3.14159)
}`,
    explanation: [
      "`Print` is useful when you want manual control over spacing and new lines.",
      "`Println` is the easiest way to print values for debugging and learning.",
      "`Printf` is best when you need formatted output like decimals or aligned text.",
    ],
    tryText: "Try all three functions and compare how the output changes.",
  },
  "formatting-verbs": {
    title: "Formatting verbs",
    intro:
      "Formatting verbs tell `fmt.Printf` how to display values. They are placeholders inside a string such as `%d` for integers or `%s` for strings.",
    syntax: `%v  // default format
%T  // type
%d  // integer
%f  // float
%s  // string
%t  // boolean`,
    example: `package main

import "fmt"

func main() {
  name := "Neel"
  age := 24
  score := 91.75

  fmt.Printf("Name: %s\n", name)
  fmt.Printf("Age: %d\n", age)
  fmt.Printf("Score: %.1f\n", score)
}`,
    explanation: [
      "Choose the verb that matches the value type.",
      "You can control float precision with forms like `%.2f`.",
      "Use `%T` when you want to inspect the type of a variable.",
    ],
    tryText: "Print one string, one integer, and one float using matching verbs.",
  },
  "data-types": {
    title: "Go Data Types",
    intro:
      "A data type describes what kind of value a variable can store. Go has basic types for text, numbers, and booleans, plus composite types such as arrays, slices, maps, and structs.",
    syntax: `var active bool = true
var count int = 10
var price float64 = 49.99
var name string = "Go"`,
    example: `package main

import "fmt"

func main() {
  active := true
  count := 10
  price := 49.99
  name := "Go"

  fmt.Println(active, count, price, name)
}`,
    explanation: [
      "Types help Go catch mistakes early at compile time.",
      "Go can infer types from assigned values in many cases.",
      "Understanding the basic types makes later topics much easier.",
    ],
    tryText: "Create one variable each for a string, integer, float, and boolean.",
  },
  "basic-data-types": {
    title: "Basic Data Types",
    intro:
      "The most common basic data types in Go are `bool`, `string`, integer types like `int`, and floating-point types like `float64`.",
    syntax: `var ready bool
var title string
var year int
var price float64`,
    example: `package main

import "fmt"

func main() {
  ready := true
  title := "Go Basics"
  year := 2026
  price := 199.99

  fmt.Println(ready, title, year, price)
}`,
    explanation: [
      "`bool` stores `true` or `false`.",
      "`string` stores text values.",
      "`int` and `float64` are common numeric choices for general programs.",
    ],
    tryText: "Print one value from each basic type in a single program.",
  },
  boolean: {
    title: "Boolean",
    intro:
      "A boolean stores one of two values: `true` or `false`. Booleans are used for decisions, comparisons, and program state.",
    syntax: `isLoggedIn := true
isAdmin := false`,
    example: `package main

import "fmt"

func main() {
  isLoggedIn := true
  fmt.Println("Logged in:", isLoggedIn)
}`,
    explanation: [
      "Booleans are often the result of comparisons such as `age >= 18`.",
      "They are heavily used in `if` statements and loops.",
      "A boolean variable should usually have a name that reads like a yes/no question.",
    ],
    tryText: "Create a boolean like `hasAccess := true` and print it.",
  },
  integer: {
    title: "Integer",
    intro:
      "Integers store whole numbers without decimal points. Go provides several integer types, but `int` is the most common starting point.",
    syntax: `count := 42
var year int = 2026`,
    example: `package main

import "fmt"

func main() {
  students := 32
  bonus := 8

  fmt.Println(students + bonus)
}`,
    explanation: [
      "Use integers for counts, indexes, and whole-number math.",
      "`int` is convenient for general-purpose code.",
      "If you need a specific size, Go also offers types like `int32` and `int64`.",
    ],
    tryText: "Store two whole numbers and print their sum.",
  },
  float: {
    title: "Float",
    intro:
      "Floating-point types store numbers with decimal values. `float64` is the most common floating type in Go.",
    syntax: `price := 49.95
var rate float64 = 7.5`,
    example: `package main

import "fmt"

func main() {
  price := 49.95
  tax := 4.50

  fmt.Printf("Total: %.2f\n", price+tax)
}`,
    explanation: [
      "Use float types for measurements, percentages, and decimal values.",
      "`float64` gives better precision than `float32` in most programs.",
      "Use formatting like `%.2f` to control how floats are displayed.",
    ],
    tryText: "Store a product price and print it with two decimal places.",
  },
  string: {
    title: "String",
    intro:
      "Strings store text. In Go, strings are written inside double quotes and can be combined, printed, and formatted easily.",
    syntax: `name := "CodeForge"
message := "Learn Go"`,
    example: `package main

import "fmt"

func main() {
  first := "Go"
  second := "Language"

  fmt.Println(first + " " + second)
}`,
    explanation: [
      "Strings are immutable, which means operations create new values instead of changing the original text.",
      "You can join strings with the `+` operator.",
      "Use strings for names, labels, messages, and file data.",
    ],
    tryText: "Create two string variables and join them into one sentence.",
  },
  arrays: {
    title: "Go Arrays",
    intro:
      "An array stores a fixed number of values of the same type. Its length is part of the type, so a `[3]int` is different from a `[5]int`.",
    syntax: `var nums [3]int
colors := [3]string{"red", "green", "blue"}`,
    example: `package main

import "fmt"

func main() {
  scores := [3]int{90, 85, 88}
  fmt.Println(scores)
  fmt.Println(scores[1])
}`,
    explanation: [
      "Arrays have a fixed size decided when they are declared.",
      "Indexing starts at `0`.",
      "Slices are more flexible than arrays and are used more often in real Go code.",
    ],
    tryText: "Create an array of three integers and print the second element.",
  },
  slices: {
    title: "Go Slices",
    intro:
      "Slices are flexible, dynamic views over arrays. They are one of the most frequently used collection types in Go.",
    syntax: `nums := []int{10, 20, 30}
nums = append(nums, 40)`,
    example: `package main

import "fmt"

func main() {
  fruits := []string{"apple", "banana"}
  fruits = append(fruits, "orange")

  fmt.Println(fruits)
}`,
    explanation: [
      "Slices can grow and shrink, unlike arrays.",
      "The built-in `append` function adds new elements.",
      "Slices are usually the preferred choice for ordered collections.",
    ],
    tryText: "Create a slice of strings and append one more item.",
  },
  "create-slice": {
    title: "Create slice",
    intro:
      "A slice can be created with a literal, from an array, or with the `make` function.",
    syntax: `nums := []int{1, 2, 3}
letters := make([]string, 3)`,
    example: `package main

import "fmt"

func main() {
  nums := []int{1, 2, 3}
  letters := make([]string, 2)
  letters[0] = "A"
  letters[1] = "B"

  fmt.Println(nums)
  fmt.Println(letters)
}`,
    explanation: [
      "Slice literals are the easiest way to start with known values.",
      "`make` is useful when you know the length or capacity you want.",
      "A slice can be created from an array section like `arr[1:3]`.",
    ],
    tryText: "Create one slice with a literal and one slice with `make`.",
  },
  "modify-slice": {
    title: "Modify slice",
    intro:
      "You can change slice elements by index and grow the slice with `append`.",
    syntax: `nums[0] = 100
nums = append(nums, 200)`,
    example: `package main

import "fmt"

func main() {
  nums := []int{10, 20, 30}
  nums[1] = 25
  nums = append(nums, 40)

  fmt.Println(nums)
}`,
    explanation: [
      "Slices are mutable, so element values can be changed.",
      "Appending may create a larger backing array automatically.",
      "Always make sure the index exists before assigning to it.",
    ],
    tryText: "Modify one element in a slice, then append a new value.",
  },
  operators: {
    title: "Go Operators",
    intro:
      "Operators perform actions on values and variables. Go includes arithmetic, assignment, comparison, logical, and bitwise operators.",
    syntax: `a + b
a == b
isReady && isValid`,
    example: `package main

import "fmt"

func main() {
  a, b := 10, 3
  fmt.Println(a+b, a>b, a%b)
}`,
    explanation: [
      "Arithmetic operators work with numbers.",
      "Comparison operators return boolean values.",
      "Logical operators combine boolean expressions.",
    ],
    tryText: "Try one arithmetic, one comparison, and one logical operation in the same program.",
  },
  "operators-2": {
    title: "Operators",
    intro:
      "Understanding operators is essential because they appear in almost every Go program, from calculations to conditions.",
    syntax: `+  -  *  /  %
=  -=
==  !=  >  <
&&  ||  !`,
    example: `package main

import "fmt"

func main() {
  x := 8
  y := 2

  fmt.Println(x + y)
  fmt.Println(x == y)
  fmt.Println(x > 0 && y > 0)
}`,
    explanation: [
      "Operators work according to the type of the values involved.",
      "Some operators produce numbers, while others produce `true` or `false`.",
      "Learning operator groups helps you read conditions and expressions quickly.",
    ],
    tryText: "Write one line each for addition, equality, and logical AND.",
  },
  arithmetic: {
    title: "Arithmetic",
    intro:
      "Arithmetic operators let you add, subtract, multiply, divide, and find the remainder between numbers.",
    syntax: `+  -  *  /  %`,
    example: `package main

import "fmt"

func main() {
  a, b := 15, 4

  fmt.Println("Add:", a+b)
  fmt.Println("Subtract:", a-b)
  fmt.Println("Multiply:", a*b)
  fmt.Println("Divide:", a/b)
  fmt.Println("Remainder:", a%b)
}`,
    explanation: [
      "`/` between integers returns integer division.",
      "`%` gives the remainder after division.",
      "Arithmetic operators are commonly used in calculations, loops, and indexing.",
    ],
    tryText: "Use two integers and print all five arithmetic results.",
  },
  assignment: {
    title: "Assignment",
    intro:
      "Assignment operators store and update values in variables.",
    syntax: `x = 10
x += 5
x -= 2`,
    example: `package main

import "fmt"

func main() {
  score := 50
  score += 10
  score -= 5

  fmt.Println(score)
}`,
    explanation: [
      "`=` assigns a value to a variable.",
      "Combined operators like `+=` make updates shorter and clearer.",
      "Use assignment when state changes during program execution.",
    ],
    tryText: "Start with a number, then update it using `+=` and `-=`.",
  },
  comparison: {
    title: "Comparison",
    intro:
      "Comparison operators compare two values and return a boolean result.",
    syntax: `==  !=  >  <  >=  <=`,
    example: `package main

import "fmt"

func main() {
  a, b := 12, 18

  fmt.Println(a == b)
  fmt.Println(a < b)
  fmt.Println(b >= 18)
}`,
    explanation: [
      "Comparison results are usually used inside conditions.",
      "The result is always `true` or `false`.",
      "Choose the operator that matches the rule you want to test.",
    ],
    tryText: "Compare two numbers and print at least three comparison results.",
  },
  logical: {
    title: "Logical",
    intro:
      "Logical operators combine or invert boolean values.",
    syntax: `&&
||
!`,
    example: `package main

import "fmt"

func main() {
  isAdult := true
  hasTicket := false

  fmt.Println(isAdult && hasTicket)
  fmt.Println(isAdult || hasTicket)
  fmt.Println(!hasTicket)
}`,
    explanation: [
      "`&&` returns true only if both expressions are true.",
      "`||` returns true if at least one expression is true.",
      "`!` flips a boolean from true to false or false to true.",
    ],
    tryText: "Create two boolean variables and test them with all three logical operators.",
  },
  bitwise: {
    title: "Bitwise",
    intro:
      "Bitwise operators work directly on the binary representation of integers.",
    syntax: `&
|
^
<<
>>`,
    example: `package main

import "fmt"

func main() {
  a := 5
  b := 3

  fmt.Println(a & b)
  fmt.Println(a | b)
  fmt.Println(a << 1)
}`,
    explanation: [
      "Bitwise operators are useful in low-level programming and performance-sensitive code.",
      "`&` keeps only bits that are set in both values.",
      "`<<` shifts bits left and usually multiplies by powers of two.",
    ],
    tryText: "Try `a := 6` and `b := 2`, then print `a & b` and `a << 1`.",
  },
  conditions: {
    title: "Go Conditions",
    intro:
      "Conditions help a program decide which block of code to run. In Go, conditions are usually written with `if`, `else if`, `else`, or `switch`.",
    syntax: `if condition {
  // code
}`,
    example: `package main

import "fmt"

func main() {
  age := 20

  if age >= 18 {
    fmt.Println("Adult")
  }
}`,
    explanation: [
      "A condition is an expression that produces `true` or `false`.",
      "Go does not require parentheses around `if` conditions.",
      "Clean conditions make business rules easier to follow.",
    ],
    tryText: "Write an `if` condition that checks whether a number is positive.",
  },
  "conditions-2": {
    title: "Conditions",
    intro:
      "Go conditions are built from boolean expressions such as comparisons and logical combinations.",
    syntax: `marks >= 40
age > 18 && hasID`,
    example: `package main

import "fmt"

func main() {
  marks := 72

  if marks >= 40 {
    fmt.Println("Pass")
  }
}`,
    explanation: [
      "Conditions commonly use comparison operators like `>=` and `==`.",
      "Logical operators let you combine multiple checks into one rule.",
      "Try to keep each condition readable and easy to test.",
    ],
    tryText: "Create a condition that checks both age and membership.",
  },
  "if-statement": {
    title: "if Statement",
    intro:
      "An `if` statement runs a block only when its condition is true.",
    syntax: `if score >= 50 {
  fmt.Println("Passed")
}`,
    example: `package main

import "fmt"

func main() {
  temperature := 32

  if temperature > 30 {
    fmt.Println("Hot day")
  }
}`,
    explanation: [
      "Use a simple `if` when only one branch needs to run.",
      "If the condition is false, the block is skipped.",
      "This is the most common decision statement in Go.",
    ],
    tryText: "Write an `if` statement that prints a message when a number is even.",
  },
  "if-else-statement": {
    title: "if else Statement",
    intro:
      "Use `if else` when exactly one of two blocks should run.",
    syntax: `if condition {
  // true block
} else {
  // false block
}`,
    example: `package main

import "fmt"

func main() {
  age := 16

  if age >= 18 {
    fmt.Println("Eligible")
  } else {
    fmt.Println("Not eligible")
  }
}`,
    explanation: [
      "The `else` block runs only when the `if` condition is false.",
      "This pattern is useful for binary decisions like yes/no or pass/fail.",
      "Keep each branch small and clear when possible.",
    ],
    tryText: "Check if a number is positive, otherwise print that it is not positive.",
  },
  "else-if-statement": {
    title: "else if Statement",
    intro:
      "Use `else if` when you need more than two decision branches.",
    syntax: `if condition1 {
} else if condition2 {
} else {
}`,
    example: `package main

import "fmt"

func main() {
  score := 82

  if score >= 90 {
    fmt.Println("Grade A")
  } else if score >= 75 {
    fmt.Println("Grade B")
  } else {
    fmt.Println("Grade C")
  }
}`,
    explanation: [
      "Conditions are checked from top to bottom.",
      "The first matching branch runs, and the rest are skipped.",
      "Order matters, so put the most specific or highest-priority checks first.",
    ],
    tryText: "Create a grading program with `if`, `else if`, and `else`.",
  },
  "nested-if": {
    title: "Nested if",
    intro:
      "A nested `if` is an `if` statement inside another `if` block. It is useful when a second check matters only after the first condition is true.",
    syntax: `if condition1 {
  if condition2 {
  }
}`,
    example: `package main

import "fmt"

func main() {
  age := 22
  hasID := true

  if age >= 18 {
    if hasID {
      fmt.Println("Entry allowed")
    }
  }
}`,
    explanation: [
      "Nested conditions are helpful when decisions depend on a sequence of checks.",
      "Too much nesting can make code harder to read, so keep it shallow when possible.",
      "You can often replace deep nesting with logical operators or early returns.",
    ],
    tryText: "Write a nested `if` that checks both login status and admin access.",
  },
  switch: {
    title: "Go Switch",
    intro:
      "A `switch` statement is a cleaner alternative to long `if else if` chains when one value needs to be compared against several options.",
    syntax: `switch day {
case "Mon":
  fmt.Println("Start")
default:
  fmt.Println("Other")
}`,
    example: `package main

import "fmt"

func main() {
  day := "Sat"

  switch day {
  case "Sat", "Sun":
    fmt.Println("Weekend")
  default:
    fmt.Println("Weekday")
  }
}`,
    explanation: [
      "Go `switch` stops after a matching case unless you explicitly use `fallthrough`.",
      "Multiple values can share the same case.",
      "`default` runs when no other case matches.",
    ],
    tryText: "Create a `switch` that prints the month quarter for a month number.",
  },
  "single-case": {
    title: "Single-case",
    intro:
      "A single-case switch checks one value against one case at a time.",
    syntax: `switch value {
case 1:
  fmt.Println("One")
default:
  fmt.Println("Other")
}`,
    example: `package main

import "fmt"

func main() {
  level := 1

  switch level {
  case 1:
    fmt.Println("Beginner")
  default:
    fmt.Println("Unknown")
  }
}`,
    explanation: [
      "Use a single case when only one exact match needs special handling.",
      "This is easy to read when the decision is simple.",
      "`default` is still useful as a fallback for unmatched values.",
    ],
    tryText: "Switch on a number and print a message for exactly one matching case.",
  },
  "multi-case": {
    title: "Multi-case",
    intro:
      "Go lets you group several values in one `case`, which keeps related logic together.",
    syntax: `switch day {
case "Sat", "Sun":
  fmt.Println("Weekend")
}`,
    example: `package main

import "fmt"

func main() {
  grade := "B"

  switch grade {
  case "A", "B":
    fmt.Println("Great job")
  case "C", "D":
    fmt.Println("Keep improving")
  default:
    fmt.Println("Try again")
  }
}`,
    explanation: [
      "Grouped cases remove repeated code for the same outcome.",
      "This is useful for categories like weekends, grade bands, or command aliases.",
      "Each case can contain one or more comma-separated values.",
    ],
    tryText: "Group two month values in one case and print the same season name.",
  },
  loops: {
    title: "Go Loops",
    intro:
      "Go has one looping keyword, `for`, but it can be used in several ways: as a classic loop, a while-style loop, and a range loop.",
    syntax: `for i := 0; i < 5; i++ {
  fmt.Println(i)
}`,
    example: `package main

import "fmt"

func main() {
  for i := 1; i <= 5; i++ {
    fmt.Println(i)
  }
}`,
    explanation: [
      "The classic `for` loop includes initialization, condition, and update parts.",
      "Go also supports `for condition {}` for while-style looping.",
      "Use `range` to iterate over slices, arrays, maps, and strings.",
    ],
    tryText: "Print numbers from 1 to 10 with a `for` loop.",
  },
  functions: {
    title: "Go Functions",
    intro:
      "Functions group reusable logic. They help break a program into smaller, named tasks.",
    syntax: `func greet() {
  fmt.Println("Hello")
}`,
    example: `package main

import "fmt"

func greet() {
  fmt.Println("Hello from a function")
}

func main() {
  greet()
}`,
    explanation: [
      "A function starts with the `func` keyword.",
      "Functions can accept parameters and return values.",
      "Small functions make programs easier to test and maintain.",
    ],
    tryText: "Create a function named `welcome` and call it from `main()`.",
  },
  "create-call-function": {
    title: "Create/Call Function",
    intro:
      "To use a function, first define it with `func`, then call it by name.",
    syntax: `func sayHi() {
  fmt.Println("Hi")
}

sayHi()`,
    example: `package main

import "fmt"

func sayHi() {
  fmt.Println("Hi from Go")
}

func main() {
  sayHi()
}`,
    explanation: [
      "A function definition describes what the function does.",
      "A function call runs that code.",
      "The function must be in scope before you can use it.",
    ],
    tryText: "Define a function that prints your favorite programming topic and call it twice.",
  },
  "parameters-arguments": {
    title: "Parameters/Arguments",
    intro:
      "Parameters are variables listed in the function definition. Arguments are the actual values passed when the function is called.",
    syntax: `func greet(name string) {
  fmt.Println("Hello", name)
}

greet("Ravi")`,
    example: `package main

import "fmt"

func greet(name string, age int) {
  fmt.Println("Hello", name, "Age:", age)
}

func main() {
  greet("Ravi", 22)
}`,
    explanation: [
      "Parameters make functions reusable with different input values.",
      "Each argument must match the expected type.",
      "Use descriptive parameter names to make the function easier to understand.",
    ],
    tryText: "Create a function that accepts a product name and price, then prints both.",
  },
  "function-returns": {
    title: "Function Returns",
    intro:
      "Functions can return values back to the caller. This is useful when a function calculates something instead of only printing it.",
    syntax: `func add(a int, b int) int {
  return a + b
}`,
    example: `package main

import "fmt"

func add(a int, b int) int {
  return a + b
}

func main() {
  result := add(5, 7)
  fmt.Println(result)
}`,
    explanation: [
      "The return type is written after the parameter list.",
      "Use the `return` keyword to send a value back.",
      "Returned values can be stored, printed, or passed into other functions.",
    ],
    tryText: "Write a function that returns the square of a number.",
  },
  recursion: {
    title: "Recursion",
    intro:
      "Recursion happens when a function calls itself. It is useful for problems that can be broken into smaller versions of the same task.",
    syntax: `func countdown(n int) {
  if n == 0 {
    return
  }
  countdown(n - 1)
}`,
    example: `package main

import "fmt"

func factorial(n int) int {
  if n == 1 {
    return 1
  }
  return n * factorial(n-1)
}

func main() {
  fmt.Println(factorial(5))
}`,
    explanation: [
      "Recursive functions need a base case to stop.",
      "Each call should move closer to that base case.",
      "Recursion is elegant for some problems, but loops are often simpler for basic repetition.",
    ],
    tryText: "Change the example to calculate `factorial(4)` and verify the result.",
  },
  struct: {
    title: "Go Struct",
    intro:
      "A struct groups related fields into one custom type. It is one of Go’s main tools for modeling real-world data.",
    syntax: `type User struct {
  Name string
  Age  int
}`,
    example: `package main

import "fmt"

type User struct {
  Name string
  Age  int
}

func main() {
  user := User{Name: "Ava", Age: 28}
  fmt.Println(user.Name, user.Age)
}`,
    explanation: [
      "A struct lets you store related data under one name.",
      "Fields are accessed with dot notation like `user.Name`.",
      "Structs are used heavily in APIs, database models, and configuration data.",
    ],
    tryText: "Create a `Book` struct with `Title` and `Pages`, then print both fields.",
  },
  maps: {
    title: "Go Maps",
    intro:
      "A map stores key-value pairs. It is useful when you need fast lookup by a key such as a name, ID, or label.",
    syntax: `ages := map[string]int{
  "Ava": 28,
  "Neel": 24,
}`,
    example: `package main

import "fmt"

func main() {
  scores := map[string]int{
    "math": 90,
    "science": 95,
  }

  fmt.Println(scores["math"])
}`,
    explanation: [
      "Map keys must be unique.",
      "You access values with the key, such as `scores[\"math\"]`.",
      "Maps are ideal for dictionaries, settings, and lookup tables.",
    ],
    tryText: "Create a map of country names to capitals and print one value by key.",
  },
  exercises: {
    title: "Go Exercises",
    intro:
      "Exercises help turn lesson reading into actual skill. After learning a Go topic, solve short coding tasks that make you declare variables, build conditions, write loops, and return values from functions.",
    syntax: `1. Read a concept
2. Type the example
3. Solve a small exercise
4. Check the output`,
    example: `package main

import "fmt"

func main() {
  nums := []int{2, 4, 6, 8}
  sum := 0

  for _, num := range nums {
    sum += num
  }

  fmt.Println("Sum:", sum)
}`,
    explanation: [
      "Good exercises are small enough to finish in one sitting.",
      "Repeat the same topic with slightly different inputs until the pattern feels natural.",
      "Always run the program and compare the result with your expectation.",
    ],
    tryText: "Change the slice values and confirm the printed sum updates correctly.",
  },
  compiler: {
    title: "Go Compiler",
    intro:
      "The Go compiler turns your source code into a runnable executable. The Go toolchain makes compiling and testing fast and straightforward.",
    syntax: `go run main.go
go build main.go
go test ./...`,
    example: `package main

import "fmt"

func main() {
  fmt.Println("Compile me with go run or go build")
}`,
    explanation: [
      "`go run` is ideal while learning because it compiles and runs in one command.",
      "`go build` creates an executable file.",
      "`go test` runs package tests and is part of normal Go development.",
    ],
    tryText: "Save the example as `main.go` and run it with `go run main.go`.",
  },
  syllabus: {
    title: "Go Syllabus",
    intro:
      "A practical Go syllabus starts with syntax and variables, then moves through collections, conditions, loops, functions, and real-world data structures like structs and maps.",
    syntax: `1. Basics
2. Control flow
3. Functions
4. Collections
5. Structs and maps`,
    example: `package main

import "fmt"

func main() {
  fmt.Println("Week 1: Basics")
  fmt.Println("Week 2: Conditions and loops")
  fmt.Println("Week 3: Functions and data structures")
}`,
    explanation: [
      "Start with syntax, variables, constants, and output.",
      "Then practice conditions, switch, and loops with small tasks.",
      "Finish by building mini projects with functions, structs, and maps.",
    ],
    tryText: "Print your own 3-step Go study syllabus as three lines of output.",
  },
  "study-plan": {
    title: "Go Study Plan",
    intro:
      "A study plan helps turn separate lessons into steady progress. The key is to mix concepts, code practice, and small projects each week.",
    syntax: `Week 1: Read + code basics
Week 2: Practice control flow
Week 3: Build mini projects`,
    example: `package main

import "fmt"

func main() {
  tasks := []string{
    "Read one lesson",
    "Type every example",
    "Solve one small exercise",
  }

  for _, task := range tasks {
    fmt.Println(task)
  }
}`,
    explanation: [
      "Keep daily sessions short but consistent.",
      "Type examples yourself instead of only reading them.",
      "Use mini projects like a calculator, CLI task list, or score tracker to connect topics.",
    ],
    tryText: "Change the `tasks` slice so it matches your own weekly Go plan.",
  },
  certificate: {
    title: "Go Certificate",
    intro:
      "A certificate is most valuable when it reflects real understanding. To be ready, you should be comfortable writing small Go programs without copying every line.",
    syntax: `package main

import "fmt"

func main() {
  fmt.Println("Ready for Go practice")
}`,
    example: `package main

import "fmt"

func main() {
  completed := []string{
    "Variables",
    "Conditions",
    "Loops",
    "Functions",
    "Structs",
    "Maps",
  }

  fmt.Println("Completed topics:", completed)
}`,
    explanation: [
      "Review core topics before taking any test or completing a learning path.",
      "Practice writing code from memory for basic problems.",
      "Build one small project to prove you can combine multiple concepts.",
    ],
    tryText: "Replace the `completed` slice with the topics you have already finished.",
  },
};
const targets = ["tutorials/go", "public/tutorials/go"];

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
  return `<!-- Generated by scripts/rewrite-go-tutorials.mjs -->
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
  <div class="code-box"><pre>${escapeHtml(lesson.example)}</pre></div>
</div>

${renderNav(key)}
`;
}

async function main() {
  for (const key of order) {
    const lesson = lessons[key];

    if (!lesson) {
      throw new Error(`Missing lesson content for key: ${key}`);
    }

    const html = renderLesson(key, lesson);

    for (const target of targets) {
      const fullPath = path.join(process.cwd(), target, `${key}.html`);
      await fs.writeFile(fullPath, html, "utf8");
    }
  }

  console.log(`Rewrote ${order.length} Go tutorial pages in ${targets.join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
