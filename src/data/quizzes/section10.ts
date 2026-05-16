import { Question } from "../../components/ui/Quiz";

export const section10Quiz: Question[] = [
  {
    question: "What is React?",
    answers: [
      {
        answer: "A JavaScript library for building user interfaces",
        explanation:
          "React is a JavaScript library focused on building dynamic and reusable user interfaces.",
      },
      {
        answer: "A relational database system",
        explanation: "React is not a database.",
      },
      {
        answer: "A backend programming language",
        explanation: "React is not a programming language.",
      },
      {
        answer: "A CSS framework",
        explanation: "React is not used for styling like CSS frameworks.",
      },
    ],
    correctAnswer: 0,
    hint: "React focuses mainly on the UI layer.",
    overallExplanation:
      "React is a JavaScript library designed for creating interactive user interfaces using reusable components.",
  },
  {
    question: "What is the main advantage of component-based architecture in React?",
    answers: [
      {
        answer: "Components cannot be reused",
        explanation: "Reusability is one of the biggest advantages of components.",
      },
      {
        answer: "Components allow reusable and modular UI development",
        explanation: "Components help developers build modular and reusable interfaces.",
      },
      {
        answer: "Components make applications harder to organize",
        explanation: "Components improve organization.",
      },
      {
        answer: "Components replace JavaScript completely",
        explanation: "React components are written using JavaScript and JSX.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about reusable UI pieces.",
    overallExplanation:
      "Component-based architecture improves maintainability, scalability, and code reuse.",
  },
  {
    question: "What problem does the Virtual DOM solve?",
    answers: [
      {
        answer: "It replaces JavaScript",
        explanation: "JavaScript is still required.",
      },
      {
        answer: "It creates databases automatically",
        explanation: "The Virtual DOM is unrelated to databases.",
      },
      {
        answer: "It improves performance by minimizing direct DOM updates",
        explanation: "React updates only changed elements efficiently.",
      },
      {
        answer: "It removes the need for components",
        explanation: "Components are still fundamental in React.",
      },
    ],
    correctAnswer: 2,
    hint: "Direct DOM manipulation is expensive.",
    overallExplanation:
      "The Virtual DOM improves rendering performance by reducing unnecessary DOM updates.",
  },
  {
    question: "Which command is commonly used to create a Next.js React project?",
    answers: [
      {
        answer: "npm start react",
        explanation: "This is not the correct command.",
      },
      {
        answer: "node create-react",
        explanation: "This command does not exist.",
      },
      {
        answer: "npm install react-only",
        explanation: "This does not create a project.",
      },
      {
        answer: "npx create-next-app@latest",
        explanation: "This command creates a modern React application using Next.js.",
      },
    ],
    correctAnswer: 3,
    hint: "The command starts with npx.",
    overallExplanation: "Next.js projects are commonly initialized using create-next-app.",
  },
  {
    question: "What is JSX?",
    answers: [
      {
        answer: "A JavaScript extension that allows HTML-like syntax",
        explanation: "JSX combines HTML-like syntax with JavaScript.",
      },
      {
        answer: "A database query language",
        explanation: "JSX is not related to databases.",
      },
      {
        answer: "A CSS styling library",
        explanation: "JSX is unrelated to CSS frameworks.",
      },
      {
        answer: "A backend framework",
        explanation: "JSX is part of frontend React development.",
      },
    ],
    correctAnswer: 0,
    hint: "JSX allows writing HTML-like code inside JavaScript.",
    overallExplanation:
      "JSX simplifies UI development by allowing developers to write HTML-like syntax in React components.",
  },
  {
    question: "Which naming rule is required for React components?",
    answers: [
      {
        answer: "Component names must start with lowercase letters",
        explanation: "Lowercase names are treated as HTML tags.",
      },
      {
        answer: "Component names must start with capital letters",
        explanation: "React treats capitalized names as components.",
      },
      {
        answer: "Component names must contain numbers",
        explanation: "Numbers are not required.",
      },
      {
        answer: "Component names must use underscores",
        explanation: "Underscores are optional.",
      },
    ],
    correctAnswer: 1,
    hint: "Capitalization matters in React.",
    overallExplanation: "React distinguishes components from HTML tags using capitalization.",
  },
  {
    question: "What are props in React?",
    answers: [
      {
        answer: "A method for storing databases",
        explanation: "Props are unrelated to databases.",
      },
      {
        answer: "A replacement for state",
        explanation: "Props and state serve different purposes.",
      },
      {
        answer: "Inputs passed from parent components to child components",
        explanation: "Props allow data sharing between components.",
      },
      {
        answer: "A type of CSS styling",
        explanation: "Props are not used for styling.",
      },
    ],
    correctAnswer: 2,
    hint: "Props help components communicate.",
    overallExplanation: "Props allow reusable components to receive dynamic data.",
  },
  {
    question: "Which statement about props is TRUE?",
    answers: [
      {
        answer: "Props are mutable",
        explanation: "Props should not be modified by child components.",
      },
      {
        answer: "Props flow from child to parent",
        explanation: "React uses one-way data flow.",
      },
      {
        answer: "Props replace components",
        explanation: "Props are used inside components.",
      },
      {
        answer: "Props are read-only",
        explanation: "Child components should not modify props.",
      },
    ],
    correctAnswer: 3,
    hint: "Child components should not modify them.",
    overallExplanation: "Props are immutable inputs passed from parent components.",
  },
  {
    question: "What is state in React?",
    answers: [
      {
        answer: "Data that changes over time inside a component",
        explanation: "State manages dynamic values.",
      },
      {
        answer: "Static HTML content",
        explanation: "State stores dynamic data.",
      },
      {
        answer: "A database engine",
        explanation: "State is unrelated to databases.",
      },
      {
        answer: "A CSS animation tool",
        explanation: "State is used for data management.",
      },
    ],
    correctAnswer: 0,
    hint: "Counters and form inputs often use this feature.",
    overallExplanation: "State allows React components to store and update changing data.",
  },
  {
    question: "What does the useState hook do?",
    answers: [
      {
        answer: "Creates backend APIs",
        explanation: "useState is for frontend state management.",
      },
      {
        answer: "Stores and updates component state",
        explanation: "useState manages changing data inside functional components.",
      },
      {
        answer: "Styles React components",
        explanation: "Styling is unrelated to useState.",
      },
      {
        answer: "Creates HTML files automatically",
        explanation: "useState does not generate files.",
      },
    ],
    correctAnswer: 1,
    hint: "It manages dynamic values.",
    overallExplanation: "useState enables functional components to manage state.",
  },
  {
    question: "What happens when React state changes?",
    answers: [
      {
        answer: "The browser refreshes completely",
        explanation: "React updates only necessary components.",
      },
      {
        answer: "The application closes",
        explanation: "State changes do not close applications.",
      },
      {
        answer: "The component re-renders",
        explanation: "React updates the UI when state changes.",
      },
      {
        answer: "The Virtual DOM is deleted",
        explanation: "The Virtual DOM continues managing updates.",
      },
    ],
    correctAnswer: 2,
    hint: "React updates the UI automatically.",
    overallExplanation: "React re-renders components whenever state changes.",
  },
  {
    question: "What are hooks in React?",
    answers: [
      {
        answer: "HTML templates",
        explanation: "Hooks are not templates.",
      },
      {
        answer: "Database connections",
        explanation: "Hooks are unrelated to databases.",
      },
      {
        answer: "CSS animations",
        explanation: "Hooks are JavaScript functions.",
      },
      {
        answer: "Functions that allow functional components to use React features",
        explanation: "Hooks provide state and lifecycle functionality.",
      },
    ],
    correctAnswer: 3,
    hint: "Hooks were introduced in React 16.8.",
    overallExplanation: "Hooks allow functional components to use advanced React features.",
  },
  {
    question: "What is the purpose of useEffect?",
    answers: [
      {
        answer: "Managing side effects",
        explanation: "useEffect handles operations like API calls and timers.",
      },
      {
        answer: "Creating CSS styles",
        explanation: "Styling is unrelated to useEffect.",
      },
      {
        answer: "Replacing props",
        explanation: "Props and effects are different concepts.",
      },
      {
        answer: "Creating databases",
        explanation: "useEffect does not manage databases.",
      },
    ],
    correctAnswer: 0,
    hint: "API calls often use this hook.",
    overallExplanation: "useEffect handles side effects and lifecycle-related operations.",
  },
  {
    question: "What does an empty dependency array in useEffect mean?",
    answers: [
      {
        answer: "The effect runs on every render",
        explanation: "No dependency array causes that behavior.",
      },
      {
        answer: "The effect runs only once after mounting",
        explanation: "Empty arrays trigger effects only once.",
      },
      {
        answer: "The effect never runs",
        explanation: "It runs once after the initial render.",
      },
      {
        answer: "The effect updates state automatically",
        explanation: "Dependency arrays do not update state.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about component mounting.",
    overallExplanation: "An empty dependency array causes useEffect to run once after mounting.",
  },
  {
    question: "What problem can incorrect useEffect dependencies cause?",
    answers: [
      {
        answer: "JSX compilation errors only",
        explanation: "Dependency issues are runtime logic problems.",
      },
      {
        answer: "Automatic database deletion",
        explanation: "useEffect does not manage databases.",
      },
      {
        answer: "Infinite rendering loops",
        explanation: "State updates inside effects can repeatedly trigger re-renders.",
      },
      {
        answer: "React component removal",
        explanation: "Components are not automatically removed.",
      },
    ],
    correctAnswer: 2,
    hint: "State updates can repeatedly trigger effects.",
    overallExplanation: "Incorrect dependency management can create endless rendering cycles.",
  },
  {
    question: "What is prop drilling?",
    answers: [
      {
        answer: "Direct DOM manipulation",
        explanation: "Prop drilling relates to component communication.",
      },
      {
        answer: "Automatically deleting props",
        explanation: "Prop drilling does not delete props.",
      },
      {
        answer: "A method for styling components",
        explanation: "Prop drilling is unrelated to styling.",
      },
      {
        answer: "Passing props through multiple unnecessary component levels",
        explanation: "Prop drilling creates maintainability problems.",
      },
    ],
    correctAnswer: 3,
    hint: "Data passes through many intermediate components.",
    overallExplanation:
      "Prop drilling occurs when props are passed deeply through component trees.",
  },
  {
    question: "What is the purpose of the Context API?",
    answers: [
      {
        answer: "To share data globally without prop drilling",
        explanation: "Context API simplifies global data sharing.",
      },
      {
        answer: "To replace JSX",
        explanation: "Context API does not replace JSX.",
      },
      {
        answer: "To style applications",
        explanation: "Context API is unrelated to styling.",
      },
      {
        answer: "To create databases",
        explanation: "Context API does not manage databases.",
      },
    ],
    correctAnswer: 0,
    hint: "It solves prop drilling.",
    overallExplanation: "Context API allows global data sharing between components.",
  },
  {
    question: "Which hook is used to consume context values?",
    answers: [
      {
        answer: "useState",
        explanation: "useState manages state.",
      },
      {
        answer: "useContext",
        explanation: "useContext accesses shared context values.",
      },
      {
        answer: "useEffect",
        explanation: "useEffect handles side effects.",
      },
      {
        answer: "useRouter",
        explanation: "useRouter handles routing.",
      },
    ],
    correctAnswer: 1,
    hint: "This hook works with Context API.",
    overallExplanation: "useContext allows components to access shared global data.",
  },
  {
    question: "Why are functional components preferred over class components today?",
    answers: [
      {
        answer: "They do not support state",
        explanation: "Hooks allow state management.",
      },
      {
        answer: "They completely replace JavaScript",
        explanation: "Functional components are written in JavaScript.",
      },
      {
        answer: "They are simpler and support hooks",
        explanation: "Functional components are cleaner and more modern.",
      },
      {
        answer: "They remove the need for JSX",
        explanation: "JSX is still commonly used.",
      },
    ],
    correctAnswer: 2,
    hint: "Hooks made them much more powerful.",
    overallExplanation:
      "Functional components became preferred because hooks simplified React development.",
  },
  {
    question: "What is one major advantage of using React with TypeScript?",
    answers: [
      {
        answer: "Elimination of state management",
        explanation: "State management is still required.",
      },
      {
        answer: "Automatic database creation",
        explanation: "TypeScript does not manage databases.",
      },
      {
        answer: "Removal of JSX",
        explanation: "JSX can still be used with TypeScript.",
      },
      {
        answer: "Static typing and better error detection",
        explanation: "TypeScript improves reliability and maintainability.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about safer large-scale development.",
    overallExplanation:
      "TypeScript improves code safety, readability, and developer productivity in React applications.",
  },
];
