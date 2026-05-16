import {
  Atom,
  LayoutTemplate,
  ArrowDownUp,
  Zap,
  Component,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section10Quiz } from "../data/quizzes/section10";

import type { SectionProps } from "../types";

export default function Section10({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={10}
      title="React Fundamentals"
      subtitle="Dive into the modern frontend ecosystem. Build interactive, scalable user interfaces using components, state, and hooks."
      icon={<Atom className="w-6 h-6" />}
      accentColor="cyan"
      quizId="sec-10"
      quizQuestions={section10Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <LayoutTemplate className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction to React</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-cyan-500/20 pb-2">What is React?</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  React is a JavaScript <strong>library</strong> (not a full framework like Angular)
                  created by Facebook for building user interfaces. It focuses purely on the UI
                  layer, rendering components effectively. Modern frameworks like{" "}
                  <strong>Next.js</strong> are built on top of React to provide complete application
                  infrastructure.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-cyan-500/20 pb-2">
                  Why was it created?
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Before React, developers manually updated the browser DOM (e.g.,{" "}
                  <code>document.getElementById</code>). This got messy and slow for large apps.
                  React introduced Component-Based architecture and the <strong>Virtual DOM</strong>{" "}
                  to solve these issues.
                </p>
              </div>
            </div>

            <div className="mt-8 bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
              <h4 className="text-white m-0 pb-4">Essential Tooling & Environment</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="text-xs font-mono text-cyan-400 block mb-1">
                    Creation Command
                  </span>
                  <code className="text-sm">npx create-next-app@latest</code>
                </div>
                <div>
                  <span className="text-xs font-mono text-emerald-400 block mb-1">
                    Development Server
                  </span>
                  <code className="text-sm">npm run dev</code>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <span className="text-xs font-mono text-yellow-400 block mb-1">
                    Recommended Extensions
                  </span>
                  <p className="text-sm text-slate-400 m-0">
                    Prettier (Formatting), ESLint (Linting), ES7+ React/Redux Snippets.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-cyan-500/20 pb-2">
                  Next.js App Structure
                </h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <code className="text-cyan-400 bg-cyan-900/30 px-1 py-0.5 rounded">
                      node_modules/
                    </code>
                    : Installed packages.
                  </li>
                  <li>
                    <code className="text-cyan-400 bg-cyan-900/30 px-1 py-0.5 rounded">
                      public/
                    </code>
                    : Static assets (images).
                  </li>
                  <li>
                    <code className="text-cyan-400 bg-cyan-900/30 px-1 py-0.5 rounded">
                      package.json
                    </code>
                    : Project config & dependencies.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-cyan-500/20 pb-2">
                  Pages vs Layouts
                </h4>
                <p className="text-sm text-slate-400 mb-2">In the App Router:</p>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <code className="text-emerald-400 bg-emerald-900/30 px-1 py-0.5 rounded">
                      app/page.tsx
                    </code>
                    : Represents an individual route/URL.
                  </li>
                  <li>
                    <code className="text-emerald-400 bg-emerald-900/30 px-1 py-0.5 rounded">
                      app/layout.tsx
                    </code>
                    : Shared UI around pages (like Navbars, Footers, Theme Providers).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Component className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">2. Components & JSX</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Functional vs Class Components</h4>
                <p className="text-sm text-slate-400">
                  Historically, complex logic required Class components. Today, Functional
                  components with <strong>Hooks</strong> are the standard because they are cleaner
                  and lack boilerplate.
                </p>
                <ul className="text-sm text-slate-400 space-y-2">
                  <li>
                    <strong>Rule:</strong> Component names MUST start with a Capital letter (
                    <code>&lt;Button /&gt;</code>, not <code>&lt;button /&gt;</code>).
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">JSX (JavaScript XML)</h4>
                <p className="text-sm text-slate-400">
                  JSX allows us to write HTML-like syntax directly inside JavaScript. Behind the
                  scenes, it's compiled to vanilla JS function calls.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white mt-0 border-b border-cyan-500/20 pb-2">
                  Anatomy of a Component
                </h4>
                <ol className="text-sm text-slate-300 space-y-2 ml-4 list-decimal mt-4">
                  <li>
                    <strong>Imports:</strong> Bring in hooks, sub-components, or styles.
                  </li>
                  <li>
                    <strong>Props:</strong> Data coming from parent components.
                  </li>
                  <li>
                    <strong>State & Variables:</strong> Local changing data.
                  </li>
                  <li>
                    <strong>Functions:</strong> Event handlers and API calls.
                  </li>
                  <li>
                    <strong>Return:</strong> The JSX UI to render.
                  </li>
                  <li>
                    <strong>Export:</strong> Share the component for reuse.
                  </li>
                </ol>
              </div>
              <CodeBlock
                code={`// 1. Imports
import { useState } from "react";

// 6. Export -> 2. Props
export default function Welcome({ name }) {
  // 3. State
  const [greeting, setGreeting] = useState("Hello");

  // 4. Functions
  const reset = () => setGreeting("Hi");

  // 5. Return JSX
  return (
    <div onClick={reset}>
      <h1>{greeting}, {name}!</h1>
    </div>
  );
}`}
                title="Welcome.tsx"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ArrowDownUp className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">3. Data Flow: Props & State</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Props */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <h4 className="text-pink-400 m-0 font-mono text-lg mb-2">Props (Properties)</h4>
                <p className="text-sm text-slate-300 mb-4">
                  Inputs passed from parent to child. They are strictly <strong>Read-Only</strong>{" "}
                  (immutable) from the child's perspective.
                </p>
                <CodeBlock
                  code={`// Parent
<UserCard name="John" age={25} />

// Child
function UserCard(props) {
  return <h1>{props.name}</h1>;
}`}
                  title="Props"
                />
              </div>

              {/* State */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <h4 className="text-emerald-400 m-0 font-mono text-lg mb-2">State (useState)</h4>
                <p className="text-sm text-slate-300 mb-4">
                  Dynamic data local to a component. When State changes, React{" "}
                  <strong>automatically re-renders</strong> the component to reflect new data.
                </p>
                <CodeBlock
                  code={`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`}
                  title="State"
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
            <Zap className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">4. Hooks & Side Effects</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-slate-400 text-sm">
              <strong>Hooks</strong> are special functions introduced in React 16.8 that allow
              functional components to "hook into" React state and lifecycle features.
            </p>

            <div className="mt-8">
              <h4 className="text-white mt-0 border-b border-white/10 pb-2">Component Lifecycle</h4>
              <p className="text-sm text-slate-400 mb-4">
                Every component goes through three main phases. Class components used multiple
                methods (like <code>componentDidMount</code>) to manage this. Functional components
                handle all three via the <code>useEffect</code> hook.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <strong className="text-emerald-400">1. Mounting:</strong>
                  <span className="block mt-1 text-sm text-slate-300">
                    Component is first added to the DOM.
                  </span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <strong className="text-blue-400">2. Updating:</strong>
                  <span className="block mt-1 text-sm text-slate-300">
                    State or Props change, triggering a re-render.
                  </span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <strong className="text-red-400">3. Unmounting:</strong>
                  <span className="block mt-1 text-sm text-slate-300">
                    Component is removed from the DOM.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <h4 className="text-white mt-0 border-b border-white/10 pb-2">
                  The useEffect Hook
                </h4>
                <p className="text-sm text-slate-400">
                  Used for side effects: API calls, timers, manual DOM updates. The{" "}
                  <strong>Dependency Array</strong> controls exactly when it runs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="bg-[#0cf]/10 p-4 rounded-xl border border-[#0cf]/20">
                  <strong className="text-[#0cf] block mb-2">Runs Once (Mount)</strong>
                  <code>useEffect(..., [])</code>
                  <p className="text-slate-400 mt-2">
                    Empty array. Perfect for initial API fetches.
                  </p>
                </div>
                <div className="bg-purple-500/10 p-4 rounded-xl border border-purple-500/20">
                  <strong className="text-purple-400 block mb-2">Runs on Dependency Change</strong>
                  <code>useEffect(..., [id])</code>
                  <p className="text-slate-400 mt-2">Runs on mount AND whenever `id` changes.</p>
                </div>
                <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/20">
                  <strong className="text-red-400 block mb-2">Infinite Loop Warning</strong>
                  <code>useEffect(() ={">"} setCount(count + 1), [count])</code>
                  <p className="text-slate-400 mt-2">
                    Setting state inside effect triggers it again forever.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white/5 p-6 rounded-2xl border border-white/10">
              <h4 className="text-white mt-0 mb-4">Cleanup Functions</h4>
              <p className="text-sm text-slate-400 mb-4">
                Return a function from <code>useEffect</code> to clean up timers or listeners when
                the component unmounts.
              </p>
              <CodeBlock
                code={`useEffect(() => {
  const timer = setInterval(() => console.log('Ping'), 1000);
  
  // Cleanup function runs on unmount
  return () => clearInterval(timer);
}, []);`}
                title="Cleanup.tsx"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">5. Context API, Virtual DOM & TS</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 font-medium">Prop Drilling & Context API</h4>
                <p className="text-sm text-slate-400">
                  <strong>Prop Drilling</strong> happens when props are passed deeply through
                  multiple components that don't need them, just to reach a deeply nested child
                  component.
                </p>
                <p className="text-sm text-slate-400">
                  The <strong>Context API</strong> naturally solves this by creating a global state
                  that any component can access directly.
                </p>
                <CodeBlock
                  code={`// 1. Create Context
export const AuthContext = createContext();

// 2. Provide Context
<AuthContext.Provider value={{ user: "Alice" }}>
  <App />
</AuthContext.Provider>

// 3. Consume Context (Deep in App)
const { user } = useContext(AuthContext);`}
                  title="Context.tsx"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 font-medium">The Virtual DOM</h4>
                <p className="text-sm text-slate-400">
                  React creates a lightweight exact copy of the actual DOM in memory. When state
                  changes, it generates a new Virtual DOM, runs a "diffing" algorithm to compare
                  differences, and then applies <em>only</em> the changed elements to the real
                  browser DOM. This is extremely fast.
                </p>
                <div className="flex items-center justify-between text-xs font-mono mt-6 p-4 bg-white/5 rounded-xl border border-white/10 gap-2">
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-300 rounded text-center flex-1">
                    State
                    <br />
                    Changes
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded text-center flex-1">
                    New
                    <br />
                    Virtual DOM
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded text-center flex-1">
                    Apply
                    <br />
                    to Real DOM
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-cyan-500 pl-4 py-2">
              <h4 className="text-white mt-0">React + TypeScript Advantages</h4>
              <ul className="text-sm text-cyan-100/70 space-y-2 mt-4">
                <li>Detects prop/state type errors during development instead of runtime.</li>
                <li>Provides incredibly powerful IDE autocomplete for Component Props.</li>
                <li>Acts as living documentation for your component structures.</li>
              </ul>
            </div>

            <div className="mt-8 bg-cyan-500/10 border border-cyan-500/20 p-6 rounded-2xl">
              <h4 className="text-white m-0 flex items-center gap-2 mb-4">
                <span className="text-cyan-400 text-xl">💡</span> Lecturer's Insight: Global State
                Management
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                While the <strong>Context API</strong> is excellent for simple, low-frequency
                updates (like light/dark theme or language preference), it can cause performance
                issues if used for high-frequency data because anytime the Context value changes,{" "}
                <em>every component</em> consuming it must re-render!
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                For complex applications with heavy shared state, engineers typically reach for
                dedicated <strong>State Management Libraries</strong>:
              </p>
              <ul className="text-sm text-slate-300 space-y-3">
                <li>
                  <strong className="text-fuchsia-400">Redux:</strong> The historically massive
                  giant. Heavily structured, very verbose, but incredibly predictable and great for
                  gigantic enterprise apps.
                </li>
                <li>
                  <strong className="text-yellow-400">Zustand:</strong> The modern favorite. It
                  provides a tiny, fast, and extremely simple hook-based alternative to Redux
                  without the massive boilerplate.
                </li>
                <li>
                  <strong className="text-emerald-400">TanStack Query:</strong> Used specifically
                  for "Server State" (API fetching, caching, loading states) rather than UI state.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
