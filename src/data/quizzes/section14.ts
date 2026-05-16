import { Question } from "../../components/ui/Quiz";

export const section14Quiz: Question[] = [
  {
    question: "What does JWT stand for?",
    answers: [
      {
        answer: "JSON Web Token",
        explanation: "JWT stands for JSON Web Token.",
      },
      {
        answer: "Java Web Token",
        explanation: "JWT does not stand for Java Web Token.",
      },
      {
        answer: "JavaScript Web Transfer",
        explanation: "This is not the correct meaning of JWT.",
      },
      {
        answer: "Joined Web Token",
        explanation: "JWT specifically stands for JSON Web Token.",
      },
    ],
    correctAnswer: 0,
    hint: "The first word starts with 'JSON'.",
    overallExplanation:
      "JWT stands for JSON Web Token and is commonly used for stateless authentication.",
  },
  {
    question: "What type of authentication does JWT primarily support?",
    answers: [
      {
        answer: "Stateful authentication",
        explanation: "Stateful authentication stores sessions on the server.",
      },
      {
        answer: "Stateless authentication",
        explanation:
          "JWT enables stateless authentication because the server does not store session data.",
      },
      {
        answer: "Biometric authentication",
        explanation: "Biometrics are unrelated to JWT structure.",
      },
      {
        answer: "Hardware-based authentication",
        explanation: "JWT is not limited to hardware authentication.",
      },
    ],
    correctAnswer: 1,
    hint: "The server does not store session data.",
    overallExplanation:
      "JWT authentication is stateless because authentication data travels inside the token itself.",
  },
  {
    question: "Which three parts make up a JWT?",
    answers: [
      {
        answer: "Header, Body, Footer",
        explanation: "JWT uses a payload and signature instead of a footer.",
      },
      {
        answer: "Cookie, Session, Token",
        explanation: "These are authentication concepts but not JWT sections.",
      },
      {
        answer: "Header, Payload, Signature",
        explanation: "Every JWT contains these three sections.",
      },
      {
        answer: "Claim, Route, Middleware",
        explanation: "These are not the three JWT parts.",
      },
    ],
    correctAnswer: 2,
    hint: "One section protects integrity.",
    overallExplanation: "JWT consists of a header, payload, and signature.",
  },
  {
    question: "What information is commonly stored inside the JWT payload?",
    answers: [
      {
        answer: "JavaScript runtime memory",
        explanation: "JWT payloads do not store runtime memory.",
      },
      {
        answer: "Encrypted CSS files",
        explanation: "CSS files are unrelated to JWT payloads.",
      },
      {
        answer: "Database passwords only",
        explanation: "Sensitive passwords should never be stored in JWT payloads.",
      },
      {
        answer: "User-related claims and metadata",
        explanation: "Payloads usually contain claims such as user ID, role, and expiration.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about user identity and permissions.",
    overallExplanation: "JWT payloads store claims such as user information and token metadata.",
  },
  {
    question: "What is the purpose of the JWT signature?",
    answers: [
      {
        answer: "To ensure token integrity and authenticity",
        explanation: "The signature helps verify that the token has not been modified.",
      },
      {
        answer: "To compress the token",
        explanation: "Signatures are not used for compression.",
      },
      {
        answer: "To hide the token from the browser",
        explanation: "Signatures do not hide tokens.",
      },
      {
        answer: "To increase API speed",
        explanation: "Signatures focus on security, not performance.",
      },
    ],
    correctAnswer: 0,
    hint: "It protects against tampering.",
    overallExplanation: "The JWT signature verifies that the token is authentic and unchanged.",
  },
  {
    question: "Which HTTP header is commonly used to send JWTs?",
    answers: [
      {
        answer: "Content-Type",
        explanation: "Content-Type describes request data format.",
      },
      {
        answer: "Authorization",
        explanation: "JWTs are commonly sent in the Authorization header.",
      },
      {
        answer: "Cache-Control",
        explanation: "Cache-Control manages caching behavior.",
      },
      {
        answer: "Cookie-Storage",
        explanation: "This is not a standard HTTP header.",
      },
    ],
    correctAnswer: 1,
    hint: "This header controls access permissions.",
    overallExplanation: "JWTs are commonly transmitted using the Authorization header.",
  },
  {
    question: "What does 'Bearer' mean in 'Authorization: Bearer <token>'?",
    answers: [
      {
        answer: "The token is encrypted",
        explanation: "Bearer does not indicate encryption.",
      },
      {
        answer: "The token expires immediately",
        explanation: "Expiration depends on token settings.",
      },
      {
        answer: "Whoever possesses the token can use it",
        explanation: "Bearer authentication means possession grants access.",
      },
      {
        answer: "The token only works in browsers",
        explanation: "Bearer tokens can work across platforms.",
      },
    ],
    correctAnswer: 2,
    hint: "Possession matters.",
    overallExplanation: "Bearer tokens allow access to whoever holds the valid token.",
  },
  {
    question: "What is the main purpose of an access token?",
    answers: [
      {
        answer: "To permanently store user credentials",
        explanation: "Credentials should not be permanently stored in tokens.",
      },
      {
        answer: "To manage CSS styling",
        explanation: "CSS is unrelated.",
      },
      {
        answer: "To replace HTTPS encryption",
        explanation: "HTTPS is still necessary.",
      },
      {
        answer: "To access protected APIs and resources",
        explanation: "Access tokens authenticate requests to protected endpoints.",
      },
    ],
    correctAnswer: 3,
    hint: "These tokens are commonly short-lived.",
    overallExplanation:
      "Access tokens are used to authorize API requests and access protected resources.",
  },
  {
    question: "What is the primary purpose of a refresh token?",
    answers: [
      {
        answer: "To generate new access tokens after expiration",
        explanation: "Refresh tokens help maintain user sessions securely.",
      },
      {
        answer: "To style web pages dynamically",
        explanation: "Refresh tokens are unrelated to styling.",
      },
      {
        answer: "To replace databases",
        explanation: "Refresh tokens do not replace databases.",
      },
      {
        answer: "To bypass authentication entirely",
        explanation: "Refresh tokens are part of authentication systems.",
      },
    ],
    correctAnswer: 0,
    hint: "These tokens help avoid repeated logins.",
    overallExplanation:
      "Refresh tokens allow clients to obtain new access tokens without re-authenticating.",
  },
  {
    question: "Why should access tokens usually have short expiration times?",
    answers: [
      {
        answer: "To disable API communication",
        explanation: "Tokens are used to enable API access.",
      },
      {
        answer: "To reduce the risk if tokens are stolen",
        explanation: "Short-lived tokens limit attacker access windows.",
      },
      {
        answer: "To improve HTML rendering",
        explanation: "Rendering is unrelated.",
      },
      {
        answer: "To prevent JavaScript execution",
        explanation: "Token expiration does not affect JavaScript execution.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about stolen tokens.",
    overallExplanation: "Short token lifetimes reduce security risks if tokens are compromised.",
  },
  {
    question: "What is one major advantage of JWT authentication?",
    answers: [
      {
        answer: "It completely removes the need for databases",
        explanation: "Databases are still required in most applications.",
      },
      {
        answer: "It automatically prevents all attacks",
        explanation: "JWT must still be implemented securely.",
      },
      {
        answer: "It supports stateless scalable authentication",
        explanation: "JWT works well in distributed systems without session storage.",
      },
      {
        answer: "It replaces HTTPS entirely",
        explanation: "HTTPS is still necessary.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about scalability and APIs.",
    overallExplanation:
      "JWT authentication is highly scalable because it avoids server-side session storage.",
  },
  {
    question: "Which storage method is more vulnerable to XSS attacks?",
    answers: [
      {
        answer: "HttpOnly cookies",
        explanation: "HttpOnly cookies help reduce XSS risks.",
      },
      {
        answer: "Server memory only",
        explanation: "Server memory is not browser-accessible.",
      },
      {
        answer: "Secure cookies",
        explanation: "Secure cookies reduce transport risks.",
      },
      {
        answer: "Local storage",
        explanation: "JavaScript can directly access tokens stored in localStorage.",
      },
    ],
    correctAnswer: 3,
    hint: "JavaScript can directly read this storage type.",
    overallExplanation:
      "Tokens stored in localStorage are vulnerable to theft through XSS attacks.",
  },
  {
    question: "What does the HttpOnly cookie setting do?",
    answers: [
      {
        answer: "Prevents JavaScript from accessing cookies",
        explanation: "HttpOnly cookies help protect against XSS attacks.",
      },
      {
        answer: "Prevents cookies from being sent over HTTPS",
        explanation: "That relates to the Secure attribute.",
      },
      {
        answer: "Deletes cookies automatically",
        explanation: "HttpOnly does not control deletion.",
      },
      {
        answer: "Stores cookies in databases",
        explanation: "Cookies are browser-managed.",
      },
    ],
    correctAnswer: 0,
    hint: "This setting protects cookies from scripts.",
    overallExplanation: "HttpOnly cookies cannot be accessed through browser-side JavaScript.",
  },
  {
    question: "What does the Secure cookie attribute do?",
    answers: [
      {
        answer: "Allows cookies to work offline",
        explanation: "Offline functionality is unrelated.",
      },
      {
        answer: "Ensures cookies are only sent over HTTPS",
        explanation: "Secure cookies reduce interception risks.",
      },
      {
        answer: "Encrypts database records",
        explanation: "Secure cookies do not encrypt databases.",
      },
      {
        answer: "Prevents all cyber attacks",
        explanation: "No single feature prevents all attacks.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about secure transmission.",
    overallExplanation: "Secure cookies are transmitted only through encrypted HTTPS connections.",
  },
  {
    question: "What is the purpose of SameSite cookies?",
    answers: [
      {
        answer: "To increase CSS performance",
        explanation: "SameSite is unrelated to CSS.",
      },
      {
        answer: "To compress JWT tokens",
        explanation: "SameSite does not compress tokens.",
      },
      {
        answer: "To reduce CSRF attacks",
        explanation: "SameSite restricts cross-site cookie behavior.",
      },
      {
        answer: "To encrypt cookies automatically",
        explanation: "SameSite controls request behavior, not encryption.",
      },
    ],
    correctAnswer: 2,
    hint: "This setting affects cross-site requests.",
    overallExplanation:
      "SameSite cookies help reduce the risk of Cross-Site Request Forgery attacks.",
  },
  {
    question: "What is authentication middleware?",
    answers: [
      {
        answer: "Middleware that styles HTML pages",
        explanation: "Middleware does not handle page styling.",
      },
      {
        answer: "Middleware that compiles JavaScript",
        explanation: "Middleware does not compile code.",
      },
      {
        answer: "Middleware that creates databases",
        explanation: "Databases are unrelated.",
      },
      {
        answer: "Middleware that verifies authentication before allowing access",
        explanation: "Authentication middleware protects routes by validating tokens.",
      },
    ],
    correctAnswer: 3,
    hint: "It protects secure routes.",
    overallExplanation:
      "Authentication middleware verifies users before protected resources are accessed.",
  },
  {
    question: "Why is HTTPS important when using JWT authentication?",
    answers: [
      {
        answer: "HTTPS prevents token interception during transmission",
        explanation: "HTTPS encrypts communication between client and server.",
      },
      {
        answer: "HTTPS automatically refreshes tokens",
        explanation: "Token refresh logic is handled separately.",
      },
      {
        answer: "HTTPS stores tokens in databases",
        explanation: "HTTPS only secures communication.",
      },
      {
        answer: "HTTPS eliminates the need for authentication",
        explanation: "Authentication is still required.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about encrypted network traffic.",
    overallExplanation: "HTTPS protects JWTs from being intercepted over the network.",
  },
  {
    question: "Which statement about JWT logout is TRUE?",
    answers: [
      {
        answer: "The server automatically destroys all JWTs",
        explanation: "JWTs are stateless and cannot easily be destroyed server-side.",
      },
      {
        answer: "JWT logout often requires expiration or token blacklisting",
        explanation: "Stateless authentication makes logout handling more complex.",
      },
      {
        answer: "JWT logout disables HTTPS",
        explanation: "HTTPS remains active.",
      },
      {
        answer: "JWT logout permanently deletes the database",
        explanation: "Logout does not affect databases directly.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about stateless authentication challenges.",
    overallExplanation:
      "Because JWTs are stateless, logout commonly relies on expiration or blacklists.",
  },
  {
    question: "What is role-based authorization commonly used for?",
    answers: [
      {
        answer: "Styling user interfaces",
        explanation: "Roles are used for permissions, not styling.",
      },
      {
        answer: "Replacing JWT signatures",
        explanation: "Roles and signatures serve different purposes.",
      },
      {
        answer: "Restricting access based on user roles",
        explanation: "Applications can allow or deny access depending on roles like admin or user.",
      },
      {
        answer: "Compiling backend APIs",
        explanation: "Authorization does not compile APIs.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about admin permissions.",
    overallExplanation: "Role-based authorization controls access according to user privileges.",
  },
  {
    question: "Which of the following is considered a JWT security best practice?",
    answers: [
      {
        answer: "Using very weak secret keys",
        explanation: "Weak secrets increase security risks.",
      },
      {
        answer: "Using unlimited token expiration times",
        explanation: "Long-lived tokens increase risk if stolen.",
      },
      {
        answer: "Disabling token verification",
        explanation: "Tokens must always be verified.",
      },
      {
        answer: "Using HTTPS and secure HttpOnly cookies",
        explanation: "Secure transmission and storage are critical for JWT safety.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about secure transmission and storage.",
    overallExplanation:
      "Secure JWT implementation requires HTTPS, proper verification, and secure storage practices.",
  },
];
