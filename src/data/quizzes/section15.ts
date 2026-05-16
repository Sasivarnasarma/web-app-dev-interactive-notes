import { Question } from "../../components/ui/Quiz";

export const section15Quiz: Question[] = [
  {
    question: "What does SEO stand for?",
    answers: [
      {
        answer: "Search Engine Optimization",
        explanation:
          "SEO stands for Search Engine Optimization and focuses on improving website visibility in search engines.",
      },
      {
        answer: "Search Engine Operation",
        explanation: "This is not the correct meaning of SEO.",
      },
      {
        answer: "Site Enhancement Optimization",
        explanation: "SEO does not stand for Site Enhancement Optimization.",
      },
      {
        answer: "Search Element Output",
        explanation: "This is not related to SEO terminology.",
      },
    ],
    correctAnswer: 0,
    hint: "It focuses on improving visibility in search engines.",
    overallExplanation:
      "SEO stands for Search Engine Optimization and improves website rankings and discoverability.",
  },
  {
    question: "What is organic traffic?",
    answers: [
      {
        answer: "Traffic generated from paid advertisements only",
        explanation: "Paid advertisements are not organic traffic.",
      },
      {
        answer: "Visitors arriving through unpaid search engine results",
        explanation: "Organic traffic comes from unpaid search engine listings.",
      },
      {
        answer: "Traffic generated from local servers",
        explanation: "Organic traffic relates to search results, not servers.",
      },
      {
        answer: "Traffic created by bots",
        explanation: "Bot traffic is not considered organic traffic.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about unpaid search results.",
    overallExplanation:
      "Organic traffic refers to users visiting a website through unpaid search engine rankings.",
  },
  {
    question: "Which process allows search engines to discover web pages?",
    answers: [
      {
        answer: "Indexing",
        explanation: "Indexing stores discovered page information.",
      },
      {
        answer: "Ranking",
        explanation: "Ranking determines page order in search results.",
      },
      {
        answer: "Crawling",
        explanation: "Crawling is the process where bots discover and scan web pages.",
      },
      {
        answer: "Rendering",
        explanation: "Rendering displays webpage content visually.",
      },
    ],
    correctAnswer: 2,
    hint: "Search engine bots perform this task.",
    overallExplanation: "Crawling is how search engines discover and analyze web pages.",
  },
  {
    question: "What is indexing in SEO?",
    answers: [
      {
        answer: "Compressing website files",
        explanation: "Compression is unrelated to indexing.",
      },
      {
        answer: "Preventing crawlers from visiting websites",
        explanation: "That relates more to robots.txt restrictions.",
      },
      {
        answer: "Changing webpage colors",
        explanation: "Visual styling is unrelated to indexing.",
      },
      {
        answer: "Storing webpage information in search engine databases",
        explanation: "Indexing stores page information so it can appear in search results.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about search engine databases.",
    overallExplanation: "Indexing allows search engines to store and retrieve webpage information.",
  },
  {
    question: "Which SEO category focuses on website infrastructure and performance?",
    answers: [
      {
        answer: "Technical SEO",
        explanation: "Technical SEO focuses on infrastructure, performance, and indexing.",
      },
      {
        answer: "On-Page SEO",
        explanation: "On-Page SEO focuses on content and HTML structure.",
      },
      {
        answer: "Off-Page SEO",
        explanation: "Off-Page SEO focuses on backlinks and reputation.",
      },
      {
        answer: "Social SEO",
        explanation: "Social SEO is not one of the main SEO categories.",
      },
    ],
    correctAnswer: 0,
    hint: "This SEO type handles crawling and infrastructure.",
    overallExplanation: "Technical SEO optimizes website performance, crawling, and indexing.",
  },
  {
    question: "What are keywords in SEO?",
    answers: [
      {
        answer: "Hidden HTML tags only",
        explanation: "Keywords are not limited to hidden tags.",
      },
      {
        answer: "Words or phrases users search for",
        explanation: "Keywords represent user search queries.",
      },
      {
        answer: "Special database commands",
        explanation: "Keywords are unrelated to database commands.",
      },
      {
        answer: "Programming variables",
        explanation: "SEO keywords are search terms, not programming variables.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about what users type into Google.",
    overallExplanation: "Keywords are search phrases users enter into search engines.",
  },
  {
    question: "What is the purpose of a meta description?",
    answers: [
      {
        answer: "To encrypt webpage data",
        explanation: "Meta descriptions do not provide encryption.",
      },
      {
        answer: "To improve database performance",
        explanation: "Meta descriptions do not affect databases.",
      },
      {
        answer: "To summarize webpage content for users and search engines",
        explanation: "Meta descriptions provide short summaries in search results.",
      },
      {
        answer: "To replace title tags",
        explanation: "Meta descriptions complement title tags.",
      },
    ],
    correctAnswer: 2,
    hint: "This text often appears below titles in search results.",
    overallExplanation:
      "Meta descriptions help users understand webpage content and improve click-through rates.",
  },
  {
    question: "Why are header tags (H1-H6) important for SEO?",
    answers: [
      {
        answer: "They disable indexing",
        explanation: "Header tags do not disable indexing.",
      },
      {
        answer: "They replace CSS styling",
        explanation: "Header tags do not replace CSS.",
      },
      {
        answer: "They automatically create backlinks",
        explanation: "Backlinks are external links from other websites.",
      },
      {
        answer: "They improve content structure and readability",
        explanation: "Header tags organize content for users and search engines.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about content organization.",
    overallExplanation:
      "Header tags structure content, improving readability and SEO understanding.",
  },
  {
    question: "Which URL is more SEO-friendly?",
    answers: [
      {
        answer: "example.com/react-hooks-guide",
        explanation: "This URL is descriptive and user-friendly.",
      },
      {
        answer: "example.com/page?id=9283",
        explanation: "This URL is not descriptive or readable.",
      },
      {
        answer: "example.com/x1y2z3",
        explanation: "Random characters reduce readability.",
      },
      {
        answer: "example.com/page///////",
        explanation: "This URL is poorly structured.",
      },
    ],
    correctAnswer: 0,
    hint: "Readable and descriptive URLs are better.",
    overallExplanation: "SEO-friendly URLs are short, descriptive, and easy to understand.",
  },
  {
    question: "What is mobile-first indexing?",
    answers: [
      {
        answer: "Google prioritizes desktop websites only",
        explanation: "Mobile-first indexing focuses on mobile versions.",
      },
      {
        answer: "Google uses the mobile version of websites for ranking and indexing",
        explanation: "Mobile-first indexing prioritizes mobile content.",
      },
      {
        answer: "Websites only work on smartphones",
        explanation: "Mobile-first indexing does not limit devices.",
      },
      {
        answer: "Indexing occurs only on mobile apps",
        explanation: "Websites are still indexed normally.",
      },
    ],
    correctAnswer: 1,
    hint: "Mobile versions are prioritized.",
    overallExplanation:
      "Mobile-first indexing means search engines primarily evaluate mobile versions of websites.",
  },
  {
    question: "What is the main purpose of responsive design?",
    answers: [
      {
        answer: "To block mobile users",
        explanation: "Responsive design improves mobile access.",
      },
      {
        answer: "To increase database storage",
        explanation: "Responsive design is unrelated to databases.",
      },
      {
        answer: "To make websites adapt to different screen sizes",
        explanation: "Responsive design improves usability across devices.",
      },
      {
        answer: "To encrypt CSS files",
        explanation: "Responsive design does not involve encryption.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about phones, tablets, and desktops.",
    overallExplanation:
      "Responsive design ensures websites work properly on different screen sizes.",
  },
  {
    question: "What does LCP measure in Core Web Vitals?",
    answers: [
      {
        answer: "Color contrast accessibility",
        explanation: "Accessibility is a different area.",
      },
      {
        answer: "Database encryption",
        explanation: "LCP is unrelated to databases.",
      },
      {
        answer: "Server memory usage",
        explanation: "LCP focuses on page loading performance.",
      },
      {
        answer: "Loading performance",
        explanation: "Largest Contentful Paint measures loading speed.",
      },
    ],
    correctAnswer: 3,
    hint: "It measures how quickly major content appears.",
    overallExplanation: "LCP evaluates how fast the main visible content loads.",
  },
  {
    question: "Why is HTTPS important for SEO?",
    answers: [
      {
        answer: "HTTPS improves security and user trust",
        explanation: "Search engines prefer secure websites.",
      },
      {
        answer: "HTTPS disables search indexing",
        explanation: "HTTPS does not disable indexing.",
      },
      {
        answer: "HTTPS replaces SEO keywords",
        explanation: "Keywords are still necessary.",
      },
      {
        answer: "HTTPS increases image size",
        explanation: "HTTPS does not affect image size.",
      },
    ],
    correctAnswer: 0,
    hint: "Search engines prefer secure websites.",
    overallExplanation: "HTTPS improves website security, trust, and search engine rankings.",
  },
  {
    question: "What is the purpose of a sitemap.xml file?",
    answers: [
      {
        answer: "To style webpages",
        explanation: "Sitemaps are unrelated to styling.",
      },
      {
        answer: "To help search engines discover website pages",
        explanation: "Sitemaps improve crawling and indexing.",
      },
      {
        answer: "To encrypt user passwords",
        explanation: "Sitemaps do not provide encryption.",
      },
      {
        answer: "To replace HTML files",
        explanation: "Sitemaps complement websites.",
      },
    ],
    correctAnswer: 1,
    hint: "Search engines use this file to discover pages.",
    overallExplanation: "Sitemaps help search engines crawl and index websites efficiently.",
  },
  {
    question: "What is a backlink?",
    answers: [
      {
        answer: "A hidden HTML tag",
        explanation: "Backlinks are external website links.",
      },
      {
        answer: "An internal navigation link only",
        explanation: "Internal links are different from backlinks.",
      },
      {
        answer: "A link from another website to your website",
        explanation: "Backlinks are important trust and authority signals.",
      },
      {
        answer: "A deleted webpage",
        explanation: "Backlinks are unrelated to deleted pages.",
      },
    ],
    correctAnswer: 2,
    hint: "Another website links to yours.",
    overallExplanation:
      "Backlinks are incoming links from external websites and influence authority.",
  },
  {
    question: "Which SEO practice is considered Black Hat SEO?",
    answers: [
      {
        answer: "Creating useful original content",
        explanation: "That is White Hat SEO.",
      },
      {
        answer: "Optimizing images",
        explanation: "Image optimization is recommended.",
      },
      {
        answer: "Using responsive design",
        explanation: "Responsive design is a best practice.",
      },
      {
        answer: "Keyword stuffing",
        explanation: "Keyword stuffing is an unethical ranking manipulation technique.",
      },
    ],
    correctAnswer: 3,
    hint: "This technique abuses keyword repetition.",
    overallExplanation: "Black Hat SEO manipulates rankings unfairly and risks penalties.",
  },
  {
    question: "What is bounce rate?",
    answers: [
      {
        answer: "The percentage of users leaving a website quickly",
        explanation: "Bounce rate measures short visits without interaction.",
      },
      {
        answer: "The number of search engine crawlers visiting a page",
        explanation: "Crawlers are unrelated to bounce rate.",
      },
      {
        answer: "The speed of image loading",
        explanation: "Bounce rate measures user behavior.",
      },
      {
        answer: "The total number of backlinks",
        explanation: "Backlinks are unrelated to bounce rate.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about visitors leaving quickly.",
    overallExplanation: "Bounce rate measures how often users leave after viewing only one page.",
  },
  {
    question: "What is the purpose of web analytics?",
    answers: [
      {
        answer: "To replace SEO completely",
        explanation: "SEO and analytics work together.",
      },
      {
        answer: "To understand user behavior and improve websites",
        explanation: "Analytics helps optimize websites and business decisions.",
      },
      {
        answer: "To block search engine crawlers",
        explanation: "Analytics does not block crawlers.",
      },
      {
        answer: "To encrypt website traffic",
        explanation: "Encryption is unrelated to analytics.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about tracking visitors and performance.",
    overallExplanation:
      "Web analytics helps measure and improve website performance and user experience.",
  },
  {
    question: "What does conversion rate measure?",
    answers: [
      {
        answer: "The number of CSS files loaded",
        explanation: "Conversion rate is unrelated to CSS.",
      },
      {
        answer: "The number of crawlers visiting the website",
        explanation: "Crawlers do not determine conversion rate.",
      },
      {
        answer: "The percentage of users completing desired goals",
        explanation: "Conversions include purchases, signups, or downloads.",
      },
      {
        answer: "The speed of JavaScript execution",
        explanation: "Conversion rate measures business goals.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about purchases or signups.",
    overallExplanation: "Conversion rate measures how successfully users complete target actions.",
  },
  {
    question: "Which tool is commonly used for website traffic and behavior analysis?",
    answers: [
      {
        answer: "Git Bash",
        explanation: "Git Bash is unrelated to analytics.",
      },
      {
        answer: "Photoshop",
        explanation: "Photoshop is for image editing.",
      },
      {
        answer: "Docker",
        explanation: "Docker is for containerization.",
      },
      {
        answer: "Google Analytics",
        explanation: "Google Analytics is one of the most widely used analytics platforms.",
      },
    ],
    correctAnswer: 3,
    hint: "This tool tracks traffic, sessions, and conversions.",
    overallExplanation: "Google Analytics provides detailed website traffic and behavior insights.",
  },
];
