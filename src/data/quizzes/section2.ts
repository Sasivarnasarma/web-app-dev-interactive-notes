import { Question } from "../../components/ui/Quiz";

export const section2Quiz: Question[] = [
  {
    question: "What does HTML stand for?",
    answers: [
      {
        answer: "HyperText Markup Language",
        explanation:
          "HTML stands for HyperText Markup Language and is used to structure web content.",
      },
      {
        answer: "HighText Machine Language",
        explanation: "This is not a real web technology term.",
      },
      {
        answer: "Hyper Transfer Markup Language",
        explanation: "HTTP handles transfers, not HTML.",
      },
      {
        answer: "Home Tool Markup Language",
        explanation: "HTML is unrelated to this phrase.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about the standard language used to structure webpages.",
    overallExplanation:
      "HTML is the core markup language used to create the structure of webpages.",
  },
  {
    question: "Which HTML tag contains the visible content of a webpage?",
    answers: [
      {
        answer: "<head>",
        explanation: "The head contains metadata and links to resources.",
      },
      {
        answer: "<body>",
        explanation: "The body contains all visible webpage content.",
      },
      {
        answer: "<meta>",
        explanation: "Meta tags provide metadata information.",
      },
      {
        answer: "<title>",
        explanation: "The title defines the browser tab title.",
      },
    ],
    correctAnswer: 1,
    hint: "Users see the content inside this section.",
    overallExplanation: "The body element contains the webpage content displayed to users.",
  },
  {
    question: "What is the purpose of the <!DOCTYPE html> declaration?",
    answers: [
      {
        answer: "To create CSS styles",
        explanation: "CSS styles are defined separately.",
      },
      {
        answer: "To define JavaScript functions",
        explanation: "JavaScript is unrelated to the doctype declaration.",
      },
      {
        answer: "To tell the browser the document uses HTML5",
        explanation: "It ensures the browser renders the page in standards mode.",
      },
      {
        answer: "To connect to databases",
        explanation: "HTML does not directly connect to databases.",
      },
    ],
    correctAnswer: 2,
    hint: "This declaration appears at the very top of HTML documents.",
    overallExplanation: "The doctype declaration tells browsers which HTML version is being used.",
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      {
        answer: "<img>",
        explanation: "The img tag displays images.",
      },
      {
        answer: "<href>",
        explanation: "href is an attribute, not a tag.",
      },
      {
        answer: "<link>",
        explanation: "The link tag usually connects external resources like CSS files.",
      },
      {
        answer: "<a>",
        explanation: "The anchor tag creates hyperlinks.",
      },
    ],
    correctAnswer: 3,
    hint: "This tag is called the anchor element.",
    overallExplanation: "The anchor (<a>) tag is used to create clickable links.",
  },
  {
    question: "Which attribute specifies the destination URL of a hyperlink?",
    answers: [
      {
        answer: "href",
        explanation: "href defines the link destination.",
      },
      {
        answer: "alt",
        explanation: "alt provides alternative text for images.",
      },
      {
        answer: "src",
        explanation: "src is used mainly for images, videos, and scripts.",
      },
      {
        answer: "target",
        explanation: "target controls where the link opens.",
      },
    ],
    correctAnswer: 0,
    hint: "This attribute is commonly used inside the <a> tag.",
    overallExplanation: "The href attribute specifies the location the hyperlink points to.",
  },
  {
    question: "What is the purpose of the alt attribute in images?",
    answers: [
      {
        answer: "To style the image",
        explanation: "CSS is used for styling.",
      },
      {
        answer: "To provide alternative text if the image cannot load",
        explanation: "alt text improves accessibility and SEO.",
      },
      {
        answer: "To upload images faster",
        explanation: "alt has no impact on upload speed.",
      },
      {
        answer: "To add animations to images",
        explanation: "Animations require CSS or JavaScript.",
      },
    ],
    correctAnswer: 1,
    hint: "Screen readers rely heavily on this attribute.",
    overallExplanation:
      "The alt attribute provides descriptive text for accessibility and fallback purposes.",
  },
  {
    question: "Which HTML element is considered a block-level element?",
    answers: [
      {
        answer: "<span>",
        explanation: "span is an inline element.",
      },
      {
        answer: "<a>",
        explanation: "anchor tags are inline by default.",
      },
      {
        answer: "<div>",
        explanation: "div is a block-level container.",
      },
      {
        answer: "<strong>",
        explanation: "strong is inline.",
      },
    ],
    correctAnswer: 2,
    hint: "This element commonly groups large sections of content.",
    overallExplanation:
      "Block-level elements occupy the full width available and start on a new line.",
  },
  {
    question: "Which HTML tag is most appropriate for the main navigation section of a website?",
    answers: [
      {
        answer: "<footer>",
        explanation: "footer represents the bottom section of a page.",
      },
      {
        answer: "<aside>",
        explanation: "aside is commonly used for sidebars.",
      },
      {
        answer: "<section>",
        explanation: "section groups related content.",
      },
      {
        answer: "<nav>",
        explanation: "nav is the semantic element for navigation links.",
      },
    ],
    correctAnswer: 3,
    hint: "This semantic element improves accessibility for menus.",
    overallExplanation: "The nav element semantically identifies navigation areas.",
  },
  {
    question: "What is the main advantage of semantic HTML?",
    answers: [
      {
        answer: "It improves accessibility and SEO",
        explanation:
          "Semantic tags help search engines and assistive technologies understand content.",
      },
      {
        answer: "It automatically styles the page",
        explanation: "Semantic HTML does not automatically style pages.",
      },
      {
        answer: "It replaces JavaScript",
        explanation: "JavaScript handles interactivity.",
      },
      {
        answer: "It prevents all browser errors",
        explanation: "Semantic HTML cannot prevent all errors.",
      },
    ],
    correctAnswer: 0,
    hint: "Search engines and screen readers benefit greatly from this.",
    overallExplanation: "Semantic HTML provides meaningful structure and improves usability.",
  },
  {
    question: "Which input type hides typed characters for security?",
    answers: [
      {
        answer: "text",
        explanation: "Text inputs display characters normally.",
      },
      {
        answer: "password",
        explanation: "Password inputs mask typed characters.",
      },
      {
        answer: "email",
        explanation: "Email inputs validate email format.",
      },
      {
        answer: "number",
        explanation: "Number inputs accept numeric values.",
      },
    ],
    correctAnswer: 1,
    hint: "This input type is commonly used in login forms.",
    overallExplanation: "Password fields protect sensitive input by masking characters.",
  },
  {
    question: "Which HTML element is used to create a numbered list?",
    answers: [
      {
        answer: "<ul>",
        explanation: "ul creates unordered (bulleted) lists.",
      },
      {
        answer: "<li>",
        explanation: "li defines list items but not the list type.",
      },
      {
        answer: "<ol>",
        explanation: "ol creates ordered (numbered) lists.",
      },
      {
        answer: "<list>",
        explanation: "list is not a valid HTML tag.",
      },
    ],
    correctAnswer: 2,
    hint: "The 'o' stands for ordered.",
    overallExplanation: "Ordered lists display items in a numbered sequence.",
  },
  {
    question: "What is the purpose of the <label> element in forms?",
    answers: [
      {
        answer: "To submit the form",
        explanation: "Buttons usually submit forms.",
      },
      {
        answer: "To store form data",
        explanation: "Forms send data to servers.",
      },
      {
        answer: "To style input fields",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To improve usability and accessibility",
        explanation: "Labels describe form inputs and improve accessibility.",
      },
    ],
    correctAnswer: 3,
    hint: "Screen readers use this element heavily.",
    overallExplanation: "Labels improve accessibility and make forms easier to use.",
  },
  {
    question: "Which attribute makes an input field mandatory?",
    answers: [
      {
        answer: "required",
        explanation: "required prevents form submission without input.",
      },
      {
        answer: "disabled",
        explanation: "disabled prevents interaction.",
      },
      {
        answer: "placeholder",
        explanation: "placeholder shows hint text.",
      },
      {
        answer: "readonly",
        explanation: "readonly prevents editing.",
      },
    ],
    correctAnswer: 0,
    hint: "Browsers use this attribute for built-in validation.",
    overallExplanation: "The required attribute ensures users cannot leave fields empty.",
  },
  {
    question: "Which HTML element is best suited for grouping independent article-like content?",
    answers: [
      {
        answer: "<span>",
        explanation: "span is an inline generic container.",
      },
      {
        answer: "<article>",
        explanation: "article represents standalone content such as blog posts or news articles.",
      },
      {
        answer: "<img>",
        explanation: "img displays images.",
      },
      {
        answer: "<link>",
        explanation: "link connects external resources.",
      },
    ],
    correctAnswer: 1,
    hint: "This semantic element is often used for blog posts.",
    overallExplanation: "The article element represents self-contained content sections.",
  },
  {
    question: "Which element is used for multi-line text input?",
    answers: [
      {
        answer: '<input type="text">',
        explanation: "Standard text inputs are single-line.",
      },
      {
        answer: "<label>",
        explanation: "label describes form fields.",
      },
      {
        answer: "<textarea>",
        explanation: "textarea allows multi-line input.",
      },
      {
        answer: "<select>",
        explanation: "select creates dropdown menus.",
      },
    ],
    correctAnswer: 2,
    hint: "This element is commonly used for comments and messages.",
    overallExplanation: "textarea is designed for larger multi-line text content.",
  },
  {
    question: "What is the main purpose of the <head> section?",
    answers: [
      {
        answer: "To display all webpage content",
        explanation: "Visible content goes inside the body.",
      },
      {
        answer: "To replace CSS",
        explanation: "CSS is separate from HTML.",
      },
      {
        answer: "To execute backend code",
        explanation: "Backend code runs on servers.",
      },
      {
        answer: "To contain metadata and external resource links",
        explanation: "The head contains metadata, CSS links, and other non-visible information.",
      },
    ],
    correctAnswer: 3,
    hint: "This section usually contains the page title and CSS links.",
    overallExplanation: "The head section stores metadata and references to resources.",
  },
  {
    question: "Which attribute uniquely identifies an HTML element?",
    answers: [
      {
        answer: "id",
        explanation: "id values should be unique within a page.",
      },
      {
        answer: "class",
        explanation: "Multiple elements can share the same class.",
      },
      {
        answer: "href",
        explanation: "href specifies URLs.",
      },
      {
        answer: "src",
        explanation: "src specifies resource locations.",
      },
    ],
    correctAnswer: 0,
    hint: "CSS and JavaScript often use this for selecting one element.",
    overallExplanation: "The id attribute uniquely identifies an element within a webpage.",
  },
  {
    question: "What is the correct HTML element for displaying tabular data?",
    answers: [
      {
        answer: "<section>",
        explanation: "section groups related content.",
      },
      {
        answer: "<table>",
        explanation: "table is used to display structured rows and columns.",
      },
      {
        answer: "<div>",
        explanation: "div is a generic container.",
      },
      {
        answer: "<article>",
        explanation: "article represents standalone content.",
      },
    ],
    correctAnswer: 1,
    hint: "This element organizes rows and columns.",
    overallExplanation:
      "Tables are specifically designed for displaying structured tabular information.",
  },
  {
    question: "Why should websites use proper heading hierarchy?",
    answers: [
      {
        answer: "To make JavaScript execute faster",
        explanation: "Heading hierarchy does not affect JavaScript performance.",
      },
      {
        answer: "To replace CSS styling",
        explanation: "CSS handles styling.",
      },
      {
        answer: "To improve accessibility, readability, and SEO",
        explanation: "Proper heading structure helps users and search engines understand content.",
      },
      {
        answer: "To prevent all HTML errors",
        explanation: "Heading hierarchy cannot prevent all errors.",
      },
    ],
    correctAnswer: 2,
    hint: "Screen readers benefit significantly from proper heading order.",
    overallExplanation: "Good heading hierarchy improves content structure and usability.",
  },
  {
    question: "Which statement about HTML is TRUE?",
    answers: [
      {
        answer: "HTML handles complex database operations",
        explanation: "Backend technologies handle databases.",
      },
      {
        answer: "HTML adds dynamic application logic",
        explanation: "JavaScript provides dynamic behavior.",
      },
      {
        answer: "HTML replaces CSS completely",
        explanation: "CSS is required for styling.",
      },
      {
        answer: "HTML defines the structure and meaning of web content",
        explanation: "HTML provides webpage structure and semantics.",
      },
    ],
    correctAnswer: 3,
    hint: "HTML focuses mainly on structure.",
    overallExplanation: "HTML provides the foundational structure and semantics of webpages.",
  },
];
