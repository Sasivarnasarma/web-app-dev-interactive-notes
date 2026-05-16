import { Component, Atom, LayoutTemplate, ArrowDownUp, Zap, RotateCw } from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section11Quiz } from "../data/quizzes/section11";

import type { SectionProps } from "../types";

export default function Section11({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={11}
      title="React Hooks & Lifecycle"
      subtitle="Understand the foundation of modern React. Create persistent state, fetch data with side effects, and master the component lifecycle."
      icon={<Component className="w-6 h-6" />}
      accentColor="fuchsia"
      quizId="sec-11"
      quizQuestions={section11Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <RotateCw className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">1. React Component Lifecycle</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Every React component goes through a specific lifecycle, consisting of three main
              phases. Class components used multiple different lifecycle methods, but modern
              functional components manage all these phases using the <code>useEffect</code> hook.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 relative">
                <strong className="text-emerald-400 text-lg block mb-2">1. Mounting</strong>
                <p className="text-sm text-slate-400 mb-6">
                  The component is created and added to the screen (DOM) for the first time.
                </p>
                <div className="absolute bottom-6 left-6 right-6 pt-preview border-t border-white/10 pt-4 mt-auto">
                  <span className="text-xs font-mono text-emerald-500/70 block">
                    Class: componentDidMount
                  </span>
                  <span className="text-xs font-mono text-emerald-400 block mt-1">
                    Hook: useEffect(..., [])
                  </span>
                </div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 relative">
                <strong className="text-blue-400 text-lg block mb-2">2. Updating</strong>
                <p className="text-sm text-slate-400 mb-6">
                  The component re-renders because its State or Props have changed.
                </p>
                <div className="absolute bottom-6 left-6 right-6 pt-preview border-t border-white/10 pt-4 mt-auto">
                  <span className="text-xs font-mono text-blue-500/70 block">
                    Class: componentDidUpdate
                  </span>
                  <span className="text-xs font-mono text-blue-400 block mt-1">
                    Hook: useEffect(..., [deps])
                  </span>
                </div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 relative">
                <strong className="text-red-400 text-lg block mb-2">3. Unmounting</strong>
                <p className="text-sm text-slate-400 mb-6">
                  The component is removed from the screen (DOM).
                </p>
                <div className="absolute bottom-6 left-6 right-6 pt-preview border-t border-white/10 pt-4 mt-auto">
                  <span className="text-xs font-mono text-red-500/70 block">
                    Class: componentWillUnmount
                  </span>
                  <span className="text-xs font-mono text-red-400 block mt-1">
                    Hook: Cleanup function
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-fuchsia-500 pl-4 py-2">
              <h4 className="text-white mt-0 font-medium pb-2">Rendering vs Re-rendering</h4>
              <ul className="text-sm text-slate-300 space-y-2 mt-2">
                <li>
                  <strong>Rendering:</strong> Preparing UI content for display in the browser
                  (Initial render).
                </li>
                <li>
                  <strong>Re-rendering:</strong> Updating changed parts of the DOM. Triggered ONLY
                  by <strong className="text-fuchsia-400">State Changes</strong> or parent
                  re-renders.
                </li>
                <li>
                  <strong className="text-red-400">Important:</strong> Changing local variables does{" "}
                  <em>NOT</em> trigger re-renders, and local variables do NOT persist between
                  renders. This is why we use State.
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
            <Atom className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">2. Rules of Hooks</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Hooks are special functions starting with <code>use...</code> that allow functional
              components to "hook into" React state and lifecycle features. They transformed modern
              React by replacing Class components. They follow strict rules:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-rose-500/10 p-6 rounded-2xl border border-rose-500/20">
                <h4 className="text-white mt-0 font-medium">Rule 1: Top Level Only</h4>
                <p className="text-sm text-slate-300 mt-2">
                  Never call hooks inside loops, conditions, or nested functions. React relies on
                  the exact order hooks are called.
                </p>
                <CodeBlock
                  code={`// WRONG
if (isReady) {
  const [data, setData] = useState();
}`}
                  title="BadPractice.tsx"
                />
              </div>

              <div className="bg-emerald-500/10 p-6 rounded-2xl border border-emerald-500/20">
                <h4 className="text-white mt-0 font-medium">Rule 2: React Functions Only</h4>
                <p className="text-sm text-slate-300 mt-2">
                  Hooks can only be called inside React Functional Components, or inside your own
                  Custom Hooks. Try calling one in a vanilla JS file, and it will fail.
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
            <ArrowDownUp className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">3. useState</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              State is data stored inside a component that changes over time and triggers UI updates
              when it changes. Without it, your app is static.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <CodeBlock
                  code={`import { useState } from 'react';

function Counter() {
  // [currentValue, updaterFunction]
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Clicks: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`}
                  title="Counter.tsx"
                />
              </div>
              <div className="space-y-4">
                <h4 className="text-white mt-0 font-medium border-b border-fuchsia-500/20 pb-2">
                  Common Beginner Mistakes
                </h4>
                <ul className="text-sm space-y-4 text-slate-300 list-disc ml-4">
                  <li>
                    <strong>Directly mutating state:</strong>
                    <br />
                    <code className="text-rose-400 bg-rose-900/30 px-1 py-0.5 rounded text-xs line-through">
                      count = count + 1;
                    </code>
                    <br />
                    Local changes don't trigger re-renders. Always use the setter:{" "}
                    <code className="text-emerald-400 bg-emerald-900/30 px-1 py-0.5 rounded text-xs">
                      setCount(count + 1);
                    </code>
                  </li>
                  <li>
                    <strong>Using Local Variables:</strong>
                    <br />
                    <code>let clicks = 0;</code> gets reset to 0 every single time the component
                    re-renders!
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
            <Zap className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">4. useEffect & Side Effects</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              A <strong>Side Effect</strong> is any operation outside React's rendering process.
              Examples: API requests, timers, DOM updates, event listeners. We manage these using{" "}
              <code>useEffect</code>.
            </p>

            <div className="mt-8 space-y-6">
              <h4 className="text-white mt-0 font-medium pb-2 border-b border-white/10 mb-4">
                Dependency Arrays (Crucial for Exams)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="bg-[#0d1117] p-6 rounded-2xl border border-white/10">
                  <strong className="text-[#0cf] block mb-2 font-mono">useEffect(..., [])</strong>
                  <p className="text-slate-400 mt-2 mb-4">
                    Empty array. Runs ONLY ONCE after initial mount. Perfect for initial API
                    fetches. Equivalent to <code>componentDidMount</code>.
                  </p>
                </div>
                <div className="bg-[#0d1117] p-6 rounded-2xl border border-white/10">
                  <strong className="text-purple-400 block mb-2 font-mono">
                    useEffect(..., [count])
                  </strong>
                  <p className="text-slate-400 mt-2 mb-4">
                    Runs on mount AND whenever <code>count</code> changes.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl mt-8">
              <h4 className="text-rose-400 mt-0 font-medium mb-2">The Infinite Loop Problem</h4>
              <p className="text-sm text-slate-300">
                If you update state inside a <code>useEffect</code> without a correct dependency
                array (like no array at all), it creates an infinite loop:
                <br />
                1. Render &rarr; 2. Effect Runs &rarr; 3. State Updates &rarr; 4. Re-render &rarr;
                5. Effect Runs &rarr; ... Forever.
              </p>
            </div>

            <div className="mt-8 bg-cyan-500/10 border-l-4 border-cyan-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-cyan-400 text-xl">💡</span> Lecturer's Insight: Build Your Own
                Hooks!
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                Hooks aren't just built-in magic. You can extract your own custom hooks to share{" "}
                <em>logic</em> (not UI) between components. If you find yourself writing the same{" "}
                <code>useEffect</code> to fetch data or listen to window resizes in multiple
                components, wrap it in a function starting with <code>use...</code> (like{" "}
                <code>useWindowSize</code> or <code>useFetch</code>). It keeps your components
                incredibly clean!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 font-medium border-b border-fuchsia-500/20 pb-2">
                  Cleanup Functions
                </h4>
                <p className="text-sm text-slate-400 mb-2">
                  Used to prevent memory leaks and unwanted background operations when a component
                  unmounts.
                </p>
                <ul className="text-sm space-y-2 text-slate-300 list-disc ml-4">
                  <li>Clearing Timeouts/Intervals</li>
                  <li>Removing Event Listeners</li>
                  <li>Canceling API requests</li>
                </ul>
                <p className="text-sm text-fuchsia-400 italic">
                  Equivalent to componentWillUnmount.
                </p>
              </div>
              <div>
                <CodeBlock
                  code={`useEffect(() => {
  const timer = setInterval(() => {
    console.log('Running');
  }, 1000);

  // Return a cleanup function
  return () => {
    clearInterval(timer); 
  };
}, []);`}
                  title="Cleanup.tsx"
                />
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-white mt-0 font-medium pb-2">
                Real-World: Fetching Data with useEffect
              </h4>
              <p className="text-sm text-slate-400 mb-4">
                A very common pattern is to fetch data from an API as soon as a component mounts.
                Since fetching is a Side Effect, it goes in <code>useEffect</code>.
              </p>
              <CodeBlock
                code={`import { useEffect, useState } from 'react';

function Users() {
  const [users, setUsers] = useState([]); // 1. Initial empty state

  useEffect(() => {
    // 2. Fetch data from API on mount
    fetch('https://api.example.com/users')
      .then(res => res.json())
      .then(data => setUsers(data)); // 3. Update state with data
  }, []); // <-- Empty array ensures it only fetches once

  return (
    <div>
      {users.map(user => <p key={user.id}>{user.name}</p>)}
    </div>
  );
}`}
                title="DataFetching.tsx"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <LayoutTemplate className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">5. Context API & useReducer</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <strong className="text-white text-lg">useContext</strong>
                  <span className="text-xs bg-fuchsia-500/20 text-fuchsia-400 px-2 py-0.5 rounded">
                    Global State
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  Reads and subscribes to Context. Solves <strong>Prop Drilling</strong> passing
                  props through many nested components—by providing direct access to global/shared
                  data (like themes or auth).
                </p>
                <CodeBlock
                  code={`const ThemeContext = createContext();

// Parent Provides Context
<ThemeContext.Provider value="dark">
  <Toolbar />
</ThemeContext.Provider>

// Child Consumes Context directly
function Toolbar() {
  const theme = useContext(ThemeContext);
  return <h1>{theme}</h1>;
}`}
                  title="Context.tsx"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <strong className="text-white text-lg">useReducer</strong>
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">
                    Complex Logic
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  An alternative to <code>useState</code>. It is best used for complex state logic,
                  usually involving multiple related state values, or when the next state depends
                  heavily on the previous one.
                </p>
                <CodeBlock
                  code={`const [state, dispatch] = useReducer(
  reducer, 
  initialState
);

// dispatch({ type: 'INCREMENT' });`}
                  title="Reducer.tsx"
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
