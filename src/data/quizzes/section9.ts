import { Question } from "../../components/ui/Quiz";

export const section9Quiz: Question[] = [
  {
    question: "What does MVC stand for?",
    answers: [
      {
        answer: "Model-View-Controller",
        explanation:
          "MVC is a software architecture pattern that separates responsibilities into three layers.",
      },
      {
        answer: "Module-View-Component",
        explanation: "MVC does not stand for this.",
      },
      {
        answer: "Main-Variable-Control",
        explanation: "These are not MVC components.",
      },
      {
        answer: "Method-View-Class",
        explanation: "MVC is unrelated to this phrase.",
      },
    ],
    correctAnswer: 0,
    hint: "It separates applications into three major layers.",
    overallExplanation: "MVC improves application organization through separation of concerns.",
  },
  {
    question: "What is the main purpose of MVC architecture?",
    answers: [
      {
        answer: "To style webpages",
        explanation: "Styling is mainly handled by CSS.",
      },
      {
        answer: "To separate application responsibilities",
        explanation: "MVC organizes code into distinct layers.",
      },
      {
        answer: "To replace databases",
        explanation: "MVC works with databases but does not replace them.",
      },
      {
        answer: "To eliminate APIs",
        explanation: "MVC is commonly used in API development.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about organization and maintainability.",
    overallExplanation: "MVC improves maintainability, scalability, and code organization.",
  },
  {
    question: "Which MVC layer handles business logic and data?",
    answers: [
      {
        answer: "View",
        explanation: "Views handle presentation.",
      },
      {
        answer: "Controller",
        explanation: "Controllers coordinate application flow.",
      },
      {
        answer: "Model",
        explanation: "Models manage data and business rules.",
      },
      {
        answer: "Router",
        explanation: "Routing is separate from MVC layers.",
      },
    ],
    correctAnswer: 2,
    hint: "This layer interacts with databases.",
    overallExplanation: "The Model layer handles application data and business logic.",
  },
  {
    question: "What is the primary responsibility of the View layer?",
    answers: [
      {
        answer: "Database management",
        explanation: "Databases are managed through models.",
      },
      {
        answer: "Storing API secrets",
        explanation: "Secrets should use environment variables.",
      },
      {
        answer: "Handling authentication",
        explanation: "Authentication is usually handled by controllers or middleware.",
      },
      {
        answer: "Presenting information to users",
        explanation: "Views handle presentation and output.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about user-facing output.",
    overallExplanation: "The View layer is responsible for displaying data.",
  },
  {
    question: "What is the role of the Controller layer?",
    answers: [
      {
        answer: "Handling requests and coordinating logic",
        explanation: "Controllers connect requests, models, and responses.",
      },
      {
        answer: "Styling HTML pages",
        explanation: "CSS handles styling.",
      },
      {
        answer: "Directly storing database records",
        explanation: "Models handle database interactions.",
      },
      {
        answer: "Replacing frontend frameworks",
        explanation: "MVC does not replace frontend technologies.",
      },
    ],
    correctAnswer: 0,
    hint: "This layer acts as the middleman.",
    overallExplanation: "Controllers manage application flow between models and views.",
  },
  {
    question: "What does separation of concerns mean in MVC?",
    answers: [
      {
        answer: "All logic is placed inside one file",
        explanation: "MVC avoids this approach.",
      },
      {
        answer: "Different parts of the application handle different responsibilities",
        explanation: "MVC separates logic into specialized layers.",
      },
      {
        answer: "Frontend and backend must use different programming languages",
        explanation: "MVC is unrelated to language choice.",
      },
      {
        answer: "Applications cannot use databases",
        explanation: "MVC commonly interacts with databases.",
      },
    ],
    correctAnswer: 1,
    hint: "Each layer has a specific responsibility.",
    overallExplanation: "Separation of concerns improves maintainability and scalability.",
  },
  {
    question: "Which layer usually communicates directly with the database?",
    answers: [
      {
        answer: "View",
        explanation: "Views focus on presentation.",
      },
      {
        answer: "Controller",
        explanation: "Controllers coordinate requests.",
      },
      {
        answer: "Model",
        explanation: "Models manage data operations.",
      },
      {
        answer: "Middleware",
        explanation: "Middleware processes requests and responses.",
      },
    ],
    correctAnswer: 2,
    hint: "This layer handles data storage and retrieval.",
    overallExplanation: "Models are responsible for database interactions.",
  },
  {
    question: "Which statement best describes a View in modern APIs?",
    answers: [
      {
        answer: "Views are always HTML templates",
        explanation: "APIs often use JSON responses as views.",
      },
      {
        answer: "Views should contain business logic",
        explanation: "Business logic should remain outside views.",
      },
      {
        answer: "Views manage database queries",
        explanation: "Database queries belong in models.",
      },
      {
        answer: "JSON responses can act as views",
        explanation: "API responses often represent the presentation layer.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about API response data.",
    overallExplanation: "Modern backend APIs commonly use JSON as the output layer.",
  },
  {
    question: "Why is MVC useful in large applications?",
    answers: [
      {
        answer: "It improves organization and maintainability",
        explanation: "MVC structures large applications effectively.",
      },
      {
        answer: "It eliminates the need for testing",
        explanation: "Testing is still essential.",
      },
      {
        answer: "It automatically creates user interfaces",
        explanation: "UIs still require development.",
      },
      {
        answer: "It removes the need for APIs",
        explanation: "MVC and APIs commonly work together.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about scalability and teamwork.",
    overallExplanation: "MVC helps manage complexity in large systems.",
  },
  {
    question: "What is a common MVC folder structure component?",
    answers: [
      {
        answer: "wallpapers/",
        explanation: "This is unrelated to MVC.",
      },
      {
        answer: "controllers/",
        explanation: "Controllers are a core MVC folder.",
      },
      {
        answer: "drivers/",
        explanation: "Drivers are not standard MVC folders.",
      },
      {
        answer: "graphics/",
        explanation: "Graphics are unrelated to MVC architecture.",
      },
    ],
    correctAnswer: 1,
    hint: "This folder handles request coordination logic.",
    overallExplanation: "MVC applications organize responsibilities into dedicated folders.",
  },
  {
    question: "What is the purpose of routes in MVC applications?",
    answers: [
      {
        answer: "To permanently store sessions",
        explanation: "Sessions are unrelated to routing.",
      },
      {
        answer: "To style HTML pages",
        explanation: "Styling is handled by CSS.",
      },
      {
        answer: "To connect URLs to controllers",
        explanation: "Routes determine which controller handles requests.",
      },
      {
        answer: "To compile JavaScript",
        explanation: "Compilation is separate.",
      },
    ],
    correctAnswer: 2,
    hint: "Routes determine request destinations.",
    overallExplanation: "Routes map incoming requests to controller logic.",
  },
  {
    question: "Which example best represents a Model responsibility?",
    answers: [
      {
        answer: "Displaying HTML pages",
        explanation: "Views display information.",
      },
      {
        answer: "Handling CSS styling",
        explanation: "Styling is unrelated to models.",
      },
      {
        answer: "Managing browser animations",
        explanation: "Animations belong to frontend logic.",
      },
      {
        answer: "Retrieving users from a database",
        explanation: "Models handle data operations.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about data retrieval and storage.",
    overallExplanation: "Models handle data management and business logic.",
  },
  {
    question: "What is a thin controller?",
    answers: [
      {
        answer: "A controller that only coordinates application flow",
        explanation: "Thin controllers delegate business logic elsewhere.",
      },
      {
        answer: "A controller without routes",
        explanation: "Routes are still required.",
      },
      {
        answer: "A controller that directly manages databases",
        explanation: "Models should handle database operations.",
      },
      {
        answer: "A controller that contains all application logic",
        explanation: "That describes a fat controller.",
      },
    ],
    correctAnswer: 0,
    hint: "Good MVC practice keeps controllers lightweight.",
    overallExplanation: "Thin controllers improve maintainability and scalability.",
  },
  {
    question: "What is a fat controller?",
    answers: [
      {
        answer: "A controller that contains only routes",
        explanation: "Routes alone do not make controllers fat.",
      },
      {
        answer: "A controller with excessive business logic",
        explanation: "Fat controllers reduce maintainability.",
      },
      {
        answer: "A frontend UI component",
        explanation: "Controllers are backend concepts.",
      },
      {
        answer: "A database replication tool",
        explanation: "This is unrelated to MVC.",
      },
    ],
    correctAnswer: 1,
    hint: "This is generally considered bad practice.",
    overallExplanation: "Fat controllers create tightly coupled and hard-to-maintain systems.",
  },
  {
    question: "What is the purpose of a services layer in advanced architectures?",
    answers: [
      {
        answer: "To style webpages",
        explanation: "Styling is unrelated.",
      },
      {
        answer: "To replace databases",
        explanation: "Services do not replace databases.",
      },
      {
        answer: "To separate business logic from controllers",
        explanation: "Services improve modularity and scalability.",
      },
      {
        answer: "To eliminate controllers",
        explanation: "Controllers are still required.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about reusable business logic.",
    overallExplanation: "Services help keep controllers lightweight and organized.",
  },
  {
    question: "What is one major advantage of MVC?",
    answers: [
      {
        answer: "Guaranteed bug-free applications",
        explanation: "No architecture can guarantee this.",
      },
      {
        answer: "Automatic UI generation",
        explanation: "MVC does not automatically generate interfaces.",
      },
      {
        answer: "Elimination of APIs",
        explanation: "MVC works well with APIs.",
      },
      {
        answer: "Better scalability and maintainability",
        explanation: "MVC organizes code into manageable layers.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about long-term project growth.",
    overallExplanation: "MVC helps applications scale while remaining organized.",
  },
  {
    question: "Which statement about Views is TRUE?",
    answers: [
      {
        answer: "Views focus on presentation and output",
        explanation: "Views display information to users.",
      },
      {
        answer: "Views should contain heavy database logic",
        explanation: "Database logic belongs in models.",
      },
      {
        answer: "Views replace controllers",
        explanation: "Controllers remain essential.",
      },
      {
        answer: "Views manage authentication tokens",
        explanation: "Authentication is not a View responsibility.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about user-facing information.",
    overallExplanation: "Views handle how data is presented.",
  },
  {
    question: "Why is modular architecture important in MVC?",
    answers: [
      {
        answer: "It removes the need for frontend development",
        explanation: "Frontend development is still necessary.",
      },
      {
        answer: "It improves organization and team collaboration",
        explanation: "Modular design supports scalable development.",
      },
      {
        answer: "It permanently stores session data",
        explanation: "Sessions are unrelated.",
      },
      {
        answer: "It automatically creates APIs",
        explanation: "APIs must still be developed.",
      },
    ],
    correctAnswer: 1,
    hint: "Large teams benefit from organized systems.",
    overallExplanation: "Modular design improves maintainability and scalability.",
  },
  {
    question: "Which sequence correctly represents a typical MVC request flow?",
    answers: [
      {
        answer: "View → Database → Controller",
        explanation: "Controllers usually handle requests first.",
      },
      {
        answer: "Database → View → Model",
        explanation: "MVC flow does not work this way.",
      },
      {
        answer: "Controller → Model → View",
        explanation: "Controllers coordinate data retrieval and responses.",
      },
      {
        answer: "Model → Controller → Database",
        explanation: "Controllers typically initiate model interactions.",
      },
    ],
    correctAnswer: 2,
    hint: "Controllers coordinate between layers.",
    overallExplanation:
      "Controllers process requests, models manage data, and views present output.",
  },
  {
    question: "Which statement best describes MVC architecture?",
    answers: [
      {
        answer: "A replacement for APIs",
        explanation: "MVC and APIs often work together.",
      },
      {
        answer: "A database management system",
        explanation: "MVC is an architectural pattern.",
      },
      {
        answer: "A frontend-only technology",
        explanation: "MVC is widely used in backend systems.",
      },
      {
        answer: "A design pattern that separates data, presentation, and request handling",
        explanation: "MVC divides responsibilities into organized layers.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about organized backend architecture.",
    overallExplanation:
      "MVC is one of the most common architectural patterns in software development.",
  },
];
