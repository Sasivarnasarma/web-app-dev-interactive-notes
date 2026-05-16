import { Question } from "../../components/ui/Quiz";

export const section1Quiz: Question[] = [
  {
    question: "What is the primary purpose of HTTP in web applications?",
    answers: [
      {
        answer: "To transfer data between clients and servers",
        explanation:
          "HTTP is the communication protocol used for exchanging data between clients and servers.",
      },
      {
        answer: "To design web page layouts",
        explanation: "HTML and CSS are mainly used for designing and styling layouts.",
      },
      {
        answer: "To store data permanently",
        explanation: "Databases are used for permanent data storage.",
      },
      {
        answer: "To compile JavaScript code",
        explanation: "JavaScript engines compile and execute JavaScript, not HTTP.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about how browsers communicate with web servers.",
    overallExplanation:
      "HTTP is the core protocol that enables communication between web clients and servers.",
  },
  {
    question: "Which HTTP method is mainly used to retrieve data from a server?",
    answers: [
      {
        answer: "POST",
        explanation: "POST is mainly used to create resources.",
      },
      {
        answer: "GET",
        explanation: "GET requests are designed to retrieve data.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE removes resources.",
      },
      {
        answer: "PATCH",
        explanation: "PATCH partially updates resources.",
      },
    ],
    correctAnswer: 1,
    hint: "This method should not normally change server data.",
    overallExplanation: "GET requests are intended for safely reading or retrieving information.",
  },
  {
    question: "What is the main difference between PUT and PATCH?",
    answers: [
      {
        answer: "PUT retrieves data while PATCH deletes data",
        explanation: "Neither PUT nor PATCH are for retrieval or deletion.",
      },
      {
        answer: "PUT partially updates while PATCH fully replaces",
        explanation: "The roles are reversed.",
      },
      {
        answer: "PUT fully replaces a resource while PATCH partially updates it",
        explanation:
          "PUT usually replaces the whole resource, while PATCH updates specific fields.",
      },
      {
        answer: "PUT is more secure than PATCH",
        explanation: "Security depends on implementation, not the method itself.",
      },
    ],
    correctAnswer: 2,
    hint: "One updates everything, the other updates only changes.",
    overallExplanation:
      "PUT is generally used for full replacement, while PATCH is for partial modifications.",
  },
  {
    question: "Which HTTP status code indicates that a resource was successfully created?",
    answers: [
      {
        answer: "200 OK",
        explanation: "200 means success but not specifically creation.",
      },
      {
        answer: "404 Not Found",
        explanation: "404 means the resource could not be found.",
      },
      {
        answer: "500 Internal Server Error",
        explanation: "500 indicates a server-side problem.",
      },
      {
        answer: "201 Created",
        explanation: "201 specifically indicates successful resource creation.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about the success code specifically related to creation.",
    overallExplanation:
      "201 Created is commonly returned after successfully creating new resources.",
  },
  {
    question: "What does the HTTP status code 404 mean?",
    answers: [
      {
        answer: "Resource not found",
        explanation: "404 indicates that the requested resource does not exist.",
      },
      {
        answer: "Unauthorized access",
        explanation: "Unauthorized access is usually 401.",
      },
      {
        answer: "Internal server problem",
        explanation: "Internal server problems are 500-series errors.",
      },
      {
        answer: "Successful request",
        explanation: "Successful requests use 2xx status codes.",
      },
    ],
    correctAnswer: 0,
    hint: "This error commonly appears when a webpage does not exist.",
    overallExplanation:
      "404 Not Found means the requested resource cannot be located on the server.",
  },
  {
    question: "What is the purpose of HTTP headers?",
    answers: [
      {
        answer: "To style web pages",
        explanation: "CSS styles web pages.",
      },
      {
        answer: "To provide metadata about requests and responses",
        explanation:
          "Headers contain information such as content type, authorization, and caching.",
      },
      {
        answer: "To store database records",
        explanation: "Databases store records.",
      },
      {
        answer: "To encrypt passwords automatically",
        explanation: "Encryption is handled separately.",
      },
    ],
    correctAnswer: 1,
    hint: "Headers describe additional information about communication.",
    overallExplanation:
      "HTTP headers carry metadata that helps clients and servers process requests correctly.",
  },
  {
    question: "Which header tells the server the format of the request body?",
    answers: [
      {
        answer: "Authorization",
        explanation: "Authorization carries authentication credentials.",
      },
      {
        answer: "Cache-Control",
        explanation: "Cache-Control manages caching behavior.",
      },
      {
        answer: "Content-Type",
        explanation: "Content-Type specifies the format of the data being sent.",
      },
      {
        answer: "User-Agent",
        explanation: "User-Agent identifies the client software.",
      },
    ],
    correctAnswer: 2,
    hint: "This header describes the data format.",
    overallExplanation: "Content-Type informs the server how to interpret the request payload.",
  },
  {
    question: "What is the main purpose of caching in web applications?",
    answers: [
      {
        answer: "To permanently store user passwords",
        explanation: "Passwords should never be stored in caches.",
      },
      {
        answer: "To increase network latency",
        explanation: "Caching reduces latency.",
      },
      {
        answer: "To disable HTTP requests",
        explanation: "HTTP requests still occur even with caching.",
      },
      {
        answer: "To improve performance and reduce server load",
        explanation: "Caching allows faster responses and reduces repeated processing.",
      },
    ],
    correctAnswer: 3,
    hint: "Caching helps websites load faster.",
    overallExplanation:
      "Caching improves speed and efficiency by temporarily storing reusable responses.",
  },
  {
    question: "What does the Cache-Control directive 'no-store' mean?",
    answers: [
      {
        answer: "The response must not be cached",
        explanation: "no-store prevents browsers and intermediaries from storing the response.",
      },
      {
        answer: "The response can be cached forever",
        explanation: "That is the opposite of no-store.",
      },
      {
        answer: "The cache expires after one hour",
        explanation: "max-age controls expiration.",
      },
      {
        answer: "Only images should be cached",
        explanation: "no-store applies to the entire response.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about sensitive information such as banking pages.",
    overallExplanation: "no-store is used for highly sensitive data that should never be cached.",
  },
  {
    question: "Why are cookies important in web applications?",
    answers: [
      {
        answer: "They make websites responsive on mobile devices",
        explanation: "Responsive design is handled with CSS and frontend techniques.",
      },
      {
        answer: "They help maintain user state between requests",
        explanation: "Cookies store small pieces of data that allow websites to remember users.",
      },
      {
        answer: "They permanently replace databases",
        explanation: "Cookies are temporary browser storage, not databases.",
      },
      {
        answer: "They encrypt all server traffic",
        explanation: "HTTPS/TLS handles encryption.",
      },
    ],
    correctAnswer: 1,
    hint: "HTTP is stateless, so something is needed to remember users.",
    overallExplanation: "Cookies help maintain sessions and user preferences across requests.",
  },
  {
    question: "What does the HttpOnly cookie flag do?",
    answers: [
      {
        answer: "Allows JavaScript full access to cookies",
        explanation: "HttpOnly prevents JavaScript access.",
      },
      {
        answer: "Deletes cookies automatically",
        explanation: "Cookie expiration controls deletion.",
      },
      {
        answer: "Prevents client-side JavaScript from accessing the cookie",
        explanation: "HttpOnly protects cookies from many XSS attacks.",
      },
      {
        answer: "Forces cookies to work only on mobile devices",
        explanation: "HttpOnly has nothing to do with devices.",
      },
    ],
    correctAnswer: 2,
    hint: "This flag improves security against browser-based attacks.",
    overallExplanation: "HttpOnly prevents JavaScript from reading sensitive cookies.",
  },
  {
    question: "What is the purpose of the Secure cookie flag?",
    answers: [
      {
        answer: "To allow cookies over HTTP only",
        explanation: "Secure requires HTTPS.",
      },
      {
        answer: "To encrypt cookies inside the browser database",
        explanation: "Secure only controls transmission.",
      },
      {
        answer: "To make cookies permanent",
        explanation: "Expiration settings determine persistence.",
      },
      {
        answer: "To send cookies only over HTTPS connections",
        explanation: "Secure prevents cookies from being transmitted over insecure connections.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about encrypted web connections.",
    overallExplanation: "The Secure flag ensures cookies are transmitted only over HTTPS.",
  },
  {
    question: "Why is HTTP considered stateless?",
    answers: [
      {
        answer: "Because each request is independent",
        explanation:
          "The server treats every request separately unless additional mechanisms are used.",
      },
      {
        answer: "Because it automatically remembers all previous requests",
        explanation: "Stateless means it does not remember previous requests.",
      },
      {
        answer: "Because it only works with cookies",
        explanation: "Cookies are optional mechanisms built on top of HTTP.",
      },
      {
        answer: "Because browsers cannot store data",
        explanation: "Browsers can store cookies, local storage, and cache.",
      },
    ],
    correctAnswer: 0,
    hint: "The server does not automatically remember previous interactions.",
    overallExplanation: "HTTP is stateless because every request is processed independently.",
  },
  {
    question: "Which HTTP method should generally NOT modify server data?",
    answers: [
      {
        answer: "POST",
        explanation: "POST commonly creates or modifies data.",
      },
      {
        answer: "GET",
        explanation: "GET should only retrieve data.",
      },
      {
        answer: "PUT",
        explanation: "PUT updates resources.",
      },
      {
        answer: "DELETE",
        explanation: "DELETE removes resources.",
      },
    ],
    correctAnswer: 1,
    hint: "This method is intended for safe retrieval operations.",
    overallExplanation: "GET requests should remain read-only and not cause side effects.",
  },
  {
    question: "What is the role of the Authorization header?",
    answers: [
      {
        answer: "To specify content formatting",
        explanation: "Content-Type specifies formatting.",
      },
      {
        answer: "To control browser caching",
        explanation: "Cache-Control manages caching.",
      },
      {
        answer: "To carry authentication credentials",
        explanation: "Authorization headers commonly carry tokens or credentials.",
      },
      {
        answer: "To define webpage styling",
        explanation: "CSS handles styling.",
      },
    ],
    correctAnswer: 2,
    hint: "This header is commonly used with JWT tokens.",
    overallExplanation: "Authorization headers help authenticate users and APIs securely.",
  },
  {
    question: "What is typically stored inside a cookie for authentication?",
    answers: [
      {
        answer: "Plain text passwords",
        explanation: "Passwords should never be stored in cookies.",
      },
      {
        answer: "Compiled JavaScript code",
        explanation: "Cookies are not used for code storage.",
      },
      {
        answer: "Entire databases",
        explanation: "Cookies are very small pieces of data.",
      },
      {
        answer: "Session IDs or authentication tokens",
        explanation: "Cookies usually store identifiers or tokens, not raw credentials.",
      },
    ],
    correctAnswer: 3,
    hint: "Sensitive credentials should not be stored directly.",
    overallExplanation: "Authentication cookies typically contain session IDs or tokens.",
  },
  {
    question: "Which status code usually indicates a server-side failure?",
    answers: [
      {
        answer: "500",
        explanation: "500 Internal Server Error indicates a server-side problem.",
      },
      {
        answer: "404",
        explanation: "404 is a client-side resource error.",
      },
      {
        answer: "200",
        explanation: "200 indicates success.",
      },
      {
        answer: "301",
        explanation: "301 indicates redirection.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about unexpected backend failures.",
    overallExplanation: "500-series codes generally indicate server-side issues.",
  },
  {
    question: "Which Cache-Control directive specifies how long a response can remain cached?",
    answers: [
      {
        answer: "Secure",
        explanation: "Secure is related to cookies.",
      },
      {
        answer: "max-age",
        explanation: "max-age defines cache lifetime in seconds.",
      },
      {
        answer: "HttpOnly",
        explanation: "HttpOnly protects cookies from JavaScript.",
      },
      {
        answer: "Authorization",
        explanation: "Authorization handles authentication.",
      },
    ],
    correctAnswer: 1,
    hint: "This directive contains a time value.",
    overallExplanation: "max-age tells browsers how long cached responses remain valid.",
  },
  {
    question: "What happens when a browser receives a Set-Cookie header?",
    answers: [
      {
        answer: "The browser deletes all existing cookies",
        explanation: "Set-Cookie creates or updates cookies.",
      },
      {
        answer: "The server stores data on behalf of the browser",
        explanation: "Cookies are stored client-side.",
      },
      {
        answer: "The browser automatically stores the cookie",
        explanation: "Browsers save cookies and send them in future matching requests.",
      },
      {
        answer: "The browser disables caching",
        explanation: "Cookies do not automatically disable caching.",
      },
    ],
    correctAnswer: 2,
    hint: "Cookies are stored on the client side.",
    overallExplanation: "Browsers automatically manage cookies sent through Set-Cookie headers.",
  },
  {
    question: "Which of the following is the BEST use case for the DELETE method?",
    answers: [
      {
        answer: "Loading homepage data",
        explanation: "GET is more suitable for retrieving homepage data.",
      },
      {
        answer: "Creating a new user account",
        explanation: "POST is typically used for creation.",
      },
      {
        answer: "Updating a user's email address",
        explanation: "PUT or PATCH are used for updates.",
      },
      {
        answer: "Removing a product from a database",
        explanation: "DELETE is intended for removing resources.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about CRUD operations.",
    overallExplanation: "DELETE requests are designed for resource removal operations.",
  },
];
