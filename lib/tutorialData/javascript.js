export const javascriptTutorialData = {
  name: "JavaScript",
  icon: "fab fa-js",
  color: "javascript",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "Node.js is the runtime environment that allows you to run JavaScript outside of a web browser. npm (Node Package Manager) comes bundled with Node.js and is used to manage packages.",
      why: "Node.js is essential for running JavaScript on the server-side or for development tools. npm allows you to easily manage dependencies and packages.",
      how: "Download and install Node.js from the official website (nodejs.org). This will automatically include npm. Verify installation by running <code>node --version</code> and <code>npm --version</code> in your terminal.",
      example: `# Check if Node.js is installed
node --version

# Check if npm is installed
npm --version

# Initialize a new project
mkdir my-javascript-project
cd my-javascript-project
npm init -y

# Create your first JavaScript file
echo "console.log('Hello, World!');" > index.js

# Run your JavaScript file
node index.js`
    },
    {
      id: "variables",
      title: "Variables and Data Types",
      what: "Variables are containers for storing data values. In JavaScript, you can declare variables using <code>let</code>, <code>const</code>, or <code>var</code>. JavaScript has dynamic typing, meaning variables can hold any data type.",
      why: "Variables allow you to store and manipulate data throughout your program. They make your code more readable and maintainable by giving meaningful names to values.",
      how: "Use <code>let</code> for variables that will change, <code>const</code> for constants that won't change, and avoid <code>var</code> in modern JavaScript. JavaScript has several data types including strings, numbers, booleans, objects, and more.",
      example: `// Declaring variables
let name = "Alice";
const age = 30;
var isStudent = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);

// Different data types
let message = "Hello World"; // string
let count = 42; // number
let isActive = false; // boolean
let user = { name: "Bob", age: 25 }; // object
let colors = ["red", "green", "blue"]; // array`
    },
    {
      id: "operators",
      title: "Operators and Expressions",
      what: "Operators are symbols that perform operations on operands (values and variables). JavaScript has arithmetic, assignment, comparison, logical, and other operators.",
      why: "Operators allow you to perform calculations, comparisons, and logical operations in your code, making it possible to create dynamic and responsive applications.",
      how: "Use arithmetic operators (+, -, *, /, %) for calculations, comparison operators (==, ===, !=, !==, <, >) for comparisons, and logical operators (&&, ||, !) for boolean logic.",
      example: `// Arithmetic operators
let x = 10;
let y = 3;
console.log(x + y); // 13
console.log(x - y); // 7
console.log(x * y); // 30
console.log(x / y); // 3.333...
console.log(x % y); // 1

// Comparison operators
console.log(x > y); // true
console.log(x === y); // false
console.log(x !== y); // true

// Logical operators
let isAdult = true;
let hasLicense = false;
console.log(isAdult && hasLicense); // false
console.log(isAdult || hasLicense); // true
console.log(!isAdult); // false`
    },
    {
      id: "control-flow",
      title: "Control Flow (if/else, loops)",
      what: "Control flow statements allow you to control the order in which statements are executed in your code. This includes conditional statements (if/else) and loops (for, while).",
      why: "Control flow is essential for creating programs that can make decisions and repeat actions, making your code dynamic and responsive to different conditions.",
      how: "Use if/else statements to execute code conditionally, and loops (for, while, do/while) to repeat code blocks. You can also use switch statements for multiple conditions.",
      example: `// If/else statements
let age = 18;
if (age >= 18) {
  console.log("You are an adult");
} else {
  console.log("You are a minor");
}

// For loop
for (let i = 0; i < 5; i++) {
  console.log("Count: " + i);
}

// While loop
let count = 0;
while (count < 3) {
  console.log("While count: " + count);
  count++;
}

// Switch statement
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the week");
    break;
  case "Friday":
    console.log("End of the work week");
    break;
  default:
    console.log("Mid-week day");
}`
    },
    {
      id: "functions-basics",
      title: "Function Basics",
      what: "Functions are reusable blocks of code that perform specific tasks. They help organize code and avoid repetition. Functions can take parameters and return values.",
      why: "Functions promote code reusability, modularity, and maintainability. They allow you to break down complex problems into smaller, manageable pieces.",
      how: "Define functions using the <code>function</code> keyword or arrow function syntax (<code>=></code>). Call them by using their name followed by parentheses. Pass arguments to functions and use return statements to get values back.",
      example: `// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}

// Function with multiple parameters
function add(a, b) {
    return a + b;
}

// Arrow function
const multiply = (a, b) => a * b;

// Function with no parameters
function getCurrentDate() {
    return new Date();
}

console.log(greet("Bob"));
console.log("5 + 3 =", add(5, 3));
console.log("4 * 7 =", multiply(4, 7));
console.log("Current date:", getCurrentDate());`
    },
    {
      id: "arrays",
      title: "Arrays and Array Methods",
      what: "Arrays are ordered collections of values that can hold multiple items. JavaScript provides many built-in methods to manipulate arrays.",
      why: "Arrays are essential for storing and manipulating collections of data. Array methods make it easy to add, remove, find, and transform elements.",
      how: "Create arrays using square brackets []. Use methods like push(), pop(), shift(), unshift(), splice(), slice(), map(), filter(), and reduce() to work with arrays.",
      example: `// Creating arrays
let fruits = ["apple", "banana", "orange"];
let numbers = [1, 2, 3, 4, 5];

// Accessing elements
console.log(fruits[0]); // "apple"
console.log(numbers.length); // 5

// Adding elements
fruits.push("grape"); // Add to end
fruits.unshift("mango"); // Add to beginning

// Removing elements
fruits.pop(); // Remove from end
fruits.shift(); // Remove from beginning

// Array methods
let doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

let evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4]

let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // 15`
    },
    {
      id: "objects",
      title: "Objects and Object Methods",
      what: "Objects are collections of key-value pairs that represent real-world entities. They can contain properties and methods.",
      why: "Objects allow you to structure and organize your data in a meaningful way, making it easier to work with complex data structures.",
      how: "Create objects using curly braces {}. Access properties using dot notation or bracket notation. Add methods to objects and use Object methods like keys(), values(), and entries().",
      example: `// Creating objects
let person = {
  name: "Alice",
  age: 30,
  isStudent: true,
  greet: function() {
    return "Hello, my name is " + this.name;
  }
};

// Accessing properties
console.log(person.name); // "Alice"
console.log(person["age"]); // 30

// Adding properties
person.email = "alice@example.com";

// Calling methods
console.log(person.greet()); // "Hello, my name is Alice"

// Object methods
console.log(Object.keys(person)); // ["name", "age", "isStudent", "greet", "email"]
console.log(Object.values(person)); // ["Alice", 30, true, function, "alice@example.com"]`
    },
    {
      id: "dom-manipulation",
      title: "DOM Manipulation",
      what: "The Document Object Model (DOM) represents the structure of an HTML document. JavaScript can manipulate the DOM to change content, styles, and structure of web pages.",
      why: "DOM manipulation is essential for creating interactive web applications that respond to user actions and update content dynamically.",
      how: "Use methods like getElementById(), querySelector(), createElement(), appendChild(), and properties like innerHTML, textContent, and style to manipulate the DOM.",
      example: `// Selecting elements
let heading = document.getElementById("main-heading");
let button = document.querySelector(".btn");

// Changing content
heading.textContent = "New Heading";
heading.innerHTML = "<em>Italic Heading</em>";

// Changing styles
heading.style.color = "blue";
heading.style.fontSize = "24px";

// Creating and adding elements
let newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph";
document.body.appendChild(newParagraph);

// Event handling
button.addEventListener("click", function() {
  alert("Button clicked!");
});`
    },
    {
      id: "events",
      title: "Event Handling",
      what: "Events are actions that occur in the browser, such as clicks, key presses, or page loads. Event handling allows you to respond to these actions with JavaScript code.",
      why: "Event handling is crucial for creating interactive web applications that respond to user input and browser events.",
      how: "Use addEventListener() to attach event handlers to elements. Common events include click, submit, keydown, and load. Use event objects to access information about the event.",
      example: `// Click event
document.getElementById("myButton").addEventListener("click", function(event) {
  console.log("Button clicked!");
});

// Keydown event
document.addEventListener("keydown", function(event) {
  console.log("Key pressed: " + event.key);
});

// Form submission
document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent default form submission
  console.log("Form submitted!");
});

// Event delegation
document.querySelector(".container").addEventListener("click", function(event) {
  if (event.target.classList.contains("button")) {
    console.log("Button inside container clicked!");
  }
});`
    },
    {
      id: "es6",
      title: "ES6+ Features (Arrow Functions, Destructuring)",
      what: "ES6 (ECMAScript 2015) introduced many new features to JavaScript, including arrow functions, destructuring, template literals, and more. These features make JavaScript more powerful and easier to write.",
      why: "ES6+ features provide more concise syntax and powerful capabilities, making your code more readable and maintainable.",
      how: "Use arrow functions for shorter function syntax, destructuring to extract values from objects and arrays, template literals for string interpolation, and let/const for block-scoped variables.",
      example: `// Arrow functions
const add = (a, b) => a + b;
const square = x => x * x;
const greet = name => {
  const greeting = "Hello";
  return \`\${greeting}, \${name}!\`;
};

// Destructuring
const person = { name: "Alice", age: 30, city: "New York" };
const { name, age } = person;
console.log(name, age); // "Alice", 30

const numbers = [1, 2, 3];
const [first, second] = numbers;
console.log(first, second); // 1, 2

// Template literals
const message = \`Hello, \${name}! You are \${age} years old.\`;
console.log(message);

// Let and const
const PI = 3.14159; // Cannot be reassigned
let counter = 0; // Can be reassigned`
    },
    {
      id: "promises",
      title: "Promises and Async/Await",
      what: "Promises represent the eventual completion or failure of an asynchronous operation. Async/await is a syntax for working with promises that makes asynchronous code look synchronous.",
      why: "Asynchronous operations like API calls, file reading, or timers don't block code execution. Promises and async/await help manage these operations effectively.",
      how: "Create promises using the Promise constructor or use async/await with functions that return promises. Handle success with .then() and errors with .catch().",
      example: `// Creating a promise
const myPromise = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve("Operation completed successfully!");
  } else {
    reject("Operation failed!");
  }
});

// Using .then() and .catch()
myPromise
  .then(result => console.log(result))
  .catch(error => console.log(error));

// Async/await
async function fetchData() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error fetching data:", error);
  }
}

// Multiple promises
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(results => console.log(results)); // [1, 2, 3]`
    },
    {
      id: "modules",
      title: "Modules and Imports",
      what: "Modules allow you to organize your code into separate files and share functionality between them. You can export values from one module and import them into another.",
      why: "Modules help organize large codebases, prevent naming conflicts, and enable code reuse across different parts of an application.",
      how: "Use export to make values available from a module and import to use those values in another module. You can have default exports and named exports.",
      example: `// math.js (exporting)
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

const multiply = (a, b) => a * b;
export default multiply;

// main.js (importing)
import multiply, { add, subtract } from './math.js';

console.log(add(5, 3)); // 8
console.log(subtract(5, 3)); // 2
console.log(multiply(5, 3)); // 15

// Importing everything
import * as math from './math.js';
console.log(math.add(2, 4)); // 6`
    },
    {
      id: "error-handling",
      title: "Error Handling and Debugging",
      what: "Error handling allows you to gracefully handle unexpected situations in your code. Debugging is the process of finding and fixing errors.",
      why: "Proper error handling prevents your application from crashing and provides a better user experience. Debugging skills are essential for identifying and fixing issues.",
      how: "Use try/catch blocks to handle errors, throw custom errors when needed, and use console.log() or debugging tools to trace issues in your code.",
      example: `// Try/catch for error handling
try {
  let result = riskyOperation();
  console.log(result);
} catch (error) {
  console.log("An error occurred:", error.message);
}

// Throwing custom errors
function validateAge(age) {
  if (age < 0) {
    throw new Error("Age cannot be negative");
  }
  return age >= 18 ? "Adult" : "Minor";
}

try {
  console.log(validateAge(-5));
} catch (error) {
  console.log(error.message); // "Age cannot be negative"
}

// Debugging with console.log
function calculateTotal(prices) {
  let total = 0;
  for (let i = 0; i < prices.length; i++) {
    console.log("Adding price:", prices[i]); // Debugging line
    total += prices[i];
  }
  console.log("Total:", total); // Debugging line
  return total;
}`
    },
    {
      id: "closures",
      title: "Closures and Scope",
      what: "A closure is a function that has access to variables from its outer (enclosing) scope, even after the outer function has returned. Scope determines where variables are accessible.",
      why: "Closures enable data encapsulation and are fundamental to many JavaScript patterns. Understanding scope is crucial for writing predictable code.",
      how: "Closures are created automatically when a function is defined inside another function and accesses variables from the outer function. Be mindful of scope chains and variable lifetime.",
      example: `// Closure example
function createCounter() {
  let count = 0; // Private variable
  return function() {
    count++; // Accessing outer scope variable
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Scope example
let globalVar = "I'm global";

function outer() {
  let outerVar = "I'm outer";
  
  function inner() {
    let innerVar = "I'm inner";
    console.log(globalVar); // Accessible
    console.log(outerVar);  // Accessible (closure)
    console.log(innerVar);  // Accessible
  }
  
  inner();
}

outer();`
    },
    {
      id: "prototypes",
      title: "Prototypes and Inheritance",
      what: "Every JavaScript object has a prototype, which is another object that serves as a template for sharing properties and methods. Prototypal inheritance allows objects to inherit features from other objects.",
      why: "Understanding prototypes is essential for working with JavaScript's object model and for creating efficient, reusable code. ES6 classes are built on top of prototypes.",
      how: "Use Object.create() to set up prototype chains, or use ES6 class syntax for a more familiar object-oriented approach. Access prototype properties with __proto__ or Object.getPrototypeOf().",
      example: `// Prototype example
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  return "Hello, my name is " + this.name;
};

const alice = new Person("Alice");
console.log(alice.greet()); // "Hello, my name is Alice"
console.log(alice.__proto__ === Person.prototype); // true

// ES6 class syntax (built on prototypes)
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(\`\${this.name} makes a sound\`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(\`\${this.name} barks\`);
  }
}

const dog = new Dog("Rex");
dog.speak(); // "Rex barks"`
    },
    {
      id: "design-patterns",
      title: "Design Patterns",
      what: "Design patterns are reusable solutions to common programming problems. JavaScript supports several patterns like module, factory, observer, and singleton patterns.",
      why: "Design patterns provide proven solutions to recurring problems, making code more maintainable, readable, and efficient.",
      how: "Apply appropriate patterns based on your problem domain. Common JavaScript patterns include the module pattern, revealing module pattern, factory pattern, and observer pattern.",
      example: `// Module pattern
const Calculator = (function() {
  const add = (a, b) => a + b;
  const subtract = (a, b) => a - b;
  
  return {
    add,
    subtract
  };
})();

console.log(Calculator.add(5, 3)); // 8

// Factory pattern
function createPerson(name, age) {
  return {
    name,
    age,
    greet() {
      return \`Hi, I'm \${this.name}\`;
    }
  };
}

const person1 = createPerson("Alice", 30);
const person2 = createPerson("Bob", 25);

// Observer pattern
class Subject {
  constructor() {
    this.observers = [];
  }
  
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

class Observer {
  update(data) {
    console.log("Received data:", data);
  }
}

const subject = new Subject();
const observer = new Observer();
subject.subscribe(observer);
subject.notify("Hello World!");`
    },
    {
      id: "performance",
      title: "Performance Optimization",
      what: "Performance optimization involves techniques to make your JavaScript code run faster and use fewer resources. This includes optimizing algorithms, reducing DOM manipulation, and efficient memory usage.",
      why: "Well-optimized code provides a better user experience with faster load times and smoother interactions, especially on lower-end devices.",
      how: "Minimize DOM manipulation, use efficient algorithms and data structures, avoid memory leaks, debounce/throttle event handlers, and lazy load resources when possible.",
      example: `// Efficient DOM manipulation
// Bad: Multiple DOM queries
// for (let i = 0; i < 100; i++) {
//   document.getElementById("list").innerHTML += "<li>Item " + i + "</li>";
// }

// Good: Batch DOM updates
let html = "";
for (let i = 0; i < 100; i++) {
  html += "<li>Item " + i + "</li>";
}
document.getElementById("list").innerHTML = html;

// Debouncing
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Throttling
function throttle(func, delay) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func.apply(this, args);
    }
  };
}

// Efficient array operations
const numbers = [1, 2, 3, 4, 5];
// Bad: Creating new arrays in loop
// const doubled = [];
// for (let i = 0; i < numbers.length; i++) {
//   doubled.push(numbers[i] * 2);
// }

// Good: Using map
const doubled = numbers.map(num => num * 2)`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start your JavaScript journey with the fundamentals",
      topics: [
        { id: "variables", title: "Variables and Data Types" },
        { id: "operators", title: "Operators and Expressions" },
        { id: "control-flow", title: "Control Flow (if/else, loops)" },
        { id: "functions-basics", title: "Function Basics" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Build on your foundation with core JavaScript concepts",
      topics: [
        { id: "arrays", title: "Arrays and Array Methods" },
        { id: "objects", title: "Objects and Object Methods" },
        { id: "dom-manipulation", title: "DOM Manipulation" },
        { id: "events", title: "Event Handling" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master modern JavaScript features and patterns",
      topics: [
        { id: "es6", title: "ES6+ Features (Arrow Functions, Destructuring)" },
        { id: "promises", title: "Promises and Async/Await" },
        { id: "modules", title: "Modules and Imports" },
        { id: "error-handling", title: "Error Handling and Debugging" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and best practices",
      topics: [
        { id: "closures", title: "Closures and Scope" },
        { id: "prototypes", title: "Prototypes and Inheritance" },
        { id: "design-patterns", title: "Design Patterns" },
        { id: "performance", title: "Performance Optimization" }
      ]
    }
  ]
};