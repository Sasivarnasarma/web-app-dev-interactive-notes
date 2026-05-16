import { Question } from "../../components/ui/Quiz";

export const section3Quiz: Question[] = [
  {
    question: "What does CSS stand for?",
    answers: [
      {
        answer: "Cascading Style Sheets",
        explanation: "CSS stands for Cascading Style Sheets and is used to style webpages.",
      },
      {
        answer: "Creative Style System",
        explanation: "This is not the correct expansion.",
      },
      {
        answer: "Computer Style Sheets",
        explanation: "CSS is not related to computer system sheets.",
      },
      {
        answer: "Colorful Style Syntax",
        explanation: "This is not a real web technology term.",
      },
    ],
    correctAnswer: 0,
    hint: "It is the language used for styling HTML documents.",
    overallExplanation: "CSS controls the visual appearance and layout of webpages.",
  },
  {
    question: "Which method of adding CSS is generally recommended for large projects?",
    answers: [
      {
        answer: "Inline CSS",
        explanation: "Inline CSS is difficult to maintain in large projects.",
      },
      {
        answer: "External CSS",
        explanation: "External CSS improves reusability and maintainability.",
      },
      {
        answer: "Internal CSS",
        explanation: "Internal CSS is suitable for small pages but not scalable.",
      },
      {
        answer: "Embedded JavaScript CSS",
        explanation: "CSS is usually separated from JavaScript.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about scalability and code reuse.",
    overallExplanation: "External CSS keeps styles organized and reusable across multiple pages.",
  },
  {
    question: "Which CSS selector targets all elements with the class 'card'?",
    answers: [
      {
        answer: "#card",
        explanation: "# is used for IDs.",
      },
      {
        answer: "card",
        explanation: "This targets HTML elements named 'card', which do not exist.",
      },
      {
        answer: ".card",
        explanation: "The dot selector targets classes.",
      },
      {
        answer: "*card",
        explanation: "This is not valid CSS syntax.",
      },
    ],
    correctAnswer: 2,
    hint: "Class selectors start with a special symbol.",
    overallExplanation: "Class selectors use a dot (.) followed by the class name.",
  },
  {
    question: "Which selector has the highest specificity?",
    answers: [
      {
        answer: "Element selector",
        explanation: "Element selectors have the lowest specificity.",
      },
      {
        answer: "Class selector",
        explanation: "Classes are stronger than elements but weaker than IDs.",
      },
      {
        answer: "Universal selector",
        explanation: "Universal selectors have extremely low specificity.",
      },
      {
        answer: "ID selector",
        explanation: "ID selectors have higher specificity than classes and elements.",
      },
    ],
    correctAnswer: 3,
    hint: "This selector should usually be unique per page.",
    overallExplanation: "Specificity determines which CSS rules take priority.",
  },
  {
    question: "What is the purpose of the CSS box model?",
    answers: [
      {
        answer: "To describe how elements are structured with content, padding, border, and margin",
        explanation: "The box model explains element sizing and spacing.",
      },
      {
        answer: "To create JavaScript animations",
        explanation: "JavaScript handles scripting logic.",
      },
      {
        answer: "To connect CSS with databases",
        explanation: "CSS does not connect to databases.",
      },
      {
        answer: "To define HTML structure",
        explanation: "HTML defines structure.",
      },
    ],
    correctAnswer: 0,
    hint: "Think about spacing around elements.",
    overallExplanation: "The box model is fundamental to understanding layout and spacing in CSS.",
  },
  {
    question: "What is the difference between margin and padding?",
    answers: [
      {
        answer: "Margin is inside spacing, padding is outside spacing",
        explanation: "The roles are reversed.",
      },
      {
        answer: "Margin creates space outside the border, padding creates space inside",
        explanation: "Margin affects outer spacing while padding affects inner spacing.",
      },
      {
        answer: "Both do exactly the same thing",
        explanation: "They affect different parts of the box model.",
      },
      {
        answer: "Padding controls text color",
        explanation: "Padding affects spacing, not color.",
      },
    ],
    correctAnswer: 1,
    hint: "One affects internal spacing, the other external spacing.",
    overallExplanation: "Understanding margin and padding is essential for proper layout design.",
  },
  {
    question: "Which CSS property changes the text color?",
    answers: [
      {
        answer: "background-color",
        explanation: "background-color changes the background.",
      },
      {
        answer: "font-style",
        explanation: "font-style controls text style like italic.",
      },
      {
        answer: "color",
        explanation: "The color property changes text color.",
      },
      {
        answer: "text-shadow",
        explanation: "text-shadow adds shadows.",
      },
    ],
    correctAnswer: 2,
    hint: "This property directly affects text appearance.",
    overallExplanation: "The color property controls the foreground text color.",
  },
  {
    question: "Which display value completely hides an element?",
    answers: [
      {
        answer: "block",
        explanation: "block makes elements occupy full width.",
      },
      {
        answer: "inline",
        explanation: "inline keeps elements in the text flow.",
      },
      {
        answer: "hidden",
        explanation: "hidden is not a display value.",
      },
      {
        answer: "none",
        explanation: "display: none removes the element from layout rendering.",
      },
    ],
    correctAnswer: 3,
    hint: "This value removes the element entirely from rendering.",
    overallExplanation: "display: none hides elements and removes them from document flow.",
  },
  {
    question: "Which CSS positioning method fixes an element relative to the viewport?",
    answers: [
      {
        answer: "fixed",
        explanation: "fixed keeps elements attached to the viewport.",
      },
      {
        answer: "relative",
        explanation: "relative positions elements relative to their normal location.",
      },
      {
        answer: "absolute",
        explanation: "absolute positions relative to the nearest positioned ancestor.",
      },
      {
        answer: "static",
        explanation: "static is the default positioning.",
      },
    ],
    correctAnswer: 0,
    hint: "Sticky navigation bars often use this positioning.",
    overallExplanation: "Fixed positioning keeps elements visible even while scrolling.",
  },
  {
    question: "What is Flexbox mainly designed for?",
    answers: [
      {
        answer: "Database management",
        explanation: "Flexbox is unrelated to databases.",
      },
      {
        answer: "One-dimensional layouts and alignment",
        explanation: "Flexbox simplifies alignment in rows or columns.",
      },
      {
        answer: "Compiling JavaScript",
        explanation: "Flexbox only handles layouts.",
      },
      {
        answer: "Replacing HTML",
        explanation: "CSS cannot replace HTML.",
      },
    ],
    correctAnswer: 1,
    hint: "Think about aligning items horizontally or vertically.",
    overallExplanation: "Flexbox is excellent for responsive alignment and spacing.",
  },
  {
    question: "Which CSS property aligns flex items horizontally?",
    answers: [
      {
        answer: "align-items",
        explanation: "align-items mainly affects the cross axis.",
      },
      {
        answer: "flex-wrap",
        explanation: "flex-wrap controls wrapping behavior.",
      },
      {
        answer: "justify-content",
        explanation: "justify-content controls horizontal alignment in flex containers.",
      },
      {
        answer: "gap",
        explanation: "gap controls spacing between items.",
      },
    ],
    correctAnswer: 2,
    hint: "This property controls spacing along the main axis.",
    overallExplanation: "justify-content distributes space horizontally in Flexbox.",
  },
  {
    question: "What is the main advantage of CSS Grid over Flexbox?",
    answers: [
      {
        answer: "Grid disables responsiveness",
        explanation: "Grid improves responsiveness.",
      },
      {
        answer: "Grid only works on mobile devices",
        explanation: "Grid works on all modern devices.",
      },
      {
        answer: "Grid replaces HTML structure",
        explanation: "Grid only controls layout.",
      },
      {
        answer: "Grid supports two-dimensional layouts",
        explanation: "Grid handles rows and columns simultaneously.",
      },
    ],
    correctAnswer: 3,
    hint: "Think about rows AND columns together.",
    overallExplanation: "CSS Grid is ideal for complex two-dimensional layouts.",
  },
  {
    question: "What is the purpose of media queries?",
    answers: [
      {
        answer: "To apply styles based on device or screen size",
        explanation: "Media queries help create responsive designs.",
      },
      {
        answer: "To store server-side data",
        explanation: "Media queries are unrelated to data storage.",
      },
      {
        answer: "To connect CSS with APIs",
        explanation: "APIs are unrelated to media queries.",
      },
      {
        answer: "To encrypt webpages",
        explanation: "Encryption is handled by HTTPS/TLS.",
      },
    ],
    correctAnswer: 0,
    hint: "Responsive websites depend heavily on this feature.",
    overallExplanation: "Media queries allow websites to adapt to different screen sizes.",
  },
  {
    question: "Which pseudo-class applies styles when the mouse pointer is over an element?",
    answers: [
      {
        answer: "::before",
        explanation: "::before is a pseudo-element.",
      },
      {
        answer: ":hover",
        explanation: ":hover styles elements during mouse interaction.",
      },
      {
        answer: ":focus",
        explanation: ":focus activates when elements receive focus.",
      },
      {
        answer: "::after",
        explanation: "::after is a pseudo-element.",
      },
    ],
    correctAnswer: 1,
    hint: "Buttons commonly use this effect for interactivity.",
    overallExplanation: "The :hover pseudo-class creates interactive hover effects.",
  },
  {
    question: "What does the CSS property z-index control?",
    answers: [
      {
        answer: "Font size",
        explanation: "Font size controls text size.",
      },
      {
        answer: "Animation speed",
        explanation: "Animations use transition or animation properties.",
      },
      {
        answer: "Element stacking order",
        explanation: "z-index controls which elements appear above others.",
      },
      {
        answer: "Background transparency",
        explanation: "Opacity controls transparency.",
      },
    ],
    correctAnswer: 2,
    hint: "This property affects overlapping elements.",
    overallExplanation: "z-index manages layer ordering in positioned elements.",
  },
  {
    question: "What is the purpose of the CSS transition property?",
    answers: [
      {
        answer: "To replace animations entirely",
        explanation: "Transitions and animations serve different purposes.",
      },
      {
        answer: "To connect CSS files",
        explanation: "HTML link tags connect CSS files.",
      },
      {
        answer: "To define HTML structure",
        explanation: "HTML defines structure.",
      },
      {
        answer: "To create smooth visual changes",
        explanation: "Transitions animate property changes smoothly.",
      },
    ],
    correctAnswer: 3,
    hint: "Hover effects often use this property.",
    overallExplanation: "Transitions improve user experience with smooth state changes.",
  },
  {
    question: "Which unit is relative and commonly used for responsive design?",
    answers: [
      {
        answer: "%",
        explanation: "Percentages scale relative to parent dimensions.",
      },
      {
        answer: "px",
        explanation: "px is an absolute unit.",
      },
      {
        answer: "cm",
        explanation: "cm is a physical measurement unit.",
      },
      {
        answer: "mm",
        explanation: "mm is also an absolute physical unit.",
      },
    ],
    correctAnswer: 0,
    hint: "Responsive layouts often scale proportionally.",
    overallExplanation: "Relative units improve adaptability across devices.",
  },
  {
    question: "What does the CSS property 'box-sizing: border-box' do?",
    answers: [
      {
        answer: "Adds borders automatically",
        explanation: "Borders must still be defined separately.",
      },
      {
        answer: "Includes padding and border inside width and height calculations",
        explanation: "border-box simplifies layout sizing.",
      },
      {
        answer: "Removes margins automatically",
        explanation: "Margins are unaffected.",
      },
      {
        answer: "Creates responsive grids",
        explanation: "Grid layouts require CSS Grid properties.",
      },
    ],
    correctAnswer: 1,
    hint: "This property simplifies layout calculations.",
    overallExplanation: "border-box makes width and height calculations more intuitive.",
  },
  {
    question: "Why should developers avoid excessive use of !important?",
    answers: [
      {
        answer: "Because it completely disables CSS",
        explanation: "!important does not disable CSS.",
      },
      {
        answer: "Because browsers do not support it",
        explanation: "Browsers fully support !important.",
      },
      {
        answer: "Because it makes styles harder to maintain and override",
        explanation: "Overusing !important creates specificity problems.",
      },
      {
        answer: "Because it only works in JavaScript",
        explanation: "!important is a CSS feature.",
      },
    ],
    correctAnswer: 2,
    hint: "Think about maintainability and debugging difficulty.",
    overallExplanation: "Overusing !important creates CSS conflicts and reduces maintainability.",
  },
  {
    question: "Which statement about responsive web design is TRUE?",
    answers: [
      {
        answer: "Responsive design only matters on desktop computers",
        explanation: "Responsiveness is especially important for mobile devices.",
      },
      {
        answer: "Responsive design is only handled with JavaScript",
        explanation: "CSS media queries are heavily used.",
      },
      {
        answer: "Responsive design replaces HTML",
        explanation: "HTML is still required.",
      },
      {
        answer: "Responsive design allows websites to adapt to different screen sizes",
        explanation: "Responsive design improves usability across devices.",
      },
    ],
    correctAnswer: 3,
    hint: "Modern websites must work on phones, tablets, and desktops.",
    overallExplanation:
      "Responsive design ensures websites look and function properly across devices.",
  },
];
