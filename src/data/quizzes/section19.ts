import { Question } from "../../components/ui/Quiz";

export const section19Quiz: Question[] = [
  {
    question: "What is software architecture?",
    answers: [
      {
        answer: "The high-level structure and organization of software systems",
        explanation:
          "Software architecture defines how components interact and how systems are organized.",
      },
      {
        answer: "The process of writing CSS styles only",
        explanation: "Software architecture is broader than frontend styling.",
      },
      {
        answer: "A database management system",
        explanation: "Databases are only one part of software systems.",
      },
      {
        answer: "A JavaScript framework",
        explanation: "Software architecture is not a framework.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about overall system design and structure.",
    overallExplanation:
      "Software architecture defines the high-level design, organization, and interactions within software systems.",
  },
  {
    question: "What is the main characteristic of a monolithic architecture?",
    answers: [
      {
        answer: "Applications are split into many independent services",
        explanation: "That describes microservices architecture.",
      },
      {
        answer: "All components exist inside one unified application",
        explanation:
          "Monolithic applications combine all functionality into a single deployment unit.",
      },
      {
        answer: "Every service has its own cloud provider",
        explanation: "Cloud providers are unrelated to monolith structure.",
      },
      {
        answer: "Applications do not use databases",
        explanation: "Monoliths commonly use databases.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about a single codebase and deployment unit.",
    overallExplanation:
      "Monolithic architecture combines all application components into one large application.",
  },
  {
    question: "Which is an advantage of monolithic architecture?",
    answers: [
      {
        answer: "Independent scaling of every component",
        explanation: "Monoliths scale as one unit.",
      },
      {
        answer: "Complete fault isolation",
        explanation: "Failures can affect the entire application.",
      },
      {
        answer: "Simpler initial development and deployment",
        explanation: "Monoliths are often easier for smaller projects.",
      },
      {
        answer: "Automatic microservice orchestration",
        explanation: "Monoliths do not use orchestration in the same way.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about beginner-friendly system design.",
    overallExplanation: "Monolithic systems are simpler to build and deploy initially.",
  },
  {
    question: "What is a microservices architecture?",
    answers: [
      {
        answer: "A single large application",
        explanation: "That describes monolithic architecture.",
      },
      {
        answer: "A database replication strategy",
        explanation: "Microservices are not database replication methods.",
      },
      {
        answer: "A frontend-only architecture",
        explanation: "Microservices involve backend services primarily.",
      },
      {
        answer: "An architecture where applications are split into small independent services",
        explanation: "Microservices divide systems into smaller focused services.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about independent services.",
    overallExplanation:
      "Microservices architecture breaks applications into smaller independently deployable services.",
  },
  {
    question: "Which is a major advantage of microservices?",
    answers: [
      {
        answer: "Independent scaling of services",
        explanation: "Each service can scale separately based on demand.",
      },
      {
        answer: "Every service must use the same technology stack",
        explanation: "Microservices allow technology flexibility.",
      },
      {
        answer: "Simpler debugging across the entire system",
        explanation: "Distributed systems can be harder to debug.",
      },
      {
        answer: "Zero network communication",
        explanation: "Microservices communicate over networks.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about scalability flexibility.",
    overallExplanation:
      "Microservices improve scalability by allowing independent service scaling.",
  },
  {
    question: "What is a disadvantage of microservices architecture?",
    answers: [
      {
        answer: "It completely removes scalability",
        explanation: "Microservices improve scalability.",
      },
      {
        answer: "Increased complexity due to distributed systems",
        explanation: "Managing many services introduces complexity.",
      },
      {
        answer: "Applications cannot use APIs",
        explanation: "APIs are heavily used in microservices.",
      },
      {
        answer: "No support for cloud environments",
        explanation: "Microservices work well in cloud systems.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about managing many separate services.",
    overallExplanation: "Microservices increase operational and architectural complexity.",
  },
  {
    question: "What is layered architecture?",
    answers: [
      {
        answer: "A cloud hosting provider",
        explanation: "Layered architecture is not a hosting platform.",
      },
      {
        answer: "A type of image rendering technique",
        explanation: "Layered architecture relates to software organization.",
      },
      {
        answer: "An architecture organizing systems into layers with specific responsibilities",
        explanation: "Layered architecture separates systems into logical layers.",
      },
      {
        answer: "A database indexing method",
        explanation: "It is unrelated to database indexing.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about separation of responsibilities.",
    overallExplanation:
      "Layered architecture organizes systems into layers such as presentation, business, and data access.",
  },
  {
    question: "Which layer in layered architecture handles business rules and workflows?",
    answers: [
      {
        answer: "Presentation Layer",
        explanation: "The presentation layer handles user interfaces.",
      },
      {
        answer: "Data Access Layer",
        explanation: "The data access layer communicates with databases.",
      },
      {
        answer: "Network Layer",
        explanation: "Network layers are not part of typical layered application architecture.",
      },
      {
        answer: "Business Logic Layer",
        explanation: "This layer contains application logic and rules.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about application rules and calculations.",
    overallExplanation:
      "The business logic layer contains workflows, validation, and application rules.",
  },
  {
    question: "What is client-server architecture?",
    answers: [
      {
        answer: "An architecture where clients and servers have separate responsibilities",
        explanation: "Clients handle interfaces while servers handle logic and data.",
      },
      {
        answer: "An architecture without databases",
        explanation: "Client-server systems commonly use databases.",
      },
      {
        answer: "A CSS framework",
        explanation: "Client-server architecture is not a frontend framework.",
      },
      {
        answer: "A type of virtualization",
        explanation: "It is unrelated to virtualization.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about browsers communicating with servers.",
    overallExplanation:
      "Client-server architecture separates frontend clients from backend servers.",
  },
  {
    question: "What is an event in event-driven architecture?",
    answers: [
      {
        answer: "A database schema",
        explanation: "Events are system occurrences.",
      },
      {
        answer: "A significant occurrence or action in the system",
        explanation: "Events trigger actions in event-driven systems.",
      },
      {
        answer: "A CSS animation",
        explanation: "Events in architecture are broader than UI animations.",
      },
      {
        answer: "A type of cloud provider",
        explanation: "Events are unrelated to providers.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about actions like user registration or payment completion.",
    overallExplanation:
      "Events represent important actions or occurrences that trigger system responses.",
  },
  {
    question: "Which is an advantage of event-driven architecture?",
    answers: [
      {
        answer: "Applications become monolithic automatically",
        explanation: "Event-driven systems are often distributed.",
      },
      {
        answer: "No need for networking",
        explanation: "Distributed event systems rely on networking.",
      },
      {
        answer: "Loose coupling between services",
        explanation: "Services communicate indirectly through events.",
      },
      {
        answer: "No debugging complexity",
        explanation: "Event-driven systems can be difficult to debug.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about indirect communication.",
    overallExplanation:
      "Event-driven architecture improves flexibility and scalability through loose coupling.",
  },
  {
    question: "What does REST stand for?",
    answers: [
      {
        answer: "Remote Execution System Technology",
        explanation: "That is not the meaning of REST.",
      },
      {
        answer: "Resource Execution Service Type",
        explanation: "This is not the REST definition.",
      },
      {
        answer: "Reliable Event Streaming Technology",
        explanation: "REST is unrelated to streaming technologies.",
      },
      {
        answer: "Representational State Transfer",
        explanation: "REST is a widely used web architecture style.",
      },
    ],
    correctAnswer: 3,
    hint: "It is commonly used for web APIs.",
    overallExplanation: "REST is a stateless architecture style for web communication and APIs.",
  },
  {
    question: "What does stateless mean in REST architecture?",
    answers: [
      {
        answer: "Each request contains all necessary information",
        explanation: "Stateless systems do not rely on previous requests.",
      },
      {
        answer: "Servers store all client session data permanently",
        explanation: "Stateless systems avoid storing client session state.",
      },
      {
        answer: "REST APIs cannot use databases",
        explanation: "REST APIs commonly use databases.",
      },
      {
        answer: "Requests never use authentication",
        explanation: "Stateless APIs can still authenticate requests.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about self-contained requests.",
    overallExplanation:
      "Stateless systems require every request to contain the necessary context and information.",
  },
  {
    question: "What does MVC stand for?",
    answers: [
      {
        answer: "Main-View-Component",
        explanation: "That is not the MVC meaning.",
      },
      {
        answer: "Model-View-Controller",
        explanation: "MVC separates applications into models, views, and controllers.",
      },
      {
        answer: "Managed Virtual Container",
        explanation: "MVC is unrelated to containers.",
      },
      {
        answer: "Multiple Variable Controller",
        explanation: "This is not the MVC definition.",
      },
    ],
    correctAnswer: 1,
    hint: "It separates concerns into three major parts.",
    overallExplanation:
      "MVC is a software design architecture separating data, UI, and request handling.",
  },
  {
    question: "What is the responsibility of the Controller in MVC?",
    answers: [
      {
        answer: "Managing database servers directly",
        explanation: "Controllers coordinate requests and application flow.",
      },
      {
        answer: "Rendering hardware graphics",
        explanation: "Controllers are unrelated to hardware rendering.",
      },
      {
        answer: "Handling user requests and coordinating between model and view",
        explanation: "Controllers manage request flow.",
      },
      {
        answer: "Providing operating system services",
        explanation: "MVC controllers are application-level components.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about request handling and coordination.",
    overallExplanation:
      "Controllers process user input and coordinate interactions between models and views.",
  },
  {
    question: "What is an API Gateway commonly used for in microservices?",
    answers: [
      {
        answer: "Creating physical hardware servers",
        explanation: "API gateways are software components.",
      },
      {
        answer: "Replacing databases entirely",
        explanation: "API gateways do not replace databases.",
      },
      {
        answer: "Compiling frontend CSS files",
        explanation: "API gateways are unrelated to CSS compilation.",
      },
      {
        answer: "Centralized request routing and management",
        explanation: "API gateways handle routing, authentication, and logging.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about a centralized entry point.",
    overallExplanation:
      "API gateways centralize traffic routing, security, and request management in distributed systems.",
  },
  {
    question: "What is synchronous communication?",
    answers: [
      {
        answer: "Communication where an immediate response is expected",
        explanation: "Synchronous systems wait for responses before continuing.",
      },
      {
        answer: "Communication without any responses",
        explanation: "That is closer to asynchronous behavior.",
      },
      {
        answer: "Communication only through databases",
        explanation: "Communication can happen through APIs and other systems.",
      },
      {
        answer: "Communication limited to frontend applications",
        explanation: "Synchronous communication applies broadly.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about immediate request-response workflows.",
    overallExplanation:
      "Synchronous communication waits for immediate responses before continuing execution.",
  },
  {
    question:
      "Which technology is commonly used for asynchronous communication in event-driven systems?",
    answers: [
      {
        answer: "HTML",
        explanation: "HTML is a markup language.",
      },
      {
        answer: "RabbitMQ",
        explanation: "RabbitMQ is a message queue system for asynchronous communication.",
      },
      {
        answer: "CSS",
        explanation: "CSS handles styling.",
      },
      {
        answer: "Photoshop",
        explanation: "Photoshop is unrelated to messaging systems.",
      },
    ],
    correctAnswer: 1,
    hint: "It is a message queue technology.",
    overallExplanation:
      "Message queues like RabbitMQ support asynchronous communication between services.",
  },
  {
    question: "What is fault tolerance in software architecture?",
    answers: [
      {
        answer: "Removing all network communication",
        explanation: "Distributed systems still require networking.",
      },
      {
        answer: "Preventing all software bugs permanently",
        explanation: "Fault tolerance minimizes failure impact but cannot eliminate bugs.",
      },
      {
        answer: "The ability to continue operating even when some components fail",
        explanation: "Fault-tolerant systems remain functional despite failures.",
      },
      {
        answer: "Eliminating databases from applications",
        explanation: "Fault tolerance is unrelated to database removal.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about resilience and reliability.",
    overallExplanation:
      "Fault tolerance allows systems to continue functioning during partial failures.",
  },
  {
    question: "When is microservices architecture usually most appropriate?",
    answers: [
      {
        answer: "When applications never use APIs",
        explanation: "APIs are essential in microservices systems.",
      },
      {
        answer: "Only for small beginner projects",
        explanation: "Monoliths are often better for small projects.",
      },
      {
        answer: "When no scalability is required",
        explanation: "Microservices are often chosen for scalability.",
      },
      {
        answer: "For large systems requiring scalability and independent teams",
        explanation: "Microservices are ideal for large complex systems.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about scalability and independent service ownership.",
    overallExplanation:
      "Microservices are best suited for large, scalable, and distributed applications.",
  },
];
