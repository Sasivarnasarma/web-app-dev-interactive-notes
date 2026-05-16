import { Question } from "../../components/ui/Quiz";

export const section7Quiz: Question[] = [
  {
    question: "What is server-side development?",
    answers: [
      {
        answer: "Code that runs on a server to process requests and manage data",
        explanation: "Server-side development handles backend logic and data processing.",
      },
      {
        answer: "Code that only runs in the browser",
        explanation: "Browser-side code is client-side development.",
      },
      {
        answer: "A method for styling webpages",
        explanation: "Styling is handled using CSS.",
      },
      {
        answer: "A browser plugin system",
        explanation: "Server-side development is unrelated to plugins.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about databases and backend logic.",
    overallExplanation:
      "Server-side development processes requests, business logic, and data handling.",
  },
  {
    question: "What is Node.js?",
    answers: [
      {
        answer: "A frontend CSS framework",
        explanation: "Node.js is not used for styling.",
      },
      {
        answer: "A JavaScript runtime environment",
        explanation: "Node.js allows JavaScript to run outside the browser.",
      },
      {
        answer: "A relational database",
        explanation: "Databases manage data storage.",
      },
      {
        answer: "An operating system",
        explanation: "Node.js runs on operating systems but is not one itself.",
      },
    ],
    correctAnswer: 1,
    hint: "It allows JavaScript to run on servers.",
    overallExplanation: "Node.js extends JavaScript beyond browsers into backend development.",
  },
  {
    question: "Which engine powers Node.js?",
    answers: [
      {
        answer: "SpiderMonkey",
        explanation: "SpiderMonkey is used by Firefox.",
      },
      {
        answer: "JavaScriptCore",
        explanation: "JavaScriptCore is used by Safari.",
      },
      {
        answer: "V8",
        explanation: "Node.js is built on Chrome's V8 engine.",
      },
      {
        answer: "Blink",
        explanation: "Blink is a browser rendering engine.",
      },
    ],
    correctAnswer: 2,
    hint: "This engine was created by Google.",
    overallExplanation: "The V8 engine executes JavaScript efficiently in Node.js.",
  },
  {
    question: "What does non-blocking I/O mean?",
    answers: [
      {
        answer: "The server permanently stores all requests",
        explanation: "Non-blocking I/O is unrelated to storage.",
      },
      {
        answer: "The server blocks all incoming requests",
        explanation: "That would reduce scalability.",
      },
      {
        answer: "The server only handles one request at a time",
        explanation: "Node.js handles many concurrent requests efficiently.",
      },
      {
        answer:
          "The server can continue handling other requests while waiting for operations to finish",
        explanation: "Non-blocking I/O improves scalability and responsiveness.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about asynchronous execution.",
    overallExplanation: "Non-blocking I/O allows Node.js to remain highly scalable.",
  },
  {
    question: "What does npm stand for?",
    answers: [
      {
        answer: "Node Package Manager",
        explanation: "npm manages Node.js packages and dependencies.",
      },
      {
        answer: "Network Package Manager",
        explanation: "npm is related to Node.js packages.",
      },
      {
        answer: "New Programming Method",
        explanation: "This is not the meaning of npm.",
      },
      {
        answer: "Node Process Module",
        explanation: "npm is not a process module.",
      },
    ],
    correctAnswer: 0,
    hint: "It helps install libraries like Express.",
    overallExplanation: "npm is the package manager used in Node.js projects.",
  },
  {
    question: "Which command initializes a new Node.js project?",
    answers: [
      {
        answer: "npm install",
        explanation: "npm install installs dependencies.",
      },
      {
        answer: "npm init -y",
        explanation: "This command creates package.json quickly.",
      },
      {
        answer: "npm start",
        explanation: "npm start runs scripts.",
      },
      {
        answer: "node init",
        explanation: "node init is not a valid command.",
      },
    ],
    correctAnswer: 1,
    hint: "This command creates package.json.",
    overallExplanation: "npm init initializes project metadata and configuration.",
  },
  {
    question: "What is the purpose of package.json?",
    answers: [
      {
        answer: "To compile JavaScript",
        explanation: "Compilation is handled separately.",
      },
      {
        answer: "To style webpages",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To store project metadata and dependencies",
        explanation: "package.json tracks dependencies, scripts, and project details.",
      },
      {
        answer: "To store browser cookies",
        explanation: "Cookies are unrelated to package.json.",
      },
    ],
    correctAnswer: 2,
    hint: "This file is essential in every Node.js project.",
    overallExplanation: "package.json defines project configuration and dependencies.",
  },
  {
    question: "Which built-in Node.js module is commonly used for file operations?",
    answers: [
      {
        answer: "http",
        explanation: "http is used for creating web servers.",
      },
      {
        answer: "express",
        explanation: "Express is an external framework.",
      },
      {
        answer: "path",
        explanation: "path handles file paths.",
      },
      {
        answer: "fs",
        explanation: "fs stands for File System and handles file operations.",
      },
    ],
    correctAnswer: 3,
    hint: "This module reads and writes files.",
    overallExplanation: "The fs module handles filesystem interactions in Node.js.",
  },
  {
    question: "Which module is commonly used to create HTTP servers?",
    answers: [
      {
        answer: "http",
        explanation: "The http module allows server creation.",
      },
      {
        answer: "fs",
        explanation: "fs handles files.",
      },
      {
        answer: "events",
        explanation: "events manages event emitters.",
      },
      {
        answer: "path",
        explanation: "path handles filesystem paths.",
      },
    ],
    correctAnswer: 0,
    hint: "This module handles requests and responses natively.",
    overallExplanation:
      "The http module enables backend server functionality without external frameworks.",
  },
  {
    question: "What is Express.js?",
    answers: [
      {
        answer: "A frontend framework",
        explanation: "Express is backend-focused.",
      },
      {
        answer: "A lightweight backend framework for Node.js",
        explanation: "Express simplifies server and API development.",
      },
      {
        answer: "A database engine",
        explanation: "Express is not a database.",
      },
      {
        answer: "A CSS preprocessor",
        explanation: "CSS preprocessors handle stylesheets.",
      },
    ],
    correctAnswer: 1,
    hint: "It simplifies routing and middleware handling.",
    overallExplanation: "Express.js is one of the most popular backend frameworks for Node.js.",
  },
  {
    question: "Which HTTP method is primarily used to retrieve data?",
    answers: [
      {
        answer: "POST",
        explanation: "POST is mainly used for creating data.",
      },
      {
        answer: "PUT",
        explanation: "PUT updates resources.",
      },
      {
        answer: "GET",
        explanation: "GET requests retrieve data from servers.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE removes resources.",
      },
    ],
    correctAnswer: 2,
    hint: "This method is commonly used when loading webpages or API data.",
    overallExplanation: "GET is the standard HTTP method for reading resources.",
  },
  {
    question: "Which HTTP method is commonly used to create new resources?",
    answers: [
      {
        answer: "GET",
        explanation: "GET retrieves data.",
      },
      {
        answer: "PATCH",
        explanation: "PATCH partially updates resources.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE removes resources.",
      },
      {
        answer: "POST",
        explanation: "POST is used to create new resources.",
      },
    ],
    correctAnswer: 3,
    hint: "This method sends new data to the server.",
    overallExplanation: "POST requests are commonly used for creating resources.",
  },
  {
    question: "What is middleware in Express.js?",
    answers: [
      {
        answer: "Functions that run between the request and response cycle",
        explanation: "Middleware processes requests before responses are sent.",
      },
      {
        answer: "A type of database engine",
        explanation: "Middleware is unrelated to database engines.",
      },
      {
        answer: "A CSS animation library",
        explanation: "Middleware is server-side functionality.",
      },
      {
        answer: "A frontend rendering framework",
        explanation: "Express middleware runs on the backend.",
      },
    ],
    correctAnswer: 0,
    hint: "Authentication and logging commonly use this concept.",
    overallExplanation:
      "Middleware is essential for flexible request processing in Express applications.",
  },
  {
    question: "Why is express.json() commonly used?",
    answers: [
      {
        answer: "To style JSON responses",
        explanation: "Styling is unrelated.",
      },
      {
        answer: "To parse JSON request bodies",
        explanation: "express.json() enables access to req.body for incoming JSON requests.",
      },
      {
        answer: "To encrypt API traffic",
        explanation: "Encryption is handled separately.",
      },
      {
        answer: "To compile JavaScript automatically",
        explanation: "Compilation is unrelated.",
      },
    ],
    correctAnswer: 1,
    hint: "POST requests often depend on this middleware.",
    overallExplanation: "express.json() converts incoming JSON into usable JavaScript objects.",
  },
  {
    question: "What is the purpose of route parameters in Express?",
    answers: [
      {
        answer: "To encrypt API responses",
        explanation: "Encryption is handled separately.",
      },
      {
        answer: "To style routes visually",
        explanation: "Routes are backend functionality.",
      },
      {
        answer: "To define dynamic values inside URLs",
        explanation: "Route parameters allow endpoints like /users/:id.",
      },
      {
        answer: "To replace query strings",
        explanation: "Query strings and route parameters serve different purposes.",
      },
    ],
    correctAnswer: 2,
    hint: "These are commonly used to identify specific resources.",
    overallExplanation: "Route parameters make API endpoints dynamic and flexible.",
  },
  {
    question: "Which HTTP status code represents a successful request?",
    answers: [
      {
        answer: "404",
        explanation: "404 means Not Found.",
      },
      {
        answer: "401",
        explanation: "401 means Unauthorized.",
      },
      {
        answer: "500",
        explanation: "500 indicates a server error.",
      },
      {
        answer: "200",
        explanation: "200 indicates successful processing.",
      },
    ],
    correctAnswer: 3,
    hint: "This is the most common success status code.",
    overallExplanation: "HTTP 200 indicates a successful request.",
  },
  {
    question: "Why should sensitive data be stored in environment variables?",
    answers: [
      {
        answer: "To improve security and avoid hardcoding secrets",
        explanation: "Sensitive information should not be stored directly in source code.",
      },
      {
        answer: "To make JavaScript synchronous",
        explanation: "Environment variables do not affect async behavior.",
      },
      {
        answer: "To improve CSS performance",
        explanation: "Environment variables are unrelated to CSS.",
      },
      {
        answer: "To increase internet speed",
        explanation: "Environment variables do not affect network speed.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about API keys and database passwords.",
    overallExplanation: "Environment variables help protect sensitive application configuration.",
  },
  {
    question: "What is the purpose of the dotenv package?",
    answers: [
      {
        answer: "To create databases",
        explanation: "dotenv only manages environment variables.",
      },
      {
        answer: "To load environment variables from a .env file",
        explanation: "dotenv makes environment variables accessible via process.env.",
      },
      {
        answer: "To handle routing automatically",
        explanation: "Express handles routing.",
      },
      {
        answer: "To compile TypeScript",
        explanation: "TypeScript uses the TypeScript compiler.",
      },
    ],
    correctAnswer: 1,
    hint: "This package commonly works with .env files.",
    overallExplanation:
      "dotenv simplifies securely loading environment variables into your Node process.",
  },
  {
    question: "What is nodemon primarily used for?",
    answers: [
      {
        answer: "Compiling TypeScript into Java",
        explanation: "nodemon does not compile languages.",
      },
      {
        answer: "Styling webpages",
        explanation: "CSS handles styling.",
      },
      {
        answer: "Automatically restarting the server during development",
        explanation: "nodemon watches files and restarts the server automatically on save.",
      },
      {
        answer: "Managing databases",
        explanation: "nodemon is unrelated to databases.",
      },
    ],
    correctAnswer: 2,
    hint: "It improves development workflow efficiency.",
    overallExplanation:
      "nodemon drastically reduces the need for manual server restarts during development.",
  },
  {
    question: "Why is backend architecture important?",
    answers: [
      {
        answer: "It automatically designs frontend pages",
        explanation: "Frontend design is separate.",
      },
      {
        answer: "It replaces REST APIs",
        explanation: "REST APIs are part of backend architecture.",
      },
      {
        answer: "It removes the need for databases",
        explanation: "Databases are still required.",
      },
      {
        answer: "It organizes applications for scalability and maintainability",
        explanation: "Separating routes, controllers, and models creates cleaner code bases.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about organizing logic properly.",
    overallExplanation:
      "Structured backend architecture improves scalability, readability, and long-term maintainability.",
  },
];
