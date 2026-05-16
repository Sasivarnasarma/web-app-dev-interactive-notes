import {
  FileCode,
  AlertTriangle,
  Blocks,
  Code2,
  ReplaceAll,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section6Quiz } from "../data/quizzes/section6";

import type { SectionProps } from "../types";

export default function Section6({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={6}
      title="TypeScript & Advanced JS"
      subtitle="Scale your applications with safety. Learn why TypeScript is the industry standard for writing maintainable, bug-free applications."
      icon={<FileCode className="w-6 h-6" />}
      accentColor="blue"
      quizId="sec-6"
      quizQuestions={section6Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction to TypeScript</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">What is TypeScript?</h4>
                <p className="text-sm text-slate-400">
                  TypeScript is an open-source programming language developed by Microsoft. It is a{" "}
                  <strong>superset of JavaScript</strong> that adds <em>static typing</em>. It
                  compiles down to normal JavaScript before running in the browser.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Why use it?</h4>
                <p className="text-sm text-slate-400">
                  JavaScript's dynamic typing causes unpredictable runtime bugs at scale. TypeScript
                  catches these errors <strong>at compile-time</strong>, allowing IDEs to offer
                  auto-completion and ensuring data shapes remain consistent.
                </p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-slate-700 pl-4 py-2">
              <h4 className="text-blue-400 m-0">The Core Flow</h4>
              <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono mt-4 p-4 bg-white/5 rounded-xl border border-white/10 gap-2 text-center">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded flex-1 w-full">
                  TypeScript <code>.ts</code>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 rounded flex-1 w-full">
                  <code>tsc</code> (Compiler)
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded flex-1 w-full">
                  JavaScript <code>.js</code>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <h4 className="text-white mt-0">Installation & Compilation</h4>
              <CodeBlock
                code={`# Install globally
npm install -g typescript

# Check version
tsc -v

# Compile a file (generates app.js)
tsc app.ts`}
                title="Terminal"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Code2 className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl text-white font-medium">2. Types & Annotations</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Primitives & Collections</h4>
                <CodeBlock
                  code={`// Primitives
let age: number = 25;
let username: string = "John";
let isActive: boolean = true;

// Arrays
let scores: number[] = [10, 20, 30];

// Tuples (Fixed-length typed arrays)
let user: [string, number];
user = ["John", 25];

// Enums (Named constants)
enum Role { Admin, User, Guest }
let myRole: Role = Role.Admin;`}
                  title="Basics.ts"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">The 'any' & 'unknown' Types</h4>
                <p className="text-sm text-slate-400 mb-2">
                  Avoid <code>any</code> at all costs; it completely disables type-checking.
                </p>
                <CodeBlock
                  code={`let value: any = 10;
value = "Hello"; // No error

// Better alternative:
let safeValue: unknown;
// Forces you to type-check before use`}
                  title="Safety"
                />
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-white mt-0 mb-4">Functions & Type Inference</h4>
              <p className="text-sm text-slate-400 mb-4">
                TypeScript often infers the type automatically. But for functions, it is best
                practice to define parameter and return types.
              </p>
              <CodeBlock
                code={`function add(a: number, b: number): number {
    return a + b;
}

// Arrow function syntax:
const multiply = (a: number, b: number): number => a * b;

// Optional parameter (notice the ?)
function greet(name?: string) {
    console.log(name || "Guest");
}

// Default parameter
function login(user: string = "Guest") {
    console.log("Logged in as: ", user);
}`}
                title="Functions.ts"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Blocks className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl text-white font-medium">3. Interfaces & Aliases</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Interfaces</h4>
                <p className="text-sm text-slate-400">
                  Interfaces define the strict geometric shape of an Object. This is deeply crucial
                  in React and APIs.
                </p>
                <CodeBlock
                  code={`interface User {
  id: number;
  name: string;
  isActive?: boolean; // Optional property
}

const currentUser: User = {
  id: 1,
  name: "Alice"
};`}
                  title="User.ts"
                />
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-white mt-0">Type Aliases & Unions</h4>
                  <p className="text-sm text-slate-400">
                    Types can define unions (either A or B) and exact literals.
                  </p>
                </div>
                <CodeBlock
                  code={`type ID = string | number;

// Literal Type
let role: "admin" | "user" | "guest";
role = "admin"; // OK
// role = "super" -> Error`}
                  title="Types.ts"
                />
              </div>
            </div>

            <div className="mt-8 bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-blue-400 text-xl">💡</span> Lecturer's Insight: Interface vs
                Type
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                You might wonder:{" "}
                <em>
                  "When do I use <code>interface</code> and when do I use <code>type</code>?"
                </em>
              </p>
              <ul className="text-sm space-y-2 text-slate-300 mt-4 ml-4 list-disc">
                <li>
                  Use <strong>Interfaces</strong> for objects and when you want to take advantage of
                  "declaration merging" (defining it twice will merge them). They are great for
                  defining API responses and class models.
                </li>
                <li>
                  Use <strong>Types</strong> when you need Unions (<code>A | B</code>),
                  Intersections (<code>A & B</code>), or when typing primitives and arrays.
                </li>
                <li>
                  <strong>Rule of thumb:</strong> Start with <code>interface</code> for objects. If
                  you need something more complex like a Union, switch to <code>type</code>.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ReplaceAll className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl text-white font-medium">4. Generics & Classes</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <h4 className="text-white mt-0">Generics</h4>
            <p className="text-sm text-slate-400 w-full mb-4">
              Generics allow you to write reusable code that can work over a variety of types rather
              than a single one, effectively passing the "Type" in as a variable.
            </p>
            <CodeBlock
              code={`function identity<T>(value: T): T {
  return value;
}

const idString = identity<string>("Hello");
const idNum = identity<number>(42);`}
              title="Generics.ts"
            />

            <div className="bg-white/5 border border-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-white mt-0">Classes & Access Modifiers</h4>
              <ul className="text-sm space-y-2 mt-4 text-slate-300">
                <li>
                  <strong className="text-emerald-400">public</strong> : Accessible everywhere
                  (default).
                </li>
                <li>
                  <strong className="text-emerald-400">private</strong> : Accessible only within the
                  class definition itself.
                </li>
                <li>
                  <strong className="text-emerald-400">protected</strong> : Accessible within the
                  class and inherited subclasses.
                </li>
              </ul>
              <CodeBlock
                code={`class Person {
  public name: string;
  private age: number; // Hidden from outside access

  constructor(name: string, age: number) {
      this.name = name;
      this.age = age;
  }
}`}
                title="OOP.ts"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">
              5. Setup, Ecosystem & Best Practices
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">tsconfig.json</h4>
                <p className="text-sm text-slate-400">
                  Configures how the compiler (<code>tsc</code>) behaves. You should almost always
                  enable <code>"strict": true</code>.
                </p>
                <CodeBlock
                  code={`{
  "compilerOptions": {
    "target": "ES6", // JS Version
    "module": "CommonJS", // Module system
    "strict": true, // Stronger type checking
    "outDir": "./dist" // Output folder
  }
}`}
                  title="Config"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Ecosystem (React & Backend)</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-emerald-400">React + TS:</strong> Extensively used for
                    safer component props, better structuring, and improved autocompletion.
                  </li>
                  <li>
                    <strong className="text-emerald-400">Node.js + TS:</strong> Used with frameworks
                    like Express and NestJS for safer APIs and scalable backends.
                  </li>
                </ul>

                <h4 className="text-white mt-6">Common Beginner Mistakes</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-red-400">
                      Overusing <code>any</code>:
                    </strong>{" "}
                    Completely removes the purpose and safety of TypeScript.
                  </li>
                  <li>
                    <strong className="text-red-400">Ignoring Compiler Errors:</strong> Can still
                    run if forced, but defeats the point and causes runtime bugs.
                  </li>
                  <li>
                    <strong className="text-red-400">Forgetting Compilation:</strong> Trying to run
                    `node app.ts` instead of compiling to `.js` first (without tools like
                    `ts-node`).
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-white mt-0">Best Practices Summary</h4>
              <ul className="text-sm space-y-3 mt-4 text-slate-300 columns-1 sm:columns-2">
                <li>
                  <strong className="text-blue-400">Enable Strict Mode:</strong> Catches more
                  potential errors.
                </li>
                <li>
                  <strong className="text-blue-400">Use Interfaces:</strong> Define clear object
                  structures.
                </li>
                <li>
                  <strong className="text-blue-400">Let Inference Work:</strong> No need to type
                  every simple primitive.
                </li>
                <li>
                  <strong className="text-blue-400">Compile Time vs Runtime:</strong> TS validates
                  at compile-time, not runtime!
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
