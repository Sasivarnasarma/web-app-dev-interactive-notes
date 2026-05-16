import { Question } from "../../components/ui/Quiz";

export const section16Quiz: Question[] = [
  {
    question: "What is the primary purpose of web hosting?",
    answers: [
      {
        answer: "To make websites accessible through internet servers",
        explanation: "Web hosting stores websites on servers and makes them accessible online.",
      },
      {
        answer: "To design website layouts",
        explanation: "Website layout design is handled by frontend technologies like HTML and CSS.",
      },
      {
        answer: "To replace databases",
        explanation: "Hosting does not replace databases.",
      },
      {
        answer: "To create programming languages",
        explanation: "Hosting platforms do not create programming languages.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about where websites live on the internet.",
    overallExplanation:
      "Web hosting allows websites and applications to be stored on servers and accessed through the internet.",
  },
  {
    question: "What is a web server?",
    answers: [
      {
        answer: "A browser extension",
        explanation: "Browser extensions are client-side tools.",
      },
      {
        answer: "A computer or software that delivers web content to users",
        explanation: "Web servers handle HTTP requests and send website data to users.",
      },
      {
        answer: "A database query language",
        explanation: "SQL is a database query language.",
      },
      {
        answer: "A type of image format",
        explanation: "Image formats are unrelated to web servers.",
      },
    ],
    correctAnswer: 1,
    hint: "It handles requests from browsers.",
    overallExplanation: "Web servers store and deliver website files and data over the internet.",
  },
  {
    question: "What does DNS do?",
    answers: [
      {
        answer: "Compresses website files",
        explanation: "Compression is handled separately.",
      },
      {
        answer: "Stores JavaScript variables",
        explanation: "DNS does not store application variables.",
      },
      {
        answer: "Converts domain names into IP addresses",
        explanation: "DNS maps human-readable domains to server IP addresses.",
      },
      {
        answer: "Encrypts databases",
        explanation: "DNS is unrelated to database encryption.",
      },
    ],
    correctAnswer: 2,
    hint: "It acts like the internet's phonebook.",
    overallExplanation:
      "DNS translates domain names into IP addresses so browsers can locate servers.",
  },
  {
    question: "Which type of hosting allows multiple websites to share the same server?",
    answers: [
      {
        answer: "Dedicated hosting",
        explanation: "Dedicated hosting gives one server to one customer.",
      },
      {
        answer: "Cloud hosting",
        explanation: "Cloud hosting uses distributed servers.",
      },
      {
        answer: "VPS hosting",
        explanation: "VPS hosting provides virtualized isolated environments.",
      },
      {
        answer: "Shared hosting",
        explanation: "Shared hosting places multiple websites on the same server.",
      },
    ],
    correctAnswer: 3,
    hint: "This hosting option is usually the cheapest.",
    overallExplanation:
      "Shared hosting is cost-effective because multiple websites share server resources.",
  },
  {
    question: "What is one major advantage of VPS hosting over shared hosting?",
    answers: [
      {
        answer: "It provides dedicated virtual resources and better control",
        explanation: "VPS hosting offers improved performance and greater server control.",
      },
      {
        answer: "It is always free",
        explanation: "VPS hosting is generally more expensive than shared hosting.",
      },
      {
        answer: "It removes the need for servers",
        explanation: "VPS still runs on servers.",
      },
      {
        answer: "It only works offline",
        explanation: "VPS hosting is internet-based.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about performance and isolation.",
    overallExplanation:
      "VPS hosting offers isolated virtual environments with dedicated resources.",
  },
  {
    question: "Which hosting model uses multiple connected servers instead of one physical server?",
    answers: [
      {
        answer: "Dedicated hosting",
        explanation: "Dedicated hosting uses one physical server.",
      },
      {
        answer: "Cloud hosting",
        explanation: "Cloud hosting distributes workloads across multiple servers.",
      },
      {
        answer: "Shared hosting",
        explanation: "Shared hosting uses one shared server.",
      },
      {
        answer: "Local hosting",
        explanation: "Local hosting is not the distributed cloud model.",
      },
    ],
    correctAnswer: 1,
    hint: "This hosting model is highly scalable.",
    overallExplanation:
      "Cloud hosting uses distributed infrastructure for flexibility and scalability.",
  },
  {
    question: "What is the difference between static and dynamic websites?",
    answers: [
      {
        answer: "Dynamic websites do not require servers",
        explanation: "Dynamic websites still require servers.",
      },
      {
        answer: "Static websites cannot use HTML",
        explanation: "Static websites commonly use HTML.",
      },
      {
        answer:
          "Static websites use fixed files while dynamic websites generate content dynamically",
        explanation:
          "Static websites serve fixed content while dynamic websites generate content based on logic and databases.",
      },
      {
        answer: "Static websites are always slower",
        explanation: "Static websites are usually faster.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about whether content changes dynamically.",
    overallExplanation:
      "Static sites serve prebuilt files, while dynamic sites generate content using backend logic.",
  },
  {
    question: "What are environment variables mainly used for?",
    answers: [
      {
        answer: "Styling webpages",
        explanation: "Styling is handled by CSS.",
      },
      {
        answer: "Replacing databases",
        explanation: "They do not replace databases.",
      },
      {
        answer: "Compressing images",
        explanation: "Environment variables are unrelated to image compression.",
      },
      {
        answer: "Storing sensitive configuration values securely",
        explanation: "Environment variables store secrets like API keys and passwords.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about API keys and passwords.",
    overallExplanation:
      "Environment variables securely manage configuration and sensitive application settings.",
  },
  {
    question: "What is web performance primarily concerned with?",
    answers: [
      {
        answer: "How fast websites load and respond",
        explanation: "Performance measures speed and responsiveness.",
      },
      {
        answer: "The number of programming languages used",
        explanation: "Performance is unrelated to language count.",
      },
      {
        answer: "Changing website colors",
        explanation: "Website colors do not define performance.",
      },
      {
        answer: "Removing all JavaScript",
        explanation: "Performance optimization does not require removing all JavaScript.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about speed and responsiveness.",
    overallExplanation:
      "Web performance focuses on delivering fast and efficient user experiences.",
  },
  {
    question: "What does latency mean in web performance?",
    answers: [
      {
        answer: "The total size of a website",
        explanation: "Latency refers to delay, not file size.",
      },
      {
        answer: "The delay between request and response",
        explanation: "Latency measures response delay in communication.",
      },
      {
        answer: "A type of image compression",
        explanation: "Compression is unrelated to latency.",
      },
      {
        answer: "The number of website visitors",
        explanation: "Latency does not measure traffic.",
      },
    ],
    correctAnswer: 1,
    hint: "It measures delay.",
    overallExplanation: "Latency is the delay that occurs during communication between systems.",
  },
  {
    question: "What is caching?",
    answers: [
      {
        answer: "Removing all website images",
        explanation: "Caching does not remove images.",
      },
      {
        answer: "Encrypting JavaScript files",
        explanation: "Encryption is unrelated to caching.",
      },
      {
        answer: "Temporarily storing frequently used data for faster access",
        explanation: "Caching improves performance by avoiding repeated processing.",
      },
      {
        answer: "Deleting server data",
        explanation: "Caching stores data rather than deleting it.",
      },
    ],
    correctAnswer: 2,
    hint: "It helps avoid repeating expensive operations.",
    overallExplanation: "Caching speeds up applications by temporarily storing reusable data.",
  },
  {
    question: "What is the purpose of a CDN (Content Delivery Network)?",
    answers: [
      {
        answer: "To replace databases completely",
        explanation: "CDNs do not replace databases.",
      },
      {
        answer: "To disable caching",
        explanation: "CDNs often improve caching.",
      },
      {
        answer: "To compile programming languages",
        explanation: "CDNs do not compile code.",
      },
      {
        answer: "To deliver content from servers closer to users",
        explanation: "CDNs improve speed and reduce latency.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about global content delivery.",
    overallExplanation: "CDNs distribute content geographically to improve speed and availability.",
  },
  {
    question: "What is minification?",
    answers: [
      {
        answer: "Removing unnecessary spaces and formatting from files",
        explanation: "Minification reduces file size for faster loading.",
      },
      {
        answer: "Adding extra comments to source code",
        explanation: "Minification removes unnecessary content.",
      },
      {
        answer: "Encrypting CSS files",
        explanation: "Minification is not encryption.",
      },
      {
        answer: "Replacing JavaScript with HTML",
        explanation: "Minification does not replace languages.",
      },
    ],
    correctAnswer: 0,
    hint: "It reduces file size.",
    overallExplanation:
      "Minification improves performance by removing unnecessary characters from code.",
  },
  {
    question: "What is lazy loading?",
    answers: [
      {
        answer: "Deleting unused files permanently",
        explanation: "Lazy loading delays loading rather than deleting.",
      },
      {
        answer: "Loading resources only when they are needed",
        explanation: "Lazy loading improves initial load performance.",
      },
      {
        answer: "Disabling all images",
        explanation: "Images are loaded when needed.",
      },
      {
        answer: "Making servers intentionally slower",
        explanation: "Lazy loading improves speed.",
      },
    ],
    correctAnswer: 1,
    hint: "Resources are delayed until necessary.",
    overallExplanation:
      "Lazy loading improves performance by delaying resource loading until required.",
  },
  {
    question: "Which compression methods are commonly used in web performance optimization?",
    answers: [
      {
        answer: "JPEG and PNG",
        explanation: "These are image formats, not compression protocols.",
      },
      {
        answer: "HTML and CSS",
        explanation: "These are markup and styling languages.",
      },
      {
        answer: "Gzip and Brotli",
        explanation: "These compression methods reduce transfer sizes.",
      },
      {
        answer: "React and Angular",
        explanation: "These are frontend frameworks.",
      },
    ],
    correctAnswer: 2,
    hint: "These methods compress transferred data.",
    overallExplanation: "Gzip and Brotli reduce file sizes to improve transfer speed.",
  },
  {
    question: "What is load balancing?",
    answers: [
      {
        answer: "Deleting excess traffic",
        explanation: "Load balancing distributes traffic rather than deleting it.",
      },
      {
        answer: "Converting domains into IP addresses",
        explanation: "DNS performs that task.",
      },
      {
        answer: "Compressing databases",
        explanation: "Load balancing is unrelated to database compression.",
      },
      {
        answer: "Distributing traffic across multiple servers",
        explanation: "Load balancing improves scalability and availability.",
      },
    ],
    correctAnswer: 3,
    hint: "It helps prevent server overload.",
    overallExplanation:
      "Load balancing distributes requests across servers for better performance and reliability.",
  },
  {
    question: "What is vertical scaling?",
    answers: [
      {
        answer: "Increasing the power of a single server",
        explanation: "Vertical scaling upgrades CPU, RAM, or storage.",
      },
      {
        answer: "Adding more servers",
        explanation: "That describes horizontal scaling.",
      },
      {
        answer: "Removing server resources",
        explanation: "Scaling increases resources.",
      },
      {
        answer: "Moving servers underground",
        explanation: "This has nothing to do with scaling.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about upgrading one server.",
    overallExplanation:
      "Vertical scaling improves capacity by increasing hardware resources on a single machine.",
  },
  {
    question: "What is horizontal scaling?",
    answers: [
      {
        answer: "Increasing server RAM only",
        explanation: "That is vertical scaling.",
      },
      {
        answer: "Adding more servers to distribute workload",
        explanation: "Horizontal scaling increases capacity using multiple servers.",
      },
      {
        answer: "Deleting server backups",
        explanation: "Backups are unrelated.",
      },
      {
        answer: "Compressing application code",
        explanation: "Compression is unrelated to scaling.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about adding more machines.",
    overallExplanation:
      "Horizontal scaling improves scalability by distributing traffic across multiple servers.",
  },
  {
    question: "Why are backups important in hosting environments?",
    answers: [
      {
        answer: "To improve CSS styling",
        explanation: "Backups are unrelated to styling.",
      },
      {
        answer: "To reduce image sizes",
        explanation: "Backups do not optimize images.",
      },
      {
        answer: "To protect against data loss and system failures",
        explanation: "Backups are essential for disaster recovery.",
      },
      {
        answer: "To disable downtime permanently",
        explanation: "Backups help recovery but cannot eliminate all downtime.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about disaster recovery.",
    overallExplanation: "Backups protect applications and data from accidental loss or failures.",
  },
  {
    question: "Which tool is commonly used to measure website performance and SEO quality?",
    answers: [
      {
        answer: "Microsoft Word",
        explanation: "Word is a document editor.",
      },
      {
        answer: "Git Bash",
        explanation: "Git Bash is unrelated to performance auditing.",
      },
      {
        answer: "Photoshop",
        explanation: "Photoshop is an image editing tool.",
      },
      {
        answer: "Lighthouse",
        explanation: "Lighthouse audits performance, SEO, and best practices.",
      },
    ],
    correctAnswer: 3,
    hint: "This tool is integrated into Chrome DevTools.",
    overallExplanation:
      "Lighthouse analyzes website performance, accessibility, SEO, and best practices.",
  },
];
