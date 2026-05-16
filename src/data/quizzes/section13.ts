import { Question } from "../../components/ui/Quiz";

export const section13Quiz: Question[] = [
  {
    question: "What is the primary goal of web security?",
    answers: [
      {
        answer: "To protect applications, users, and data from attacks and unauthorized access",
        explanation:
          "Web security focuses on protecting systems, data, and users from cyber threats.",
      },
      {
        answer: "To improve website colors and design",
        explanation: "Website design is unrelated to the primary purpose of web security.",
      },
      {
        answer: "To increase internet speed",
        explanation: "Internet speed optimization is not the primary purpose of web security.",
      },
      {
        answer: "To replace databases with APIs",
        explanation: "Security does not replace databases.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about protecting systems and sensitive information.",
    overallExplanation:
      "Web security protects applications, users, and sensitive information from attacks and vulnerabilities.",
  },
  {
    question: "Which three concepts form the CIA Triad?",
    answers: [
      {
        answer: "Cookies, Integrity, APIs",
        explanation: "Cookies and APIs are not part of the CIA Triad.",
      },
      {
        answer: "Confidentiality, Integrity, Availability",
        explanation: "These are the three core security principles.",
      },
      {
        answer: "Confidentiality, Injection, Authentication",
        explanation:
          "Injection and authentication are security concepts but not part of the CIA Triad.",
      },
      {
        answer: "Availability, Authorization, Encryption",
        explanation: "Authorization and encryption are important but not part of the CIA Triad.",
      },
    ],
    correctAnswer: 1,
    hint: "These are the three fundamental security goals.",
    overallExplanation: "The CIA Triad represents the core objectives of information security.",
  },
  {
    question: "What is authentication?",
    answers: [
      {
        answer: "Verifying what actions a user can perform",
        explanation: "That describes authorization.",
      },
      {
        answer: "Encrypting user passwords",
        explanation: "Password encryption is a security mechanism, not authentication itself.",
      },
      {
        answer: "Verifying user identity",
        explanation: "Authentication confirms who the user is.",
      },
      {
        answer: "Monitoring network traffic",
        explanation: "Network monitoring is unrelated to authentication.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about login systems.",
    overallExplanation: "Authentication answers the question: 'Who are you?'",
  },
  {
    question: "What is authorization?",
    answers: [
      {
        answer: "Verifying user identity",
        explanation: "That is authentication.",
      },
      {
        answer: "Checking internet connectivity",
        explanation: "Authorization is unrelated to networking.",
      },
      {
        answer: "Encrypting communication between servers",
        explanation: "Encryption is different from authorization.",
      },
      {
        answer: "Determining what an authenticated user is allowed to access",
        explanation: "Authorization controls permissions and access levels.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about permissions and access control.",
    overallExplanation: "Authorization determines what resources or actions a user can access.",
  },
  {
    question: "What is SQL Injection?",
    answers: [
      {
        answer: "Injecting malicious SQL commands through user input",
        explanation: "SQL Injection manipulates SQL queries using malicious input.",
      },
      {
        answer: "Injecting CSS into HTML pages",
        explanation: "That is unrelated to SQL Injection.",
      },
      {
        answer: "Overloading servers with requests",
        explanation: "That describes DoS attacks.",
      },
      {
        answer: "Encrypting SQL databases",
        explanation: "Encryption is unrelated to SQL Injection attacks.",
      },
    ],
    correctAnswer: 0,
    hint: "The attacker targets database queries.",
    overallExplanation: "SQL Injection occurs when untrusted input is interpreted as SQL commands.",
  },
  {
    question: "Which of the following is the BEST defense against SQL Injection?",
    answers: [
      {
        answer: "Using inline JavaScript",
        explanation: "JavaScript does not prevent SQL Injection.",
      },
      {
        answer: "Using prepared statements and parameterized queries",
        explanation: "Parameterized queries safely separate SQL commands from user input.",
      },
      {
        answer: "Disabling cookies",
        explanation: "Cookies are unrelated to SQL Injection prevention.",
      },
      {
        answer: "Using more CSS styles",
        explanation: "CSS does not affect SQL Injection.",
      },
    ],
    correctAnswer: 1,
    hint: "The safest approach separates data from SQL commands.",
    overallExplanation:
      "Prepared statements are the most effective protection against SQL Injection.",
  },
  {
    question: "What does XSS stand for?",
    answers: [
      {
        answer: "XML Server Security",
        explanation: "That is not the meaning of XSS.",
      },
      {
        answer: "Cross Server Session",
        explanation: "That is not a valid security term.",
      },
      {
        answer: "Cross-Site Scripting",
        explanation: "XSS refers to malicious script injection into web pages.",
      },
      {
        answer: "External System Script",
        explanation: "XSS specifically stands for Cross-Site Scripting.",
      },
    ],
    correctAnswer: 2,
    hint: "It involves scripts executing in browsers.",
    overallExplanation:
      "Cross-Site Scripting allows attackers to inject malicious scripts into web applications.",
  },
  {
    question: "What is the main target of an XSS attack?",
    answers: [
      {
        answer: "The database server only",
        explanation: "XSS mainly targets users' browsers.",
      },
      {
        answer: "The operating system kernel",
        explanation: "XSS primarily affects browser-side execution.",
      },
      {
        answer: "The DNS server",
        explanation: "DNS servers are unrelated to XSS.",
      },
      {
        answer: "The user's browser",
        explanation: "XSS executes malicious scripts in the victim's browser.",
      },
    ],
    correctAnswer: 3,
    hint: "Scripts execute on the client side.",
    overallExplanation: "XSS attacks execute malicious code inside users' browsers.",
  },
  {
    question: "Which JavaScript property is considered dangerous when handling user input?",
    answers: [
      {
        answer: "innerHTML",
        explanation: "innerHTML can execute malicious scripts if user input is inserted unsafely.",
      },
      {
        answer: "textContent",
        explanation: "textContent safely renders text without executing HTML.",
      },
      {
        answer: "console.log",
        explanation: "console.log is unrelated to XSS vulnerabilities.",
      },
      {
        answer: "parseInt",
        explanation: "parseInt converts strings to numbers.",
      },
    ],
    correctAnswer: 0,
    hint: "This property renders HTML directly.",
    overallExplanation: "Using innerHTML with untrusted input can create XSS vulnerabilities.",
  },
  {
    question: "What is CSRF?",
    answers: [
      {
        answer: "Cross Server Response Failure",
        explanation: "This is not a valid security term.",
      },
      {
        answer: "Cross-Site Request Forgery",
        explanation: "CSRF tricks authenticated users into performing unintended actions.",
      },
      {
        answer: "Critical System Rendering Failure",
        explanation: "This is unrelated to web security.",
      },
      {
        answer: "Cookie Session Response Function",
        explanation: "This is not the meaning of CSRF.",
      },
    ],
    correctAnswer: 1,
    hint: "It involves forged requests from authenticated users.",
    overallExplanation:
      "CSRF attacks exploit authenticated sessions to perform unauthorized actions.",
  },
  {
    question: "Why do CSRF attacks work?",
    answers: [
      {
        answer: "Databases ignore user permissions",
        explanation: "CSRF attacks are browser/session-related.",
      },
      {
        answer: "JavaScript disables authentication",
        explanation: "JavaScript does not disable authentication automatically.",
      },
      {
        answer: "Browsers automatically include authentication cookies in requests",
        explanation: "Browsers automatically send cookies, allowing forged authenticated requests.",
      },
      {
        answer: "HTTPS removes authentication checks",
        explanation: "HTTPS actually improves security.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about browser session behavior.",
    overallExplanation:
      "CSRF exploits browsers automatically including session credentials in requests.",
  },
  {
    question: "Which technique helps prevent CSRF attacks?",
    answers: [
      {
        answer: "Disabling JavaScript completely",
        explanation: "CSRF can still occur without JavaScript.",
      },
      {
        answer: "Removing all CSS files",
        explanation: "CSS is unrelated to CSRF prevention.",
      },
      {
        answer: "Using only GET requests",
        explanation: "GET requests can also be abused.",
      },
      {
        answer: "Using CSRF tokens",
        explanation: "CSRF tokens verify that requests are legitimate.",
      },
    ],
    correctAnswer: 3,
    hint: "The server validates a unique value in requests.",
    overallExplanation: "CSRF tokens ensure requests originate from trusted sources.",
  },
  {
    question: "What is a DoS attack?",
    answers: [
      {
        answer: "An attack that overwhelms systems to make them unavailable",
        explanation: "DoS attacks target system availability.",
      },
      {
        answer: "A database encryption technique",
        explanation: "DoS is not related to encryption.",
      },
      {
        answer: "A method of improving website performance",
        explanation: "DoS attacks reduce performance and availability.",
      },
      {
        answer: "A browser-side scripting attack",
        explanation: "That describes XSS.",
      },
    ],
    correctAnswer: 0,
    hint: "The attack targets availability.",
    overallExplanation: "Denial of Service attacks attempt to make systems inaccessible.",
  },
  {
    question: "What is the difference between DoS and DDoS?",
    answers: [
      {
        answer: "DoS attacks only affect databases",
        explanation: "DoS can affect many types of systems.",
      },
      {
        answer: "DDoS attacks use multiple systems simultaneously",
        explanation: "Distributed Denial of Service attacks come from many systems at once.",
      },
      {
        answer: "DDoS attacks are harmless",
        explanation: "DDoS attacks are highly dangerous.",
      },
      {
        answer: "DoS attacks use encryption",
        explanation: "Encryption is unrelated.",
      },
    ],
    correctAnswer: 1,
    hint: "The extra 'D' means distributed.",
    overallExplanation: "DDoS attacks involve many attacking systems working together.",
  },
  {
    question: "What does HTTPS provide?",
    answers: [
      {
        answer: "Only faster loading speeds",
        explanation: "HTTPS primarily provides security, not speed.",
      },
      {
        answer: "Automatic database backups",
        explanation: "HTTPS does not handle backups.",
      },
      {
        answer: "Encrypted and secure communication",
        explanation: "HTTPS protects communication using TLS/SSL encryption.",
      },
      {
        answer: "Protection against all attacks",
        explanation: "HTTPS improves security but does not prevent every attack.",
      },
    ],
    correctAnswer: 2,
    hint: "It combines HTTP with encryption.",
    overallExplanation: "HTTPS protects data confidentiality and integrity during communication.",
  },
  {
    question: "What is the purpose of the TLS handshake?",
    answers: [
      {
        answer: "To store passwords in databases",
        explanation: "Password storage is unrelated to the TLS handshake.",
      },
      {
        answer: "To improve CSS rendering",
        explanation: "TLS is unrelated to CSS.",
      },
      {
        answer: "To compile JavaScript files",
        explanation: "TLS does not compile code.",
      },
      {
        answer: "To create secure encrypted communication",
        explanation: "The TLS handshake establishes secure encryption keys and verifies identity.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about secure HTTPS communication.",
    overallExplanation: "The TLS handshake establishes a secure encrypted communication channel.",
  },
  {
    question: "Why should passwords never be stored in plain text?",
    answers: [
      {
        answer: "Because attackers could immediately read stolen passwords",
        explanation: "Plain text passwords are extremely dangerous if databases are compromised.",
      },
      {
        answer: "Because databases cannot store text",
        explanation: "Databases can store text normally.",
      },
      {
        answer: "Because browsers reject plain text passwords",
        explanation: "Browsers can handle plain text but it is insecure.",
      },
      {
        answer: "Because CSS requires hashed passwords",
        explanation: "CSS is unrelated.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about database breaches.",
    overallExplanation:
      "Passwords should be securely hashed to protect users even if data is stolen.",
  },
  {
    question: "What is password hashing?",
    answers: [
      {
        answer: "Compressing passwords to reduce file size",
        explanation: "Hashing is not compression.",
      },
      {
        answer: "Converting passwords into irreversible encrypted-like values",
        explanation: "Hashing transforms passwords into secure fixed-length values.",
      },
      {
        answer: "Saving passwords in JavaScript variables",
        explanation: "That is insecure.",
      },
      {
        answer: "Storing passwords in cookies",
        explanation: "Passwords should not be stored directly in cookies.",
      },
    ],
    correctAnswer: 1,
    hint: "The original password should not be recoverable easily.",
    overallExplanation: "Hashing securely transforms passwords before storage.",
  },
  {
    question: "What is the purpose of HttpOnly cookies?",
    answers: [
      {
        answer: "To make cookies visible to JavaScript",
        explanation: "HttpOnly specifically prevents JavaScript access.",
      },
      {
        answer: "To increase internet speed",
        explanation: "HttpOnly is a security setting.",
      },
      {
        answer: "To prevent JavaScript from accessing cookies",
        explanation: "HttpOnly helps protect against XSS cookie theft.",
      },
      {
        answer: "To encrypt database records",
        explanation: "Cookies and database encryption are different topics.",
      },
    ],
    correctAnswer: 2,
    hint: "This setting protects session cookies from scripts.",
    overallExplanation: "HttpOnly cookies reduce the risk of session theft through XSS attacks.",
  },
  {
    question: "Which of the following is an example of security misconfiguration?",
    answers: [
      {
        answer: "Using prepared statements",
        explanation: "Prepared statements improve security.",
      },
      {
        answer: "Validating user input",
        explanation: "Input validation is a security best practice.",
      },
      {
        answer: "Using HTTPS",
        explanation: "HTTPS improves security.",
      },
      {
        answer: "Leaving default admin passwords unchanged",
        explanation: "Default credentials are a serious security risk.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about unsafe default settings.",
    overallExplanation:
      "Security misconfigurations often occur due to insecure default settings or poor server setup.",
  },
];
