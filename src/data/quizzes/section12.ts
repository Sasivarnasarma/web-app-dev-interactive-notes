import { Question } from "../../components/ui/Quiz";

export const section12Quiz: Question[] = [
  {
    question: "What is the main purpose of React Context API?",
    answers: [
      {
        answer: "To share data across components without manually passing props at every level",
        explanation:
          "Context API is designed to provide shared/global data access without excessive prop passing.",
      },
      {
        answer: "To permanently store application data in a database",
        explanation:
          "Context API only manages temporary application state inside React applications.",
      },
      {
        answer: "To replace HTML rendering in React",
        explanation: "Context API does not replace rendering or HTML generation.",
      },
      {
        answer: "To automatically optimize CSS performance",
        explanation: "Context API manages shared data, not CSS optimization.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about avoiding repeated prop passing.",
    overallExplanation:
      "React Context API solves data sharing problems between deeply nested components.",
  },
  {
    question: "What problem does Context API primarily solve?",
    answers: [
      {
        answer: "Memory leaks",
        explanation: "Memory leaks are handled through cleanup and proper lifecycle management.",
      },
      {
        answer: "Prop drilling",
        explanation: "Context API was introduced mainly to solve prop drilling problems.",
      },
      {
        answer: "Infinite loops",
        explanation: "Infinite loops are usually related to incorrect useEffect usage.",
      },
      {
        answer: "JSX syntax errors",
        explanation: "JSX syntax errors are unrelated to Context API.",
      },
    ],
    correctAnswer: 1,
    hint: "This issue involves passing props through many components.",
    overallExplanation:
      "Context API removes the need to pass props through many intermediate components.",
  },
  {
    question: "What is prop drilling?",
    answers: [
      {
        answer: "Using CSS variables inside React",
        explanation: "CSS variables are unrelated.",
      },
      {
        answer: "Updating state inside useEffect",
        explanation: "That relates to side effects and rendering.",
      },
      {
        answer: "Passing props through multiple nested components unnecessarily",
        explanation:
          "Prop drilling occurs when props travel through components that do not directly use them.",
      },
      {
        answer: "Creating too many React Hooks",
        explanation: "Hooks usage is unrelated to the definition of prop drilling.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about deeply nested component hierarchies.",
    overallExplanation:
      "Prop drilling makes applications harder to maintain because props pass through many unnecessary layers.",
  },
  {
    question: "Which function is used to create a new context object?",
    answers: [
      {
        answer: "useContext()",
        explanation: "useContext accesses context values.",
      },
      {
        answer: "buildContext()",
        explanation: "This is not a React function.",
      },
      {
        answer: "setContext()",
        explanation: "This is not a valid React API.",
      },
      {
        answer: "createContext()",
        explanation: "createContext() creates a new React context.",
      },
    ],
    correctAnswer: 3,
    hint: "It starts with the word 'create'.",
    overallExplanation: "createContext() initializes a new context container.",
  },
  {
    question: "What is the role of a Provider component in Context API?",
    answers: [
      {
        answer: "To make context data available to child components",
        explanation: "Providers supply shared context values to their descendants.",
      },
      {
        answer: "To delete unused components",
        explanation: "Providers do not remove components.",
      },
      {
        answer: "To create HTML elements dynamically",
        explanation: "Providers are unrelated to dynamic HTML generation.",
      },
      {
        answer: "To optimize JavaScript execution",
        explanation: "Providers primarily manage data sharing.",
      },
    ],
    correctAnswer: 0,
    hint: "Providers 'provide' something.",
    overallExplanation: "Providers wrap components and expose shared data through context.",
  },
  {
    question: "Which Hook is used to access context values?",
    answers: [
      {
        answer: "useReducer",
        explanation: "useReducer handles complex state logic.",
      },
      {
        answer: "useContext",
        explanation: "useContext reads values from a React context.",
      },
      {
        answer: "useEffect",
        explanation: "useEffect handles side effects.",
      },
      {
        answer: "useProvider",
        explanation: "This is not a valid Hook.",
      },
    ],
    correctAnswer: 1,
    hint: "Its name directly mentions context.",
    overallExplanation: "useContext allows components to consume context values directly.",
  },
  {
    question: "Which of the following is a common real-world use case for Context API?",
    answers: [
      {
        answer: "Compiling TypeScript",
        explanation: "TypeScript compilation is unrelated.",
      },
      {
        answer: "Replacing all HTML tags",
        explanation: "Context API does not replace HTML.",
      },
      {
        answer: "Theme management",
        explanation: "Context API is commonly used for themes like dark mode/light mode.",
      },
      {
        answer: "Creating databases",
        explanation: "Context API is not a database system.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about application-wide settings.",
    overallExplanation: "Theme switching is one of the most common practical uses of Context API.",
  },
  {
    question: "What does the value prop in a Provider contain?",
    answers: [
      {
        answer: "Only strings",
        explanation: "The value prop can store many data types.",
      },
      {
        answer: "Only functions",
        explanation: "It is not limited to functions.",
      },
      {
        answer: "Only arrays",
        explanation: "Arrays are supported but not required.",
      },
      {
        answer: "Shared context data",
        explanation: "The value prop contains the data shared through the context.",
      },
    ],
    correctAnswer: 3,
    hint: "It contains the information components will access.",
    overallExplanation:
      "The Provider's value prop stores shared data made available to child components.",
  },
  {
    question: "Why is Context API better than excessive prop passing?",
    answers: [
      {
        answer: "It allows direct access to shared data",
        explanation: "Components can directly access context values without prop chains.",
      },
      {
        answer: "It removes the need for JavaScript",
        explanation: "JavaScript is still required.",
      },
      {
        answer: "It automatically creates databases",
        explanation: "Context API does not create databases.",
      },
      {
        answer: "It disables component rendering",
        explanation: "Rendering still happens normally.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about direct accessibility.",
    overallExplanation: "Context API simplifies data access by avoiding deeply nested prop chains.",
  },
  {
    question: "Which data is BEST suited for Context API?",
    answers: [
      {
        answer: "Temporary local button hover state",
        explanation: "Local component state is usually better handled with useState.",
      },
      {
        answer: "Global authentication state",
        explanation: "Authentication data is commonly shared across the entire application.",
      },
      {
        answer: "Static HTML content",
        explanation: "Static content does not require context.",
      },
      {
        answer: "CSS animation timing",
        explanation: "CSS timing values are unrelated.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about application-wide shared data.",
    overallExplanation:
      "Context API is ideal for global/shared state like authentication and themes.",
  },
  {
    question: "What is one disadvantage of excessive Context API usage?",
    answers: [
      {
        answer: "HTML rendering becomes impossible",
        explanation: "Rendering still works normally.",
      },
      {
        answer: "React stops supporting Hooks",
        explanation: "Hooks remain fully supported.",
      },
      {
        answer: "Applications may experience unnecessary re-renders",
        explanation: "Large contexts can trigger many components to re-render unnecessarily.",
      },
      {
        answer: "JavaScript execution stops",
        explanation: "JavaScript continues functioning normally.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about performance concerns.",
    overallExplanation: "Poorly designed contexts can negatively impact rendering performance.",
  },
  {
    question: "Which statement about Context API is TRUE?",
    answers: [
      {
        answer: "Context API is an external npm package",
        explanation: "Context API is built directly into React.",
      },
      {
        answer: "Context API only works in class components",
        explanation: "Context API works especially well with Hooks in functional components.",
      },
      {
        answer: "Context API replaces all state management",
        explanation: "Local state and other state libraries are still useful.",
      },
      {
        answer: "Context API is built into React",
        explanation: "React provides Context API as a core feature.",
      },
    ],
    correctAnswer: 3,
    hint: "No installation is required.",
    overallExplanation: "Context API is a built-in feature of React.",
  },
  {
    question: "What is shared state?",
    answers: [
      {
        answer: "State used by multiple components",
        explanation: "Shared state is accessible across different components.",
      },
      {
        answer: "State stored in CSS files",
        explanation: "CSS files do not store React state.",
      },
      {
        answer: "A variable declared outside JavaScript",
        explanation: "Shared state is still part of React state management.",
      },
      {
        answer: "A browser extension feature",
        explanation: "Shared state is unrelated to browser extensions.",
      },
    ],
    correctAnswer: 0,
    hint: "Multiple components access the same data.",
    overallExplanation: "Shared state allows different components to use the same data source.",
  },
  {
    question: "Which of the following is commonly stored in an AuthContext?",
    answers: [
      {
        answer: "Compiled CSS files",
        explanation: "CSS files are unrelated.",
      },
      {
        answer: "User login information",
        explanation: "Authentication contexts commonly store logged-in user data.",
      },
      {
        answer: "HTML metadata only",
        explanation: "Metadata is not the primary use of AuthContext.",
      },
      {
        answer: "React source code",
        explanation: "AuthContext does not store React internals.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about authentication systems.",
    overallExplanation:
      "Authentication contexts typically store user identity and login-related data.",
  },
  {
    question: "Why might developers combine Context API with useReducer?",
    answers: [
      {
        answer: "To prevent all re-renders",
        explanation: "Re-renders still occur when state changes.",
      },
      {
        answer: "To replace HTML rendering",
        explanation: "HTML rendering is unrelated.",
      },
      {
        answer: "To handle more complex state management logic",
        explanation: "useReducer helps manage complicated state transitions.",
      },
      {
        answer: "To remove the need for Providers",
        explanation: "Providers are still required.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about large enterprise applications.",
    overallExplanation:
      "useReducer works well with Context API for complex shared state management.",
  },
  {
    question: "What happens if useContext is used outside its Provider?",
    answers: [
      {
        answer: "It always crashes the browser",
        explanation: "It usually returns the default context value.",
      },
      {
        answer: "It disables Hooks globally",
        explanation: "Hooks continue functioning normally.",
      },
      {
        answer: "It automatically creates a Provider",
        explanation: "React does not auto-create Providers.",
      },
      {
        answer: "It returns the default context value",
        explanation: "Without a Provider, React falls back to the default value.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about the initial value passed to createContext.",
    overallExplanation: "If no Provider exists, the context's default value is returned.",
  },
  {
    question: "Which folder structure is commonly used for organizing contexts?",
    answers: [
      {
        answer: "src/context/",
        explanation: "Many React applications organize contexts inside a dedicated context folder.",
      },
      {
        answer: "src/database/",
        explanation: "Contexts are not databases.",
      },
      {
        answer: "src/compiler/",
        explanation: "Context files are unrelated to compilation.",
      },
      {
        answer: "src/server-only/",
        explanation: "Context API is primarily frontend React functionality.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about clean project organization.",
    overallExplanation: "A dedicated context folder improves maintainability and scalability.",
  },
  {
    question: "Which statement about Context API performance is TRUE?",
    answers: [
      {
        answer: "One huge global context is always best",
        explanation: "Giant contexts can cause excessive re-renders.",
      },
      {
        answer: "Splitting contexts logically improves performance",
        explanation: "Smaller focused contexts reduce unnecessary updates.",
      },
      {
        answer: "Context API never re-renders components",
        explanation: "Components re-render when context values change.",
      },
      {
        answer: "Context API disables React optimization",
        explanation: "React optimization still works.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about organizing contexts by responsibility.",
    overallExplanation: "Logical separation of contexts improves scalability and performance.",
  },
  {
    question: "Which of the following is NOT a core part of Context API?",
    answers: [
      {
        answer: "createContext",
        explanation: "createContext is a core Context API function.",
      },
      {
        answer: "Provider",
        explanation: "Providers supply context values.",
      },
      {
        answer: "useDatabase",
        explanation: "useDatabase is not part of React Context API.",
      },
      {
        answer: "useContext",
        explanation: "useContext consumes context values.",
      },
    ],
    correctAnswer: 2,
    hint: "One option is not a real React Context API feature.",
    overallExplanation: "Context API revolves around createContext, Providers, and useContext.",
  },
  {
    question: "Why is Context API important in modern React applications?",
    answers: [
      {
        answer: "It automatically generates backend APIs",
        explanation: "Context API only manages frontend shared state.",
      },
      {
        answer: "It completely replaces JavaScript",
        explanation: "JavaScript remains fundamental.",
      },
      {
        answer: "It removes the need for React components",
        explanation: "Components are still essential.",
      },
      {
        answer: "It enables clean shared state management",
        explanation: "Context API simplifies global data sharing and reduces prop drilling.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about scalable frontend architecture.",
    overallExplanation:
      "Context API helps modern React applications manage shared/global state efficiently.",
  },
];
