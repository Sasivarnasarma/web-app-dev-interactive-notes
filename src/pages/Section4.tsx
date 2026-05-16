import {
  Code2,
  PackageOpen,
  MousePointerClick,
  Network,
  SearchCheck,
  Layers,
  FileJson,
  Zap,
  ArrowUp,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section4Quiz } from "../data/quizzes/section4";

import type { SectionProps } from "../types";

export default function Section4({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={4}
      title="JavaScript Core"
      subtitle="Bring your webpages to life. We explore logic, variables, functions, DOM manipulation, and handling user interactions with JavaScript."
      icon={<Code2 className="w-6 h-6" />}
      accentColor="amber"
      quizId="sec-4"
      quizQuestions={section4Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction to JavaScript</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              If HTML is the skeleton and CSS is the skin, <strong>JavaScript (JS)</strong> is the
              brain and muscle. It is a high-level language executed by standard JavaScript engines
              built directly into web browsers (like Chrome's V8 or Firefox's SpiderMonkey) to add
              logic, memory, and interactivity to a webpage.
            </p>

            <h3 className="text-white mt-8 mb-4">Adding JavaScript to HTML</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-amber-400 block mb-2">Inline</strong>
                <p className="text-sm text-slate-400 mb-4">
                  Used right on the tag via attributes like <code>onclick</code>. Hard to maintain.
                </p>
                <CodeBlock code={`<button onclick="alert('Hi')">`} title="HTML" />
              </div>
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-amber-400 block mb-2">Internal</strong>
                <p className="text-sm text-slate-400 mb-4">
                  Written inside a <code>&lt;script&gt;</code> block at the bottom of the body.
                </p>
                <CodeBlock code={`<script>\n  console.log('Hi');\n</script>`} title="HTML" />
              </div>
              <div className="p-5 rounded-xl border border-amber-500/30 bg-amber-500/5">
                <strong className="text-amber-400 block mb-2">External</strong>
                <p className="text-sm text-slate-400 mb-4">
                  A separate <code>.js</code> file. <strong>The industry standard.</strong>
                </p>
                <CodeBlock code={`<script src="app.js"></script>`} title="HTML" />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <PackageOpen className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">2. Variables, Equality & Types</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <h3 className="text-white">Variable Declarations</h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-4 px-4 font-mono font-normal">Keyword</th>
                    <th className="py-4 px-4 font-mono font-normal">Scope</th>
                    <th className="py-4 px-4 font-mono font-normal">Reassignable?</th>
                    <th className="py-4 px-4 font-normal">Usage</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 font-light divide-y divide-white/5">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-amber-400">const</td>
                    <td className="py-3 px-4">Block</td>
                    <td className="py-3 px-4 text-red-400 italic">No</td>
                    <td className="py-3 px-4 text-emerald-400 font-medium">
                      Default choice. Safe and predictable.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td colSpan={4} className="px-4 pb-4">
                      <div className="bg-amber-500/10 p-3 rounded text-amber-300 text-xs border border-amber-500/20">
                        <strong>
                          Lecturer's Note on <code>const</code>:
                        </strong>{" "}
                        "No reassignment" does not mean "immutable". If you declare an Array or
                        Object with <code>const</code>, you <strong>can</strong> still mutate it
                        (e.g., <code>array.push()</code> or <code>user.name = "Jane"</code>), you
                        just cannot reassign the variable to a completely new array or object.
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-amber-400">let</td>
                    <td className="py-3 px-4">Block</td>
                    <td className="py-3 px-4 text-emerald-400">Yes</td>
                    <td className="py-3 px-4 font-medium">
                      Use when the value must change (like a counter).
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-slate-500">var</td>
                    <td className="py-3 px-4 text-amber-400">Function</td>
                    <td className="py-3 px-4 text-emerald-400">Yes</td>
                    <td className="py-3 px-4 text-red-400 font-medium">
                      Avoid. Outdated and causes scope bugs.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Data Types & Objects</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-amber-400">Primitives:</strong> Single, simple values.
                    <br />
                    <code>String</code> ("Hello"), <code>Number</code> (10), <code>Boolean</code>{" "}
                    (true), <code>Undefined</code>, <code>Null</code>.
                  </li>
                  <li>
                    <strong className="text-amber-400">Objects:</strong> Collections of properties.
                    <br />
                    <div className="mt-2 text-xs">
                      <CodeBlock
                        code={`const user = { name: "John", age: 25 };\nconsole.log(user.name);`}
                        title="Object Example"
                      />
                    </div>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="text-white mt-0">
                  Strict Equality (<code>===</code>)
                </h4>
                <p className="text-sm text-slate-400">
                  NEVER use loose equality (<code>==</code>) because it attempts to lazily convert
                  types (type coercion) before comparing, resulting in bugs like{" "}
                  <code>5 == "5" // true</code>.
                </p>
                <CodeBlock
                  code={`5 === "5"; // False (Safe)
5 === 5;   // True (Safe)`}
                  title="JavaScript"
                />
              </div>
            </div>

            <h3 className="text-white mt-10">JavaScript Operators</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <strong className="text-amber-400 block mb-2">Arithmetic</strong>
                <p className="text-sm text-slate-400 font-mono">+, -, *, /, %</p>
                <p className="text-xs text-slate-500 mt-2">
                  Math operations. <code>%</code> (modulo) gets the remainder.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <strong className="text-amber-400 block mb-2">Comparison</strong>
                <p className="text-sm text-slate-400 font-mono">
                  ===, !==, &gt;, &lt;, &gt;=, &lt;=
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Compares values, returning a boolean (true/false).
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <strong className="text-amber-400 block mb-2">Logical</strong>
                <p className="text-sm text-slate-400 font-mono">&& (AND), || (OR), ! (NOT)</p>
                <p className="text-xs text-slate-500 mt-2">
                  Combines multiple boolean expressions.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">3. Scope, Hoisting & Functions</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              <strong>Scope</strong> determines where variables can be "seen" and accessed.
              Variables defined in a <em>global scope</em> are seen everywhere. Variables defined
              inside a function (<em>function scope</em>) or curly braces (<em>block scope</em>,
              applicable to <code>let</code>/<code>const</code>) are trapped inside those
              boundaries.
            </p>

            <div className="border-l-2 border-slate-700 pl-4 py-2 mt-4 mb-8">
              <h4 className="text-amber-400 m-0">The Hoisting Trap</h4>
              <p className="text-sm text-slate-400 mt-2">
                JavaScript invisibly pulls variable declarations to the top of their scope before
                running. With <code>var</code>, it initializes them as <code>undefined</code>. With{" "}
                <code>let</code> and <code>const</code>, it blocks access until the exact line where
                they are defined, throwing a <strong>ReferenceError</strong> if you try to use them
                early. This is called the <em>Temporal Dead Zone (TDZ)</em>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="text-white mt-0">Standard Function Declaration</h4>
                <p className="text-sm text-slate-400 mb-4">
                  Functions take parameters acting as inputs, and optionally return a value.
                </p>
                <CodeBlock
                  code={`function add(a, b) {
  return a + b;
}

const sum = add(5, 10);`}
                  title="JS"
                />
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-amber-500/30">
                <h4 className="text-amber-400 mt-0">Arrow Functions (Modern)</h4>
                <p className="text-sm text-slate-400 mb-4">
                  Cleaner syntax, often assigned to constants. Heavily used in React.
                </p>
                <CodeBlock
                  code={`const add = (a, b) => {
  return a + b;
};

// Shorthand implicit return
const add = (a, b) => a + b;`}
                  title="JS ES6"
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <FileJson className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">4. Data Structures & Logic</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="mb-8">
              <h3 className="text-white mt-0">Conditional Statements</h3>
              <p className="text-sm text-slate-400">
                Control branching logic by evaluating boolean expressions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <CodeBlock
                  code={`if (age > 18) {
  console.log("Adult");
} else if (age === 18) {
  console.log("Just turned adult");
} else {
  console.log("Minor");
}`}
                  title="if...else statement"
                />
                <CodeBlock
                  code={`switch(day) {
  case "Monday":
    console.log("Start");
    break;
  case "Friday":
    console.log("End");
    break;
}`}
                  title="switch statement"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Loops (Iteration)</h4>
                <p className="text-sm text-slate-400">Execute code repeatedly.</p>
                <CodeBlock
                  code={`// 1. Classical for loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// 2. while loop
while (count < 5) {
  count++;
}

// 3. for...of (best for arrays)
const items = ['A', 'B'];
for (const item of items) {
  console.log(item); 
}`}
                  title="JS Loops"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Collections & Arrays</h4>
                <p className="text-sm text-slate-400">
                  Arrays store ordered lists of items. You can use numerous methods to mutate them.
                </p>
                <CodeBlock
                  code={`const fruits = ["Apple", "Orange"];

fruits.push("Banana"); // Add to end
fruits.pop(); // Remove last
fruits.shift(); // Remove first
fruits.unshift("Mango"); // Add first`}
                  title="JS"
                />
              </div>
            </div>

            <h4 className="text-white mt-8">Common Array Methods</h4>
            <ul className="text-sm space-y-2 mt-4 text-slate-300">
              <li>
                <code className="text-amber-400">push()</code> : Adds to the end of the array.
              </li>
              <li>
                <code className="text-amber-400">pop()</code> : Removes the last item in the array.
              </li>
              <li>
                <code className="text-amber-400">map()</code> : Transforms an array into a new
                array.
              </li>
              <li>
                <code className="text-amber-400">filter()</code> : Filters items based on a
                condition into a new array.
              </li>
            </ul>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Network className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">5. Manipulating the DOM</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              The <strong>Document Object Model (DOM)</strong> is the browser's internal tree-map of
              your HTML. JavaScript hooks into this tree to modify classes, text, and styles
              actively on the screen.
            </p>

            <h3 className="text-white mt-8 mb-4">Selection Methods</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl">
                <strong className="text-amber-400">getElementById("id")</strong>
                <p className="text-sm m-0 mt-2 text-slate-400">
                  Returns exactly one element matching the ID.
                </p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-amber-500/30">
                <strong className="text-amber-400">querySelector(".class")</strong>
                <p className="text-sm m-0 mt-2 text-slate-400">
                  Uses standard CSS selectors. Returns the <strong>first</strong> match it finds.
                </p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl">
                <strong className="text-amber-400">querySelectorAll("div.card")</strong>
                <p className="text-sm m-0 mt-2 text-slate-400">
                  Returns a <code>NodeList</code> (array-like object) of <strong>all</strong>{" "}
                  matching elements.
                </p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl">
                <strong className="text-amber-400">getElementsByClassName("card")</strong>
                <p className="text-sm m-0 mt-2 text-slate-400">
                  Returns a live <code>HTMLCollection</code> of matches.
                </p>
              </div>
            </div>

            <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-white m-0 mb-4">Creating & Altering Elements</h4>
              <CodeBlock
                code={`// 1. Create a raw floating unattached element
const p = document.createElement("p"); 

// 2. Modify its text and classes
p.textContent = "I was built by JavaScript!"; 
// Why textContent and not innerHTML? 
// innerHTML evaluates strings as HTML tags, leaving you vulnerable to XSS (Cross Site Scripting) attacks if user input is involved. Always prefer textContent.

p.classList.add("text-lg", "font-bold");

// 3. Attach it visually into the body
document.body.appendChild(p);`}
                title="DOM Operations"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <MousePointerClick className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">6. Events & Propagation</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              We wait for user interactions using <code>addEventListener()</code>.
            </p>

            <div className="overflow-x-auto mt-6 mb-8">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-2 px-4 font-normal">Common Event</th>
                    <th className="py-2 px-4 font-normal">Trigger</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 divide-y divide-white/5">
                  <tr>
                    <td className="py-2 px-4 font-mono text-amber-400">click</td>
                    <td className="py-2 px-4">Mouse click on an element</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-mono text-amber-400">submit</td>
                    <td className="py-2 px-4">Form submission</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-mono text-amber-400">keydown</td>
                    <td className="py-2 px-4">Key pressed on the keyboard</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-mono text-amber-400">mouseover</td>
                    <td className="py-2 px-4">Mouse enters the element bounds</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-mono text-amber-400">input</td>
                    <td className="py-2 px-4">Input field value changes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              code={`const btn = document.querySelector("#submit-btn");

btn.addEventListener("click", (event) => {
    console.log("Button clicked!", event);
});`}
              title="JS"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                <h4 className="text-amber-400 mt-0 text-lg">event.preventDefault()</h4>
                <p className="text-sm text-slate-400 mt-2">
                  Used heavily on <code>&lt;form&gt;</code> submission events. Forms natively want
                  to reload the entire webpage and send a request to a server.{" "}
                  <code>preventDefault()</code> stops the reload, letting JavaScript gracefully
                  handle the extraction of data natively.
                </p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col">
                <h4 className="text-indigo-400 mt-0 text-lg">Event Bubbling & stopPropagation()</h4>
                <p className="text-sm text-slate-400 mt-2 mb-4">
                  When you click a button inside a card, the click event "bubbles up", triggering
                  any click events on the card, and then the page body. Calling{" "}
                  <code>event.stopPropagation()</code> safely kills the bubble so parent elements
                  don't falsely react.
                </p>
                <div className="mt-auto pt-4 border-t border-white/10 text-xs font-mono flex flex-col items-center justify-center space-y-1 opacity-70">
                  <div className="w-full text-center p-2 rounded border border-indigo-500/30">
                    Document
                  </div>
                  <ArrowUp className="text-indigo-400 w-4 h-4" />
                  <div className="w-4/5 text-center p-2 rounded border border-indigo-500/30">
                    div.card
                  </div>
                  <ArrowUp className="text-indigo-400 w-4 h-4" />
                  <div className="w-3/5 text-center p-2 rounded border border-indigo-500/80 bg-indigo-500/20 text-indigo-300">
                    Click &lt;button&gt;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <SearchCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">7. Diagnosis & Best Practices</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <ul className="space-y-4">
              <li>
                <strong className="text-white block">
                  <code>console.log()</code> & The DevTools
                </strong>
                Hit F12 (Inspect Element) in your browser. The "Console" tab is where your{" "}
                <code>console.log("data")</code> requests print out. It tells you exactly what line
                of JavaScript crashed and why.
              </li>
              <li>
                <strong className="text-white block">Accessing null DOM properties</strong>A common
                beginner trap: Using <code>document.getElementById("btn")</code> before the HTML has
                physically loaded on the screen will return <code>null</code>, crashing your script
                immediately when you try to attach an event listener to it.
              </li>
            </ul>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
