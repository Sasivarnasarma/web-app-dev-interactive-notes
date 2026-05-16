import { Question } from "../../components/ui/Quiz";

export const section5Quiz: Question[] = [
  {
    question: "What is the main purpose of asynchronous programming in JavaScript?",
    answers: [
      {
        answer: "To allow tasks to run without blocking the rest of the program",
        explanation:
          "Asynchronous programming prevents long-running tasks from freezing applications.",
      },
      {
        answer: "To permanently store data in browsers",
        explanation: "Storage is handled using databases or browser storage APIs.",
      },
      {
        answer: "To replace HTML and CSS",
        explanation: "HTML and CSS still handle structure and styling.",
      },
      {
        answer: "To create CSS animations",
        explanation: "CSS animations are unrelated to asynchronous JavaScript.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about maintaining responsiveness during long operations.",
    overallExplanation:
      "Asynchronous programming improves user experience by preventing blocking behavior.",
  },
  {
    question: "Why is JavaScript considered single-threaded?",
    answers: [
      {
        answer: "Because it cannot perform asynchronous operations",
        explanation: "JavaScript supports asynchronous behavior through the event loop.",
      },
      {
        answer: "Because it can only run one operation at a time on the call stack",
        explanation: "JavaScript executes one task at a time using a single call stack.",
      },
      {
        answer: "Because it only works in browsers",
        explanation: "JavaScript also runs in environments like Node.js.",
      },
      {
        answer: "Because it has no memory management",
        explanation: "JavaScript includes automatic memory management.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about how many functions can execute simultaneously on the stack.",
    overallExplanation: "JavaScript processes code sequentially using a single execution thread.",
  },
  {
    question: "What is the purpose of the event loop?",
    answers: [
      {
        answer: "To permanently store callbacks",
        explanation: "Callbacks are stored in queues, not the event loop itself.",
      },
      {
        answer: "To style webpages dynamically",
        explanation: "CSS handles webpage styling.",
      },
      {
        answer: "To move completed asynchronous callbacks to the call stack",
        explanation:
          "The event loop checks when the call stack is empty and processes queued callbacks.",
      },
      {
        answer: "To compile JavaScript into HTML",
        explanation: "JavaScript is not compiled into HTML.",
      },
    ],
    correctAnswer: 2,
    hint: "It coordinates asynchronous execution.",
    overallExplanation: "The event loop enables non-blocking asynchronous behavior in JavaScript.",
  },
  {
    question: "What is a callback function?",
    answers: [
      {
        answer: "A function that styles HTML elements",
        explanation: "Styling is handled with CSS.",
      },
      {
        answer: "A function that only runs once",
        explanation: "Callbacks can execute multiple times depending on usage.",
      },
      {
        answer: "A database query function",
        explanation: "Callbacks are general-purpose functions.",
      },
      {
        answer: "A function passed into another function to execute later",
        explanation: "Callbacks are commonly used in asynchronous operations.",
      },
    ],
    correctAnswer: 3,
    hint: "This function is often used with asynchronous operations.",
    overallExplanation: "Callbacks allow functions to execute after another operation completes.",
  },
  {
    question: "What is callback hell?",
    answers: [
      {
        answer: "Deeply nested callbacks that reduce readability",
        explanation: "Callback hell creates difficult-to-maintain code structures.",
      },
      {
        answer: "Using too many CSS animations",
        explanation: "Callback hell is unrelated to CSS.",
      },
      {
        answer: "A JavaScript syntax error",
        explanation: "Callback hell is a design problem, not a syntax issue.",
      },
      {
        answer: "An issue caused by missing semicolons",
        explanation: "Callback hell is unrelated to semicolons.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about deeply nested asynchronous code.",
    overallExplanation: "Callback hell makes code difficult to debug, maintain, and understand.",
  },
  {
    question: "Which feature was introduced to help solve callback hell?",
    answers: [
      {
        answer: "HTML forms",
        explanation: "HTML forms are unrelated to asynchronous flow control.",
      },
      {
        answer: "Promises",
        explanation: "Promises improve readability and asynchronous flow handling.",
      },
      {
        answer: "CSS Grid",
        explanation: "CSS Grid is a layout system.",
      },
      {
        answer: "DOM selectors",
        explanation: "DOM selectors handle document traversal.",
      },
    ],
    correctAnswer: 1,
    hint: "This feature represents future completion or failure of async tasks.",
    overallExplanation: "Promises provide cleaner asynchronous code compared to nested callbacks.",
  },
  {
    question: "Which Promise state indicates successful completion?",
    answers: [
      {
        answer: "Pending",
        explanation: "Pending means the operation is still running.",
      },
      {
        answer: "Rejected",
        explanation: "Rejected indicates failure.",
      },
      {
        answer: "Fulfilled",
        explanation: "Fulfilled means the promise completed successfully.",
      },
      {
        answer: "Stopped",
        explanation: "Stopped is not a valid Promise state.",
      },
    ],
    correctAnswer: 2,
    hint: "This state represents successful resolution.",
    overallExplanation: "Promises can be pending, fulfilled, or rejected.",
  },
  {
    question: "Which method is commonly used to handle successful Promise results?",
    answers: [
      {
        answer: ".resolve()",
        explanation: "resolve() is used when creating Promises.",
      },
      {
        answer: ".catch()",
        explanation: ".catch() handles errors.",
      },
      {
        answer: ".finally()",
        explanation: ".finally() runs regardless of success or failure.",
      },
      {
        answer: ".then()",
        explanation: ".then() processes fulfilled Promise results.",
      },
    ],
    correctAnswer: 3,
    hint: "This method is chained after asynchronous operations.",
    overallExplanation: "The .then() method processes successful Promise outcomes.",
  },
  {
    question: "What does the await keyword do?",
    answers: [
      {
        answer: "Waits for a Promise to resolve before continuing",
        explanation: "await pauses async function execution until the Promise settles.",
      },
      {
        answer: "Permanently pauses JavaScript execution",
        explanation: "await only pauses execution within async functions.",
      },
      {
        answer: "Converts HTML into JavaScript",
        explanation: "await is unrelated to HTML conversion.",
      },
      {
        answer: "Deletes asynchronous tasks",
        explanation: "await does not remove tasks.",
      },
    ],
    correctAnswer: 0,
    hint: "This keyword is used inside async functions.",
    overallExplanation:
      "await simplifies Promise handling by making async code appear synchronous.",
  },
  {
    question: "Which keyword must be used before a function to allow await inside it?",
    answers: [
      {
        answer: "sync",
        explanation: "sync is not a JavaScript keyword.",
      },
      {
        answer: "async",
        explanation: "async functions can use await.",
      },
      {
        answer: "promise",
        explanation: "promise is not used to define async functions.",
      },
      {
        answer: "await",
        explanation: "await is used inside async functions.",
      },
    ],
    correctAnswer: 1,
    hint: "This keyword automatically makes functions return Promises.",
    overallExplanation: "The async keyword enables asynchronous behavior using await.",
  },
  {
    question: "What is the purpose of try/catch in asynchronous JavaScript?",
    answers: [
      {
        answer: "To style asynchronous responses",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To create Promises automatically",
        explanation: "try/catch does not create Promises.",
      },
      {
        answer: "To handle errors gracefully",
        explanation: "try/catch prevents crashes during asynchronous failures.",
      },
      {
        answer: "To speed up network requests",
        explanation: "Error handling does not improve speed.",
      },
    ],
    correctAnswer: 2,
    hint: "Network failures often require this structure.",
    overallExplanation: "try/catch is essential for robust async error handling.",
  },
  {
    question: "Which API is commonly used to make HTTP requests in modern JavaScript?",
    answers: [
      {
        answer: "DOM API",
        explanation: "DOM APIs manipulate webpage structure.",
      },
      {
        answer: "Storage API",
        explanation: "Storage APIs manage browser storage.",
      },
      {
        answer: "Canvas API",
        explanation: "Canvas APIs handle graphics rendering.",
      },
      {
        answer: "Fetch API",
        explanation: "fetch() is commonly used for network requests.",
      },
    ],
    correctAnswer: 3,
    hint: "This API is widely used for REST API communication.",
    overallExplanation: "The Fetch API simplifies asynchronous HTTP communication.",
  },
  {
    question:
      "What will this code output first?\n\nconsole.log('A');\nsetTimeout(() => console.log('B'), 0);\nconsole.log('C');",
    answers: [
      {
        answer: "A C B",
        explanation: "setTimeout is asynchronous and executes after synchronous code.",
      },
      {
        answer: "B A C",
        explanation: "Synchronous code executes first.",
      },
      {
        answer: "A B C",
        explanation: "setTimeout callbacks wait until the call stack clears.",
      },
      {
        answer: "C A B",
        explanation: "Execution begins from top to bottom.",
      },
    ],
    correctAnswer: 0,
    hint: "Synchronous code executes before queued callbacks.",
    overallExplanation: "Even a 0ms timeout executes after the current call stack finishes.",
  },
  {
    question: "What is the callback queue?",
    answers: [
      {
        answer: "A storage location for CSS files",
        explanation: "CSS files are unrelated to the callback queue.",
      },
      {
        answer: "A queue that stores completed asynchronous callbacks waiting to execute",
        explanation: "The event loop processes callbacks from this queue.",
      },
      {
        answer: "The JavaScript call stack itself",
        explanation: "The callback queue is separate from the call stack.",
      },
      {
        answer: "A database connection queue",
        explanation: "The callback queue is part of the runtime environment.",
      },
    ],
    correctAnswer: 1,
    hint: "Completed asynchronous tasks wait here before execution.",
    overallExplanation: "The callback queue temporarily stores asynchronous callbacks.",
  },
  {
    question: "Which of the following is considered a microtask?",
    answers: [
      {
        answer: "setTimeout callback",
        explanation: "setTimeout callbacks are macrotasks.",
      },
      {
        answer: "DOM rendering",
        explanation: "Rendering is handled separately.",
      },
      {
        answer: "Promise.then() callback",
        explanation: "Promise callbacks are microtasks.",
      },
      {
        answer: "CSS animation",
        explanation: "CSS animations are unrelated to the event loop queues.",
      },
    ],
    correctAnswer: 2,
    hint: "These tasks have higher priority than timers.",
    overallExplanation: "Microtasks execute before macrotasks in the event loop.",
  },
  {
    question: "Which statement about async/await is TRUE?",
    answers: [
      {
        answer: "async/await completely removes Promises",
        explanation: "async/await is built on top of Promises.",
      },
      {
        answer: "async functions return plain values instead of Promises",
        explanation: "async functions always return Promises.",
      },
      {
        answer: "await blocks the entire browser",
        explanation: "await only pauses the current async function.",
      },
      {
        answer: "await can only be used inside async functions",
        explanation: "await requires an async function context.",
      },
    ],
    correctAnswer: 3,
    hint: "This syntax simplifies Promise handling.",
    overallExplanation:
      "await pauses execution only within async functions while still using Promises underneath.",
  },
  {
    question: "What is one major advantage of Promises over callbacks?",
    answers: [
      {
        answer: "Promises reduce deeply nested asynchronous code",
        explanation: "Promises improve readability and maintainability.",
      },
      {
        answer: "Promises automatically create HTML",
        explanation: "Promises are unrelated to HTML generation.",
      },
      {
        answer: "Promises permanently store network responses",
        explanation: "Storage is handled separately.",
      },
      {
        answer: "Promises make applications synchronous",
        explanation: "Promises still represent asynchronous operations.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about callback hell.",
    overallExplanation: "Promises provide cleaner asynchronous flow management.",
  },
  {
    question: "What does setInterval() do?",
    answers: [
      {
        answer: "Runs a function only once after a delay",
        explanation: "That behavior belongs to setTimeout.",
      },
      {
        answer: "Runs a function repeatedly at specified intervals",
        explanation: "setInterval repeatedly executes callbacks.",
      },
      {
        answer: "Stops all asynchronous operations",
        explanation: "setInterval schedules repeated tasks.",
      },
      {
        answer: "Converts callbacks into Promises",
        explanation: "setInterval does not convert async patterns.",
      },
    ],
    correctAnswer: 1,
    hint: "This function is useful for repeated timers.",
    overallExplanation: "setInterval repeatedly executes tasks at regular intervals.",
  },
  {
    question: "Why is understanding execution order important in asynchronous JavaScript?",
    answers: [
      {
        answer: "Because asynchronous code executes randomly",
        explanation: "Execution follows event loop rules.",
      },
      {
        answer: "Because browsers ignore synchronous code",
        explanation: "Browsers execute synchronous code first.",
      },
      {
        answer: "Because it helps developers predict application behavior correctly",
        explanation: "Understanding execution order prevents logic bugs.",
      },
      {
        answer: "Because Promises remove all timing issues",
        explanation: "Timing behavior still matters with Promises.",
      },
    ],
    correctAnswer: 2,
    hint: "Event loop behavior affects application logic.",
    overallExplanation:
      "Execution order is essential for debugging and designing asynchronous systems.",
  },
  {
    question: "Which statement best describes asynchronous JavaScript?",
    answers: [
      {
        answer: "It prevents network communication",
        explanation: "Async programming is commonly used for network communication.",
      },
      {
        answer: "It forces JavaScript to run multiple threads directly",
        explanation: "JavaScript itself remains single-threaded.",
      },
      {
        answer: "It removes the need for the event loop",
        explanation: "The event loop is essential for asynchronous execution.",
      },
      {
        answer:
          "It allows JavaScript to handle long-running tasks efficiently without freezing the application",
        explanation: "Asynchronous programming improves responsiveness and performance.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about user experience during API requests.",
    overallExplanation: "Asynchronous programming enables responsive modern web applications.",
  },
];
