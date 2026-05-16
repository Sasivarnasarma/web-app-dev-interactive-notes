import { Question } from "../../components/ui/Quiz";

export const section4Quiz: Question[] = [
  {
    question: "What is the primary role of JavaScript in web development?",
    answers: [
      {
        answer: "To add interactivity and dynamic behavior",
        explanation: "JavaScript enables interactive and dynamic functionality in webpages.",
      },
      {
        answer: "To style webpage appearance",
        explanation: "CSS handles webpage styling.",
      },
      {
        answer: "To structure webpage content",
        explanation: "HTML is responsible for structuring webpage content.",
      },
      {
        answer: "To permanently store database records",
        explanation: "Databases store records, not JavaScript.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about features like button clicks and form validation.",
    overallExplanation:
      "JavaScript is responsible for interactivity and logic in modern web applications.",
  },
  {
    question:
      "Which keyword is recommended by default for declaring variables in modern JavaScript?",
    answers: [
      {
        answer: "var",
        explanation: "var has function scope and can cause unexpected behavior.",
      },
      {
        answer: "const",
        explanation: "const is preferred by default because it prevents accidental reassignment.",
      },
      {
        answer: "global",
        explanation: "global is not a JavaScript keyword for variable declaration.",
      },
      {
        answer: "static",
        explanation: "static is unrelated to variable declaration in this context.",
      },
    ],
    correctAnswer: 1,
    hint: "This keyword prevents reassignment.",
    overallExplanation: "Using const by default improves code safety and predictability.",
  },
  {
    question: "What is the main difference between let and var?",
    answers: [
      {
        answer: "let cannot store numbers",
        explanation: "let can store any data type.",
      },
      {
        answer: "var is block scoped while let is global",
        explanation: "The scope behavior is reversed.",
      },
      {
        answer: "let is block scoped while var is function scoped",
        explanation:
          "let only exists inside its block, while var exists within the entire function.",
      },
      {
        answer: "var is faster than let",
        explanation: "Performance differences are not the main distinction.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about where variables are accessible.",
    overallExplanation:
      "Scope differences are one of the most important distinctions between let and var.",
  },
  {
    question: "What happens when accessing a let variable before declaration?",
    answers: [
      {
        answer: "It returns null",
        explanation: "let variables are not initialized to null.",
      },
      {
        answer: "It returns undefined",
        explanation: "This behavior is typical with var due to hoisting.",
      },
      {
        answer: "It automatically creates the variable",
        explanation: "JavaScript does not auto-create let variables.",
      },
      {
        answer: "It throws a ReferenceError",
        explanation:
          "Accessing let before declaration causes a ReferenceError due to the Temporal Dead Zone.",
      },
    ],
    correctAnswer: 3,
    hint: "This behavior relates to the Temporal Dead Zone.",
    overallExplanation: "let and const cannot be safely accessed before declaration.",
  },
  {
    question: "Which operator checks both value and type equality?",
    answers: [
      {
        answer: "===",
        explanation: "=== checks both value and data type.",
      },
      {
        answer: "==",
        explanation: "== performs type coercion.",
      },
      {
        answer: "=",
        explanation: "= is the assignment operator.",
      },
      {
        answer: "!=",
        explanation: "!= checks inequality with type coercion.",
      },
    ],
    correctAnswer: 0,
    hint: "This operator is called strict equality.",
    overallExplanation: "Strict equality avoids many type coercion bugs in JavaScript.",
  },
  {
    question: "Which data type is considered primitive in JavaScript?",
    answers: [
      {
        answer: "Object",
        explanation: "Objects are reference types.",
      },
      {
        answer: "String",
        explanation: "String is a primitive data type.",
      },
      {
        answer: "Array",
        explanation: "Arrays are specialized objects.",
      },
      {
        answer: "Function",
        explanation: "Functions are objects in JavaScript.",
      },
    ],
    correctAnswer: 1,
    hint: "Primitive types store simple values directly.",
    overallExplanation:
      "Primitive types include strings, numbers, booleans, null, undefined, symbols, and BigInt.",
  },
  {
    question: "What is hoisting in JavaScript?",
    answers: [
      {
        answer: "The process of converting JavaScript to HTML",
        explanation: "Hoisting is unrelated to HTML conversion.",
      },
      {
        answer: "Automatically styling DOM elements",
        explanation: "CSS handles styling.",
      },
      {
        answer: "Moving declarations to the top during execution",
        explanation: "JavaScript hoists declarations before execution.",
      },
      {
        answer: "Deleting unused variables",
        explanation: "Hoisting does not remove variables.",
      },
    ],
    correctAnswer: 2,
    hint: "This affects how variables behave before declaration.",
    overallExplanation: "Hoisting changes how declarations are processed internally.",
  },
  {
    question: "Which DOM method returns a single element by ID?",
    answers: [
      {
        answer: "querySelectorAll()",
        explanation: "querySelectorAll returns multiple matching elements.",
      },
      {
        answer: "getElementsByClassName()",
        explanation: "This method selects elements by class.",
      },
      {
        answer: "getNodeById()",
        explanation: "This method does not exist.",
      },
      {
        answer: "getElementById()",
        explanation: "getElementById selects one element using its ID.",
      },
    ],
    correctAnswer: 3,
    hint: "The method name directly describes its behavior.",
    overallExplanation: "getElementById is one of the most common DOM selection methods.",
  },
  {
    question: "What does querySelector() return?",
    answers: [
      {
        answer: "The first matching element",
        explanation: "querySelector returns only the first matching element.",
      },
      {
        answer: "All matching elements",
        explanation: "querySelectorAll returns all matches.",
      },
      {
        answer: "An array of elements",
        explanation: "It returns a single element.",
      },
      {
        answer: "A CSS stylesheet",
        explanation: "querySelector works with DOM elements.",
      },
    ],
    correctAnswer: 0,
    hint: "This method stops after finding the first match.",
    overallExplanation: "querySelector uses CSS selectors to locate the first matching element.",
  },
  {
    question: "What is the purpose of addEventListener()?",
    answers: [
      {
        answer: "To style HTML elements",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To attach event handlers to elements",
        explanation: "addEventListener listens for user interactions.",
      },
      {
        answer: "To connect databases",
        explanation: "Event listeners are unrelated to databases.",
      },
      {
        answer: "To create CSS animations",
        explanation: "CSS animations use CSS properties.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about clicks and keyboard interactions.",
    overallExplanation: "Event listeners allow JavaScript to respond to user actions.",
  },
  {
    question: "Which event is triggered when a user clicks a button?",
    answers: [
      {
        answer: "submit",
        explanation: "submit occurs when forms are submitted.",
      },
      {
        answer: "hover",
        explanation: "hover is mainly a CSS concept.",
      },
      {
        answer: "click",
        explanation: "click events occur when users click elements.",
      },
      {
        answer: "keydown",
        explanation: "keydown occurs during keyboard input.",
      },
    ],
    correctAnswer: 2,
    hint: "This is one of the most common browser events.",
    overallExplanation: "The click event is essential for interactive interfaces.",
  },
  {
    question: "What is event bubbling?",
    answers: [
      {
        answer: "Events are deleted after execution",
        explanation: "Events are not deleted this way.",
      },
      {
        answer: "Events move from parent to child elements",
        explanation: "That describes capturing.",
      },
      {
        answer: "Events permanently stop at the clicked element",
        explanation: "Bubbling continues upward unless stopped.",
      },
      {
        answer: "Events move from child to parent elements",
        explanation: "Bubbling starts at the target element and moves upward.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about how events travel through nested elements.",
    overallExplanation: "Event bubbling propagates events upward through the DOM tree.",
  },
  {
    question: "What does stopPropagation() do?",
    answers: [
      {
        answer: "Prevents the event from moving further through the DOM",
        explanation: "stopPropagation prevents further bubbling or capturing.",
      },
      {
        answer: "Stops JavaScript execution completely",
        explanation: "It only affects event propagation.",
      },
      {
        answer: "Deletes the clicked element",
        explanation: "It does not remove elements.",
      },
      {
        answer: "Refreshes the webpage",
        explanation: "It does not reload pages.",
      },
    ],
    correctAnswer: 0,
    hint: "This method affects event flow.",
    overallExplanation: "stopPropagation is used to control event propagation behavior.",
  },
  {
    question: "Which loop is best suited for iterating through arrays?",
    answers: [
      {
        answer: "switch",
        explanation: "switch handles conditions, not iteration.",
      },
      {
        answer: "for...of",
        explanation: "for...of is designed for iterable collections like arrays.",
      },
      {
        answer: "if",
        explanation: "if statements are conditional structures.",
      },
      {
        answer: "try...catch",
        explanation: "try...catch handles errors.",
      },
    ],
    correctAnswer: 1,
    hint: "This loop works naturally with iterable objects.",
    overallExplanation: "for...of simplifies iterating through arrays and collections.",
  },
  {
    question: "What is the purpose of preventDefault()?",
    answers: [
      {
        answer: "To permanently disable JavaScript",
        explanation: "preventDefault only affects default browser actions.",
      },
      {
        answer: "To remove event listeners",
        explanation: "removeEventListener handles listener removal.",
      },
      {
        answer: "To stop default browser behavior",
        explanation: "preventDefault prevents actions like form submission or link navigation.",
      },
      {
        answer: "To restart the DOM",
        explanation: "preventDefault does not restart anything.",
      },
    ],
    correctAnswer: 2,
    hint: "This is commonly used with forms.",
    overallExplanation: "preventDefault allows developers to customize browser behavior.",
  },
  {
    question: "Which method creates a new HTML element dynamically?",
    answers: [
      {
        answer: "createNode()",
        explanation: "This method does not exist.",
      },
      {
        answer: "appendChild()",
        explanation: "appendChild adds an existing element to the DOM.",
      },
      {
        answer: "querySelector()",
        explanation: "querySelector only selects existing elements.",
      },
      {
        answer: "createElement()",
        explanation: "createElement dynamically creates DOM elements.",
      },
    ],
    correctAnswer: 3,
    hint: "This method is used before appending elements to the DOM.",
    overallExplanation: "createElement allows JavaScript to build dynamic webpage content.",
  },
  {
    question: "Which keyword defines an arrow function?",
    answers: [
      {
        answer: "=>",
        explanation: "Arrow functions use the => syntax.",
      },
      {
        answer: "::",
        explanation: ":: is not used for JavaScript functions.",
      },
      {
        answer: "->",
        explanation: "JavaScript uses => instead.",
      },
      {
        answer: "**",
        explanation: "** is the exponentiation operator.",
      },
    ],
    correctAnswer: 0,
    hint: "This syntax was introduced in ES6.",
    overallExplanation: "Arrow functions provide shorter and cleaner function syntax.",
  },
  {
    question: "What does querySelectorAll() return?",
    answers: [
      {
        answer: "A single DOM element",
        explanation: "querySelector returns one element.",
      },
      {
        answer: "A NodeList of matching elements",
        explanation: "querySelectorAll returns all matching elements.",
      },
      {
        answer: "An HTML string",
        explanation: "It returns DOM nodes, not strings.",
      },
      {
        answer: "A CSS object",
        explanation: "querySelectorAll interacts with the DOM.",
      },
    ],
    correctAnswer: 1,
    hint: "This method can select multiple elements at once.",
    overallExplanation: "querySelectorAll is useful for applying logic to groups of elements.",
  },
  {
    question: "Why is using === generally recommended over ==?",
    answers: [
      {
        answer: "Because === is shorter",
        explanation: "=== is actually longer.",
      },
      {
        answer: "Because == is deprecated",
        explanation: "== still exists but is less safe.",
      },
      {
        answer: "Because === avoids type coercion issues",
        explanation: "Strict equality prevents unexpected comparisons.",
      },
      {
        answer: "Because === only works with numbers",
        explanation: "=== works with all data types.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about safer comparisons.",
    overallExplanation: "Strict equality reduces bugs caused by automatic type conversion.",
  },
  {
    question: "Which statement about JavaScript scope is TRUE?",
    answers: [
      {
        answer: "Variables declared with let are globally accessible everywhere",
        explanation: "let is block scoped.",
      },
      {
        answer: "JavaScript has no concept of scope",
        explanation: "Scope is a fundamental JavaScript concept.",
      },
      {
        answer: "const variables automatically become HTML elements",
        explanation: "const simply creates constant bindings.",
      },
      {
        answer: "Variables declared inside a function are only accessible within that function",
        explanation: "Function scope limits accessibility to the function body.",
      },
    ],
    correctAnswer: 3,
    hint: "Scope controls where variables can be used.",
    overallExplanation: "Understanding scope is essential for writing predictable JavaScript code.",
  },
];
