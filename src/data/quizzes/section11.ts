import { Question } from "../../components/ui/Quiz";

export const section11Quiz: Question[] = [
  {
    question: "What is the primary purpose of React Hooks?",
    answers: [
      {
        answer: "To allow functional components to use state and lifecycle features",
        explanation:
          "Hooks were introduced to allow functional components to manage state and lifecycle behavior without class components.",
      },
      {
        answer: "To replace JavaScript functions",
        explanation:
          "Hooks are still JavaScript functions themselves and do not replace normal functions.",
      },
      {
        answer: "To permanently store data in the browser",
        explanation: "Hooks manage component logic and state, not permanent browser storage.",
      },
      {
        answer: "To improve HTML rendering speed only",
        explanation: "Hooks improve state and lifecycle handling, not only rendering speed.",
      },
    ],
    correctAnswer: 0,
    hint: "Hooks are related to functional components.",
    overallExplanation:
      "React Hooks enable functional components to access state and lifecycle capabilities previously available only in class components.",
  },
  {
    question: "Which Hook is commonly used to manage component state?",
    answers: [
      {
        answer: "useEffect",
        explanation: "useEffect handles side effects, not direct state management.",
      },
      {
        answer: "useState",
        explanation: "useState is the primary Hook for storing and updating component state.",
      },
      {
        answer: "useContext",
        explanation: "useContext accesses shared context values.",
      },
      {
        answer: "useReducerEffect",
        explanation: "This is not a valid React Hook.",
      },
    ],
    correctAnswer: 1,
    hint: "This Hook returns a value and a setter function.",
    overallExplanation:
      "useState is the standard Hook used for state management in functional components.",
  },
  {
    question: "What happens when React state changes?",
    answers: [
      {
        answer: "The browser reloads completely",
        explanation: "React performs re-rendering, not a full browser reload.",
      },
      {
        answer: "The component is deleted",
        explanation: "State updates do not remove components.",
      },
      {
        answer: "The component re-renders",
        explanation: "Updating state causes React to re-render the component.",
      },
      {
        answer: "The JavaScript engine restarts",
        explanation: "State changes do not restart the JS engine.",
      },
    ],
    correctAnswer: 2,
    hint: "React updates the UI automatically.",
    overallExplanation: "State updates trigger React to re-render components and update the UI.",
  },
  {
    question: "Which lifecycle phase occurs when a component is first added to the DOM?",
    answers: [
      {
        answer: "Updating",
        explanation: "Updating occurs after state or props changes.",
      },
      {
        answer: "Unmounting",
        explanation: "Unmounting happens when a component is removed.",
      },
      {
        answer: "Destroying",
        explanation: "React does not use a phase called destroying.",
      },
      {
        answer: "Mounting",
        explanation: "Mounting is the phase where a component first appears in the DOM.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about the first appearance of the component.",
    overallExplanation:
      "Mounting refers to creating and inserting a component into the DOM for the first time.",
  },
  {
    question: "What is a side effect in React?",
    answers: [
      {
        answer: "Any operation outside the rendering process",
        explanation: "Side effects include API calls, timers, DOM updates, and subscriptions.",
      },
      {
        answer: "A syntax error in JSX",
        explanation: "JSX syntax errors are unrelated to side effects.",
      },
      {
        answer: "A CSS animation",
        explanation: "Animations are not automatically considered React side effects.",
      },
      {
        answer: "A state variable",
        explanation: "State variables are data, not side effects.",
      },
    ],
    correctAnswer: 0,
    hint: "Examples include API requests and timers.",
    overallExplanation:
      "Side effects are operations that interact with systems outside React rendering.",
  },
  {
    question: "Which Hook is primarily used for side effects?",
    answers: [
      {
        answer: "useState",
        explanation: "useState manages state values.",
      },
      {
        answer: "useEffect",
        explanation: "useEffect is designed for handling side effects.",
      },
      {
        answer: "useMemo",
        explanation: "useMemo optimizes calculations.",
      },
      {
        answer: "useClass",
        explanation: "This is not a valid Hook.",
      },
    ],
    correctAnswer: 1,
    hint: "This Hook runs after rendering.",
    overallExplanation:
      "useEffect is used to perform tasks like API calls, timers, and subscriptions.",
  },
  {
    question: "What does an empty dependency array in useEffect mean?",
    answers: [
      {
        answer: "The effect runs on every render",
        explanation: "That happens when no dependency array is provided.",
      },
      {
        answer: "The effect never runs",
        explanation: "It still runs once after the initial render.",
      },
      {
        answer: "The effect runs only once after the initial render",
        explanation: "An empty dependency array means the effect runs only during mounting.",
      },
      {
        answer: "The component unmounts immediately",
        explanation: "Dependency arrays do not control unmounting.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about componentDidMount behavior.",
    overallExplanation:
      "An empty dependency array causes the effect to execute only once after the component mounts.",
  },
  {
    question: "What problem can occur if useEffect updates state without a dependency array?",
    answers: [
      {
        answer: "Memory optimization",
        explanation: "It usually creates performance problems instead.",
      },
      {
        answer: "JSX parsing failure",
        explanation: "JSX parsing is unrelated.",
      },
      {
        answer: "Automatic unmounting",
        explanation: "Components are not automatically unmounted.",
      },
      {
        answer: "Infinite rendering loop",
        explanation:
          "Updating state inside an effect without proper dependencies can trigger endless re-renders.",
      },
    ],
    correctAnswer: 3,
    hint: "State changes trigger re-renders.",
    overallExplanation:
      "Incorrect dependency management in useEffect can create infinite render loops.",
  },
  {
    question: "What is the purpose of a cleanup function in useEffect?",
    answers: [
      {
        answer: "To prevent memory leaks and remove subscriptions",
        explanation: "Cleanup functions remove timers, listeners, and subscriptions.",
      },
      {
        answer: "To improve CSS performance",
        explanation: "Cleanup functions are unrelated to CSS.",
      },
      {
        answer: "To permanently delete component state",
        explanation: "Cleanup functions stop side effects, not delete state.",
      },
      {
        answer: "To initialize state variables",
        explanation: "State initialization happens in useState.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about removing timers or listeners.",
    overallExplanation:
      "Cleanup functions help prevent resource leaks and unwanted background operations.",
  },
  {
    question: "Which statement about Hooks is TRUE?",
    answers: [
      {
        answer: "Hooks can be called inside loops",
        explanation: "Hooks should not be used inside loops.",
      },
      {
        answer: "Hooks must be called at the top level of components",
        explanation: "React requires Hooks to be called consistently.",
      },
      {
        answer: "Hooks can only be used in class components",
        explanation: "Hooks are specifically for functional components.",
      },
      {
        answer: "Hooks automatically persist local variables",
        explanation: "Local variables still do not persist between renders.",
      },
    ],
    correctAnswer: 1,
    hint: "React enforces strict Hook rules.",
    overallExplanation: "Hooks must always be called at the top level of functional components.",
  },
  {
    question: "What is prop drilling?",
    answers: [
      {
        answer: "Using props inside CSS",
        explanation: "CSS is unrelated to prop drilling.",
      },
      {
        answer: "Removing props from a component",
        explanation: "That is not prop drilling.",
      },
      {
        answer: "Passing props through many nested components",
        explanation:
          "Prop drilling occurs when data is passed through intermediate components unnecessarily.",
      },
      {
        answer: "Using state instead of props",
        explanation: "Prop drilling specifically involves excessive prop passing.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about deeply nested component trees.",
    overallExplanation:
      "Prop drilling refers to passing props through multiple layers of components.",
  },
  {
    question: "Which Hook helps solve prop drilling?",
    answers: [
      {
        answer: "useEffect",
        explanation: "useEffect handles side effects.",
      },
      {
        answer: "useRender",
        explanation: "This is not a valid Hook.",
      },
      {
        answer: "useState",
        explanation: "useState only handles local state.",
      },
      {
        answer: "useContext",
        explanation: "useContext provides shared data without manual prop passing.",
      },
    ],
    correctAnswer: 3,
    hint: "This Hook works with Context API.",
    overallExplanation: "useContext allows components to access shared data directly.",
  },
  {
    question: "Why do local variables not work well for React UI updates?",
    answers: [
      {
        answer: "They do not persist between renders or trigger re-renders",
        explanation: "React does not track local variable changes.",
      },
      {
        answer: "They automatically refresh the browser",
        explanation: "Local variables do not refresh the browser.",
      },
      {
        answer: "They are forbidden in React",
        explanation: "Local variables are allowed but limited.",
      },
      {
        answer: "They are stored in cookies",
        explanation: "Local variables are not stored in cookies.",
      },
    ],
    correctAnswer: 0,
    hint: "React tracks state, not normal variables.",
    overallExplanation: "Local variables reset during renders and do not cause UI updates.",
  },
  {
    question: "Which Hook is best for complex state management logic?",
    answers: [
      {
        answer: "useContext",
        explanation: "useContext provides shared data access.",
      },
      {
        answer: "useReducer",
        explanation: "useReducer is designed for complex state transitions.",
      },
      {
        answer: "useEffect",
        explanation: "useEffect handles side effects.",
      },
      {
        answer: "useLoop",
        explanation: "This is not a valid Hook.",
      },
    ],
    correctAnswer: 1,
    hint: "This Hook uses a reducer function.",
    overallExplanation: "useReducer is useful when state logic becomes complicated.",
  },
  {
    question: "Which lifecycle behavior is replaced by useEffect with an empty dependency array?",
    answers: [
      {
        answer: "render",
        explanation: "Rendering still happens automatically.",
      },
      {
        answer: "componentWillUnmount only",
        explanation: "Cleanup functions handle unmounting.",
      },
      {
        answer: "componentDidMount",
        explanation: "useEffect with [] runs once after mounting.",
      },
      {
        answer: "constructor",
        explanation: "Constructors are part of class components.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about initial rendering.",
    overallExplanation:
      "useEffect with an empty dependency array behaves similarly to componentDidMount.",
  },
  {
    question: "What is the main advantage of Hooks over class components?",
    answers: [
      {
        answer: "Hooks eliminate HTML",
        explanation: "Hooks do not affect HTML usage.",
      },
      {
        answer: "Hooks replace JavaScript entirely",
        explanation: "Hooks are part of JavaScript React code.",
      },
      {
        answer: "Hooks prevent all runtime errors",
        explanation: "Runtime errors can still occur.",
      },
      {
        answer: "Hooks make code cleaner and reusable",
        explanation: "Hooks simplify logic and reduce boilerplate.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about readability and maintainability.",
    overallExplanation: "Hooks simplify React development and encourage reusable logic.",
  },
  {
    question: "When does a React component enter the unmounting phase?",
    answers: [
      {
        answer: "When the component is removed from the DOM",
        explanation: "Unmounting occurs when the component disappears.",
      },
      {
        answer: "When state changes",
        explanation: "That is the updating phase.",
      },
      {
        answer: "When the component is first rendered",
        explanation: "That is the mounting phase.",
      },
      {
        answer: "When JavaScript stops running",
        explanation: "Unmounting is unrelated to stopping JS.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about removing components from the UI.",
    overallExplanation: "Unmounting occurs when a component is removed from the screen or DOM.",
  },
  {
    question: "What does useContext primarily provide?",
    answers: [
      {
        answer: "Automatic database storage",
        explanation: "useContext does not store database data automatically.",
      },
      {
        answer: "Shared access to global-like data",
        explanation: "useContext allows multiple components to access shared values.",
      },
      {
        answer: "Automatic API fetching",
        explanation: "API fetching is commonly handled with useEffect.",
      },
      {
        answer: "Browser routing",
        explanation: "Routing is handled by libraries like React Router or Next.js.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about themes and authentication.",
    overallExplanation: "useContext is used to access shared application-wide data.",
  },
  {
    question: "Which of the following can trigger a React re-render?",
    answers: [
      {
        answer: "Editing CSS files outside React",
        explanation: "CSS file edits are unrelated to component rendering logic.",
      },
      {
        answer: "Changing a local variable only",
        explanation: "Local variable changes are not tracked by React.",
      },
      {
        answer: "Updating state",
        explanation: "State updates trigger re-rendering.",
      },
      {
        answer: "Changing comments in JSX",
        explanation: "Comments do not affect rendering.",
      },
    ],
    correctAnswer: 2,
    hint: "React tracks managed data changes.",
    overallExplanation: "React re-renders components when state or props change.",
  },
  {
    question: "Why is dependency management important in useEffect?",
    answers: [
      {
        answer: "To automatically optimize CSS",
        explanation: "CSS optimization is unrelated.",
      },
      {
        answer: "To prevent HTML from rendering",
        explanation: "Dependency arrays do not stop rendering entirely.",
      },
      {
        answer: "To disable React state",
        explanation: "Dependency arrays do not disable state.",
      },
      {
        answer: "To avoid unnecessary renders and infinite loops",
        explanation: "Proper dependency arrays improve performance and prevent bugs.",
      },
    ],
    correctAnswer: 3,
    hint: "Improper dependencies often create loops.",
    overallExplanation:
      "Dependency arrays control effect execution and prevent performance or logic issues.",
  },
];
