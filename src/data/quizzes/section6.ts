import { Question } from "../../components/ui/Quiz";

export const section6Quiz: Question[] = [
  {
    question: "What is TypeScript?",
    answers: [
      {
        answer: "A superset of JavaScript that adds static typing",
        explanation:
          "TypeScript extends JavaScript with additional features such as static typing.",
      },
      {
        answer: "A database management system",
        explanation: "TypeScript is not a database technology.",
      },
      {
        answer: "A CSS framework",
        explanation: "CSS frameworks are used for styling web pages.",
      },
      {
        answer: "A replacement for HTML",
        explanation: "TypeScript works alongside HTML, not as a replacement.",
      },
    ],
    correctAnswer: 0,
    hint: "It builds on top of JavaScript.",
    overallExplanation:
      "TypeScript is a statically typed superset of JavaScript developed by Microsoft.",
  },
  {
    question: "What is one major advantage of TypeScript over JavaScript?",
    answers: [
      {
        answer: "It removes the need for browsers",
        explanation: "Browsers are still required for web applications.",
      },
      {
        answer: "It adds static typing and compile-time error checking",
        explanation: "TypeScript helps catch errors before execution.",
      },
      {
        answer: "It permanently replaces JavaScript",
        explanation: "TypeScript compiles into JavaScript.",
      },
      {
        answer: "It automatically creates databases",
        explanation: "Databases are unrelated to TypeScript.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about safer large-scale development.",
    overallExplanation: "Static typing improves reliability and maintainability in applications.",
  },
  {
    question: "What does static typing mean?",
    answers: [
      {
        answer: "Variables can change types anytime",
        explanation: "That describes dynamic typing.",
      },
      {
        answer: "JavaScript automatically fixes errors",
        explanation: "Type checking does not automatically fix code.",
      },
      {
        answer: "Types are checked before the program runs",
        explanation: "Static typing detects errors during development.",
      },
      {
        answer: "Programs never produce runtime errors",
        explanation: "Runtime errors can still occur.",
      },
    ],
    correctAnswer: 2,
    hint: "Errors are detected earlier in development.",
    overallExplanation: "Static typing allows compilers to validate data types before execution.",
  },
  {
    question: "Why must TypeScript be compiled?",
    answers: [
      {
        answer: "TypeScript replaces HTML during compilation",
        explanation: "TypeScript compiles into JavaScript only.",
      },
      {
        answer: "TypeScript only works on databases",
        explanation: "TypeScript is unrelated to databases.",
      },
      {
        answer: "Compilation improves CSS performance",
        explanation: "CSS performance is unrelated.",
      },
      {
        answer: "Browsers cannot directly execute TypeScript",
        explanation: "Browsers only understand JavaScript.",
      },
    ],
    correctAnswer: 3,
    hint: "Browsers require a different language format.",
    overallExplanation: "TypeScript must compile into JavaScript before execution.",
  },
  {
    question: "Which command compiles a TypeScript file named app.ts?",
    answers: [
      {
        answer: "tsc app.ts",
        explanation: "tsc is the TypeScript compiler.",
      },
      {
        answer: "compile app.ts",
        explanation: "This is not a valid TypeScript command.",
      },
      {
        answer: "node app.ts",
        explanation: "node executes JavaScript, not raw TypeScript.",
      },
      {
        answer: "npm compile app.ts",
        explanation: "npm does not directly compile TypeScript this way.",
      },
    ],
    correctAnswer: 0,
    hint: "The TypeScript compiler uses a short command.",
    overallExplanation: "The tsc command converts TypeScript into JavaScript.",
  },
  {
    question: "Which type annotation correctly defines a number variable?",
    answers: [
      {
        answer: "let age: string = 25;",
        explanation: "A string type cannot store numbers.",
      },
      {
        answer: "let age: number = 25;",
        explanation: "number is the correct type annotation.",
      },
      {
        answer: "let age = '25';",
        explanation: "This creates a string value.",
      },
      {
        answer: "let age: boolean = 25;",
        explanation: "boolean only stores true or false.",
      },
    ],
    correctAnswer: 1,
    hint: "Use the proper numeric type keyword.",
    overallExplanation: "Type annotations specify the expected data type.",
  },
  {
    question: "What is the purpose of interfaces in TypeScript?",
    answers: [
      {
        answer: "To style webpages",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To create databases",
        explanation: "Interfaces are unrelated to databases.",
      },
      {
        answer: "To define object structures",
        explanation: "Interfaces describe expected object properties and types.",
      },
      {
        answer: "To replace JavaScript functions",
        explanation: "Functions still exist normally.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about object consistency.",
    overallExplanation: "Interfaces improve structure, readability, and maintainability.",
  },
  {
    question: "What is the danger of using the any type?",
    answers: [
      {
        answer: "It makes applications run slower",
        explanation: "Performance is not the main issue.",
      },
      {
        answer: "It deletes variables automatically",
        explanation: "any does not remove variables.",
      },
      {
        answer: "It prevents JavaScript compilation",
        explanation: "any does not stop compilation.",
      },
      {
        answer: "It removes TypeScript type safety",
        explanation: "any disables compile-time type checking.",
      },
    ],
    correctAnswer: 3,
    hint: "This type disables strict checks.",
    overallExplanation: "Overusing any defeats the purpose of TypeScript.",
  },
  {
    question: "Which type is safer than any?",
    answers: [
      {
        answer: "unknown",
        explanation: "unknown requires validation before usage.",
      },
      {
        answer: "void",
        explanation: "void represents no return value.",
      },
      {
        answer: "null",
        explanation: "null represents an empty value.",
      },
      {
        answer: "never",
        explanation: "never represents impossible values.",
      },
    ],
    correctAnswer: 0,
    hint: "This type forces developers to perform checks first.",
    overallExplanation: "unknown provides safer handling for uncertain data.",
  },
  {
    question: "What is type inference in TypeScript?",
    answers: [
      {
        answer: "Automatically converting HTML into TypeScript",
        explanation: "HTML conversion is unrelated.",
      },
      {
        answer: "Automatically detecting variable types",
        explanation: "TypeScript can infer types without explicit annotations.",
      },
      {
        answer: "Removing compile-time checks",
        explanation: "Type inference still supports type safety.",
      },
      {
        answer: "Executing TypeScript without compilation",
        explanation: "Compilation is still required.",
      },
    ],
    correctAnswer: 1,
    hint: "TypeScript often determines types automatically.",
    overallExplanation: "Type inference reduces repetitive code while preserving safety.",
  },
  {
    question: "What is a union type?",
    answers: [
      {
        answer: "A special CSS data type",
        explanation: "Union types are unrelated to CSS.",
      },
      {
        answer: "A type used only for arrays",
        explanation: "Union types are more flexible.",
      },
      {
        answer: "A type that allows multiple possible data types",
        explanation: "Union types combine multiple allowed types.",
      },
      {
        answer: "A replacement for interfaces",
        explanation: "Interfaces and union types serve different purposes.",
      },
    ],
    correctAnswer: 2,
    hint: "This type uses the | symbol.",
    overallExplanation: "Union types provide flexibility while maintaining type safety.",
  },
  {
    question: "Which example correctly declares a union type?",
    answers: [
      {
        answer: "let id = any;",
        explanation: "This does not declare a union type.",
      },
      {
        answer: "let id: string & number;",
        explanation: "& represents intersection types.",
      },
      {
        answer: "let id: boolean[];",
        explanation: "This declares a boolean array.",
      },
      {
        answer: "let id: string | number;",
        explanation: "This variable can store either a string or number.",
      },
    ],
    correctAnswer: 3,
    hint: "Union types allow more than one valid type.",
    overallExplanation: "The | operator creates union types in TypeScript.",
  },
  {
    question: "What is the purpose of generics in TypeScript?",
    answers: [
      {
        answer: "To create reusable and type-safe code",
        explanation: "Generics allow flexible yet strongly typed functions and structures.",
      },
      {
        answer: "To replace all interfaces",
        explanation: "Interfaces and generics complement each other.",
      },
      {
        answer: "To permanently remove type checking",
        explanation: "Generics maintain type safety.",
      },
      {
        answer: "To style React components",
        explanation: "Styling is unrelated to generics.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about reusable functions with preserved types.",
    overallExplanation: "Generics improve flexibility while maintaining strong typing.",
  },
  {
    question: "Which access modifier restricts access to only inside the class?",
    answers: [
      {
        answer: "public",
        explanation: "public allows access everywhere.",
      },
      {
        answer: "private",
        explanation: "private restricts access to the class itself.",
      },
      {
        answer: "protected",
        explanation: "protected also allows subclass access.",
      },
      {
        answer: "global",
        explanation: "global is not a TypeScript access modifier.",
      },
    ],
    correctAnswer: 1,
    hint: "This modifier provides the highest restriction level.",
    overallExplanation: "private improves encapsulation and protects internal data.",
  },
  {
    question: "What is the role of tsconfig.json?",
    answers: [
      {
        answer: "To define CSS variables",
        explanation: "CSS configuration is unrelated.",
      },
      {
        answer: "To store database passwords",
        explanation: "Sensitive credentials should use environment variables.",
      },
      {
        answer: "To configure TypeScript compiler options",
        explanation: "tsconfig.json controls compilation behavior.",
      },
      {
        answer: "To run Node.js servers",
        explanation: "Node.js execution is separate.",
      },
    ],
    correctAnswer: 2,
    hint: "This file controls TypeScript project settings.",
    overallExplanation: "tsconfig.json centralizes TypeScript configuration.",
  },
  {
    question: "What does strict mode in TypeScript do?",
    answers: [
      {
        answer: "Disables all type checking",
        explanation: "strict mode increases type checking.",
      },
      {
        answer: "Improves browser rendering speed",
        explanation: "strict mode affects compilation, not rendering.",
      },
      {
        answer: "Converts TypeScript into Python",
        explanation: "TypeScript only compiles into JavaScript.",
      },
      {
        answer: "Enables stronger compiler checks",
        explanation: "strict mode improves reliability and catches more errors.",
      },
    ],
    correctAnswer: 3,
    hint: "This feature improves code safety.",
    overallExplanation: "Strict mode helps developers write safer production code.",
  },
  {
    question: "Why is TypeScript commonly used with React?",
    answers: [
      {
        answer: "It provides safer props and better tooling",
        explanation: "TypeScript improves React maintainability and reliability.",
      },
      {
        answer: "It automatically creates UI designs",
        explanation: "UI design still requires developer implementation.",
      },
      {
        answer: "It replaces JSX completely",
        explanation: "JSX is still widely used with TypeScript.",
      },
      {
        answer: "It removes the need for components",
        explanation: "React still relies on components.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about developer experience and component safety.",
    overallExplanation:
      "TypeScript enhances React development through better type safety and tooling.",
  },
  {
    question: "What is one major benefit of TypeScript in large applications?",
    answers: [
      {
        answer: "It removes the need for testing",
        explanation: "Testing is still essential.",
      },
      {
        answer: "It improves maintainability and scalability",
        explanation: "Strong typing helps teams manage complex systems.",
      },
      {
        answer: "It automatically deploys applications",
        explanation: "Deployment is separate from TypeScript.",
      },
      {
        answer: "It prevents all runtime errors",
        explanation: "Some runtime issues can still occur.",
      },
    ],
    correctAnswer: 1,
    hint: "Large teams benefit significantly from this feature.",
    overallExplanation: "TypeScript helps manage large and evolving codebases effectively.",
  },
  {
    question: "Which statement about TypeScript is TRUE?",
    answers: [
      {
        answer: "TypeScript completely replaces JavaScript engines",
        explanation: "JavaScript engines still execute compiled JavaScript.",
      },
      {
        answer: "Browsers directly execute TypeScript without compilation",
        explanation: "Browsers only execute JavaScript.",
      },
      {
        answer: "Every valid JavaScript file is also valid TypeScript",
        explanation: "TypeScript is a superset of JavaScript.",
      },
      {
        answer: "TypeScript does not support object-oriented programming",
        explanation: "TypeScript fully supports OOP concepts.",
      },
    ],
    correctAnswer: 2,
    hint: "TypeScript extends JavaScript rather than replacing it.",
    overallExplanation: "TypeScript builds upon JavaScript while remaining compatible with it.",
  },
  {
    question: "Which statement best describes TypeScript?",
    answers: [
      {
        answer: "A tool for creating only backend applications",
        explanation: "TypeScript is used in both frontend and backend development.",
      },
      {
        answer: "A replacement for Node.js",
        explanation: "TypeScript commonly works together with Node.js.",
      },
      {
        answer: "A database query language",
        explanation: "SQL is a database query language.",
      },
      {
        answer: "A strongly typed language that improves JavaScript development",
        explanation: "TypeScript enhances JavaScript with static typing and tooling.",
      },
    ],
    correctAnswer: 3,
    hint: "It focuses on type safety and scalability.",
    overallExplanation:
      "TypeScript improves maintainability, reliability, and developer productivity.",
  },
];
