import { Question } from "../../components/ui/Quiz";

export const section8Quiz: Question[] = [
  {
    question: "What does REST stand for?",
    answers: [
      {
        answer: "Representational State Transfer",
        explanation: "REST is an architectural style for designing web APIs.",
      },
      {
        answer: "Remote Execution Standard Transfer",
        explanation: "This is not the correct meaning of REST.",
      },
      {
        answer: "Resource Exchange Service Technology",
        explanation: "REST does not stand for this phrase.",
      },
      {
        answer: "Response State Tracking",
        explanation: "REST is unrelated to response tracking.",
      },
    ],
    correctAnswer: 0,
    hint: "It is a popular API architectural style.",
    overallExplanation: "REST defines principles for scalable and maintainable web APIs.",
  },
  {
    question: "What is the main purpose of a REST API?",
    answers: [
      {
        answer: "To style web pages",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To enable communication between systems",
        explanation: "APIs allow applications to exchange data and functionality.",
      },
      {
        answer: "To replace databases",
        explanation: "APIs interact with databases but do not replace them.",
      },
      {
        answer: "To compile JavaScript",
        explanation: "Compilation is unrelated to REST APIs.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about frontend and backend communication.",
    overallExplanation: "REST APIs allow software systems to communicate efficiently.",
  },
  {
    question: "What does statelessness mean in REST APIs?",
    answers: [
      {
        answer: "The server stores all previous requests permanently",
        explanation: "Stateless systems avoid relying on previous requests.",
      },
      {
        answer: "The client stores all database records",
        explanation: "Databases remain server-side.",
      },
      {
        answer: "Each request contains all required information",
        explanation: "The server should not depend on stored session state.",
      },
      {
        answer: "REST APIs cannot use authentication",
        explanation: "Authentication information is usually included in every request.",
      },
    ],
    correctAnswer: 2,
    hint: "The server should not remember earlier requests.",
    overallExplanation: "Statelessness improves scalability and simplifies architecture.",
  },
  {
    question: "Which HTTP method is primarily used to retrieve resources?",
    answers: [
      {
        answer: "POST",
        explanation: "POST creates resources.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE removes resources.",
      },
      {
        answer: "PATCH",
        explanation: "PATCH partially updates resources.",
      },
      {
        answer: "GET",
        explanation: "GET requests retrieve resources from servers.",
      },
    ],
    correctAnswer: 3,
    hint: "This method is commonly used when loading data.",
    overallExplanation: "GET is the standard method for retrieving data in REST APIs.",
  },
  {
    question: "Which HTTP method is commonly used to create new resources?",
    answers: [
      {
        answer: "POST",
        explanation: "POST sends new data to the server.",
      },
      {
        answer: "GET",
        explanation: "GET only retrieves data.",
      },
      {
        answer: "PUT",
        explanation: "PUT replaces existing resources.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE removes resources.",
      },
    ],
    correctAnswer: 0,
    hint: "This method often includes request body data.",
    overallExplanation: "POST requests create resources in RESTful systems.",
  },
  {
    question: "What is the difference between PUT and PATCH?",
    answers: [
      {
        answer: "PUT retrieves data while PATCH deletes data",
        explanation: "Both methods update resources.",
      },
      {
        answer: "PUT updates the full resource while PATCH updates part of it",
        explanation: "PUT replaces the resource, PATCH modifies selected fields.",
      },
      {
        answer: "PATCH only works with databases",
        explanation: "PATCH works at the API level.",
      },
      {
        answer: "PUT cannot send JSON data",
        explanation: "PUT commonly uses JSON.",
      },
    ],
    correctAnswer: 1,
    hint: "One replaces everything, the other only modifies parts.",
    overallExplanation: "PUT and PATCH differ in how much of the resource they update.",
  },
  {
    question: "Which URL design follows REST best practices?",
    answers: [
      {
        answer: "/getUsers",
        explanation: "REST prefers nouns over verbs.",
      },
      {
        answer: "/fetchProducts",
        explanation: "Verbs should generally be avoided.",
      },
      {
        answer: "/users",
        explanation: "RESTful URLs should represent resources.",
      },
      {
        answer: "/createOrder",
        explanation: "HTTP methods define actions.",
      },
    ],
    correctAnswer: 2,
    hint: "REST URLs should represent resources.",
    overallExplanation: "RESTful APIs use noun-based resource-oriented URLs.",
  },
  {
    question: "What is a resource in REST APIs?",
    answers: [
      {
        answer: "A CSS framework",
        explanation: "Resources are backend entities.",
      },
      {
        answer: "A server operating system",
        explanation: "Resources are data entities.",
      },
      {
        answer: "A browser extension",
        explanation: "REST resources are not browser plugins.",
      },
      {
        answer: "An object or entity exposed by the API",
        explanation: "Examples include users, products, and orders.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about users or products.",
    overallExplanation: "REST APIs organize functionality around resources.",
  },
  {
    question: "What does HTTP status code 200 mean?",
    answers: [
      {
        answer: "Request successful",
        explanation: "200 indicates successful processing.",
      },
      {
        answer: "Resource created",
        explanation: "201 indicates resource creation.",
      },
      {
        answer: "Unauthorized access",
        explanation: "401 means Unauthorized.",
      },
      {
        answer: "Server error",
        explanation: "500 indicates server errors.",
      },
    ],
    correctAnswer: 0,
    hint: "This is the standard success status code.",
    overallExplanation: "HTTP 200 indicates a successful request.",
  },
  {
    question: "Which status code indicates successful resource creation?",
    answers: [
      {
        answer: "200",
        explanation: "200 is general success.",
      },
      {
        answer: "201",
        explanation: "201 means the resource was created successfully.",
      },
      {
        answer: "404",
        explanation: "404 means Not Found.",
      },
      {
        answer: "500",
        explanation: "500 means Internal Server Error.",
      },
    ],
    correctAnswer: 1,
    hint: "POST requests commonly return this code.",
    overallExplanation: "201 Created is used after successful resource creation.",
  },
  {
    question: "What does HTTP status code 404 represent?",
    answers: [
      {
        answer: "Success",
        explanation: "200 indicates success.",
      },
      {
        answer: "Unauthorized",
        explanation: "401 indicates Unauthorized.",
      },
      {
        answer: "Resource not found",
        explanation: "The requested endpoint or resource does not exist.",
      },
      {
        answer: "Server overload",
        explanation: "500-series codes indicate server issues.",
      },
    ],
    correctAnswer: 2,
    hint: "This occurs when a URL does not exist.",
    overallExplanation: "404 responses indicate missing resources.",
  },
  {
    question: "What is JSON commonly used for in REST APIs?",
    answers: [
      {
        answer: "Styling webpages",
        explanation: "CSS handles styling.",
      },
      {
        answer: "Managing databases directly",
        explanation: "Databases use separate technologies.",
      },
      {
        answer: "Compiling TypeScript",
        explanation: "JSON is unrelated to compilation.",
      },
      {
        answer: "Data exchange between systems",
        explanation: "JSON is the most common API data format.",
      },
    ],
    correctAnswer: 3,
    hint: "REST APIs often return this format.",
    overallExplanation: "JSON is lightweight and easy for systems to process.",
  },
  {
    question: "What are route parameters used for?",
    answers: [
      {
        answer: "Dynamically identifying resources",
        explanation: "Route parameters represent resource identifiers.",
      },
      {
        answer: "Styling URLs",
        explanation: "Styling is unrelated to routing.",
      },
      {
        answer: "Encrypting API requests",
        explanation: "Encryption uses HTTPS.",
      },
      {
        answer: "Replacing query parameters completely",
        explanation: "Query parameters and route parameters serve different purposes.",
      },
    ],
    correctAnswer: 0,
    hint: "Examples include /users/5.",
    overallExplanation: "Route parameters allow APIs to access specific resources.",
  },
  {
    question: "What are query parameters commonly used for?",
    answers: [
      {
        answer: "Replacing HTTP methods",
        explanation: "HTTP methods define request actions.",
      },
      {
        answer: "Filtering and searching data",
        explanation: "Query parameters help customize requests.",
      },
      {
        answer: "Creating server-side sessions",
        explanation: "Sessions are unrelated.",
      },
      {
        answer: "Compiling APIs",
        explanation: "APIs are not compiled this way.",
      },
    ],
    correctAnswer: 1,
    hint: "Examples include ?category=phones.",
    overallExplanation: "Query parameters support filtering, searching, and sorting.",
  },
  {
    question: "What is pagination in REST APIs?",
    answers: [
      {
        answer: "Deleting old resources",
        explanation: "Pagination does not remove resources.",
      },
      {
        answer: "Encrypting requests",
        explanation: "HTTPS handles encryption.",
      },
      {
        answer: "Splitting large datasets into smaller chunks",
        explanation: "Pagination improves performance and usability.",
      },
      {
        answer: "Styling API responses",
        explanation: "Pagination affects data organization.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about page and limit values.",
    overallExplanation: "Pagination improves efficiency when handling large datasets.",
  },
  {
    question: "What is idempotency in REST APIs?",
    answers: [
      {
        answer: "Requests always return HTML",
        explanation: "REST APIs usually return JSON.",
      },
      {
        answer: "Servers permanently store request history",
        explanation: "REST emphasizes statelessness.",
      },
      {
        answer: "Requests require authentication",
        explanation: "Authentication is unrelated.",
      },
      {
        answer: "Repeated identical requests produce the same result",
        explanation: "Idempotent methods can safely repeat operations.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about safe repeated operations.",
    overallExplanation: "Idempotent methods help maintain predictable API behavior.",
  },
  {
    question: "Which HTTP method is generally NOT idempotent?",
    answers: [
      {
        answer: "POST",
        explanation: "Repeated POST requests may create multiple resources.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE is generally idempotent.",
      },
      {
        answer: "GET",
        explanation: "GET is idempotent.",
      },
      {
        answer: "PUT",
        explanation: "PUT is generally idempotent.",
      },
    ],
    correctAnswer: 0,
    hint: "Repeated requests may create duplicate data.",
    overallExplanation: "POST is typically non-idempotent because it creates resources.",
  },
  {
    question: "Why is API versioning important?",
    answers: [
      {
        answer: "It improves CSS rendering",
        explanation: "API versioning is unrelated to CSS.",
      },
      {
        answer: "It maintains compatibility with older clients",
        explanation: "Versioning prevents breaking existing applications.",
      },
      {
        answer: "It replaces authentication systems",
        explanation: "Authentication is separate.",
      },
      {
        answer: "It automatically scales servers",
        explanation: "Scaling requires infrastructure support.",
      },
    ],
    correctAnswer: 1,
    hint: "Older apps may still rely on previous API behavior.",
    overallExplanation: "Versioning allows APIs to evolve safely.",
  },
  {
    question: "What is authentication in REST APIs?",
    answers: [
      {
        answer: "Encrypting all API traffic",
        explanation: "HTTPS handles encryption.",
      },
      {
        answer: "Determining user permissions",
        explanation: "That is authorization.",
      },
      {
        answer: "Verifying user identity",
        explanation: "Authentication confirms who the user is.",
      },
      {
        answer: "Improving API speed",
        explanation: "Authentication does not directly improve performance.",
      },
    ],
    correctAnswer: 2,
    hint: "Login systems depend on this concept.",
    overallExplanation: "Authentication verifies identities before granting access.",
  },
  {
    question: "Which statement best describes a well-designed REST API?",
    answers: [
      {
        answer: "It stores all session data permanently on the server",
        explanation: "REST APIs are stateless.",
      },
      {
        answer: "It uses verbs in every endpoint",
        explanation: "REST prefers nouns over verbs.",
      },
      {
        answer: "It ignores HTTP status codes",
        explanation: "Status codes are essential for communication.",
      },
      {
        answer: "It uses consistent resource-oriented URLs and proper HTTP methods",
        explanation: "Good REST APIs follow predictable standards.",
      },
    ],
    correctAnswer: 3,
    hint: "Consistency and scalability are key principles.",
    overallExplanation: "Good REST APIs improve maintainability, usability, and scalability.",
  },
];
