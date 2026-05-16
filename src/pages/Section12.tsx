import { Layers, Drill, Route, ArrowRight, Workflow, Box } from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section12Quiz } from "../data/quizzes/section12";

import type { SectionProps } from "../types";

export default function Section12({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={12}
      title="React Context API"
      subtitle={
        'Effectively manage global and shared state. Solve "prop drilling" by directly providing and consuming application-wide data across nested component trees.'
      }
      icon={<Layers className="w-6 h-6" />}
      accentColor="amber"
      quizId="sec-12"
      quizQuestions={section12Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Drill className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">1. The Problem: Prop Drilling</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Normally in React, data flows strictly downwards from Parent to Child via{" "}
              <strong>Props</strong>. But in large applications, you might need to pass data through
              multiple layers of intermediate components that don't even use it, just to reach a
              deeply nested child. This is called <strong>Prop Drilling</strong>.
            </p>

            <div className="flex flex-col md:flex-row items-center gap-8 mb-8 p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex w-full md:w-1/2 flex-col gap-2 font-mono text-xs items-center opacity-70">
                <div className="w-full text-center p-3 rounded-lg border border-red-500/30">
                  App <span className="text-red-400 ml-2">user=&#123;user&#125;</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
                <div className="w-4/5 text-center p-3 rounded-lg border border-red-500/30">
                  Layout <span className="text-red-400 ml-2">user=&#123;user&#125;</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
                <div className="w-3/5 text-center p-3 rounded-lg border border-red-500/30">
                  Sidebar <span className="text-red-400 ml-2">user=&#123;user&#125;</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
                <div className="w-1/2 text-center p-3 rounded-lg border border-amber-500/80 bg-amber-500/20 text-amber-300">
                  Profile <span className="ml-2">user.name</span>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h4 className="text-white mt-0 mb-2">Why is it bad?</h4>
                <ul className="text-sm text-slate-400 space-y-2 list-none p-0 m-0">
                  <li>
                    <strong className="text-rose-400">✗</strong> Overcomplicates intermediate
                    components.
                  </li>
                  <li>
                    <strong className="text-rose-400">✗</strong> Harder to maintain and refactor.
                  </li>
                  <li>
                    <strong className="text-rose-400">✗</strong> Leads to unnecessary boilerplate
                    copy-pasting.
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
            <Route className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">2. The Solution: Context API</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              The <strong>Context API</strong> is a built-in React feature that allows you to share
              data across components without manually passing props through every layer. It creates
              a global "pool" of data that any subscribed component can tap directly into.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm mb-8">
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <strong className="text-amber-400 text-lg block mb-2 font-mono">
                  1. createContext
                </strong>
                <p className="text-slate-400">
                  Initializes the Context container and optionally sets a default fallback value.
                </p>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <strong className="text-blue-400 text-lg block mb-2 font-mono">2. Provider</strong>
                <p className="text-slate-400">
                  A wrapper component that acts as the source of truth, passing its{" "}
                  <code>value</code> to all children below.
                </p>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <strong className="text-emerald-400 text-lg block mb-2 font-mono">
                  3. useContext
                </strong>
                <p className="text-slate-400">
                  The Hook that lets any nested child directly access the provided value.
                </p>
              </div>
            </div>

            <h4 className="text-white">Example: Global Theme Context</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 items-start">
              <div>
                <CodeBlock
                  code={`import { createContext, useContext, useState } from 'react';

// 1. Create Context
export const ThemeContext = createContext('light');

export default function App() {
  const [theme, setTheme] = useState('dark');
  
  return (
    // 2. Wrap app with Provider
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Dashboard />
    </ThemeContext.Provider>
  );
}`}
                  title="App.tsx"
                />
              </div>
              <div>
                <CodeBlock
                  code={`import { useContext } from 'react';
import { ThemeContext } from './App';

export default function Dashboard() {
  // 3. Directly Consume Context!
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className={theme === 'dark' ? 'bg-black' : 'bg-white'}>
      <p>Current Theme: {theme}</p>
      <button onClick={() => setTheme('light')}>
         Light Mode
      </button>
    </div>
  );
}`}
                  title="Dashboard.tsx"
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
            <Box className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">
              3. Context Architecture & Comparisons
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden">
                <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <strong className="text-indigo-400">Context API vs Props</strong>
                </div>
                <div className="p-4">
                  <ul className="text-sm space-y-3 m-0 p-0 list-none text-slate-400">
                    <li className="flex gap-2">
                      <span className="text-emerald-400 shrink-0">Props:</span> Parent → Child only.
                      Causes prop drilling. Best for small component-level data.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-400 shrink-0">Context:</span> Shared/global access
                      anywhere. Eliminates prop drilling. Best for global application data.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden">
                <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <strong className="text-indigo-400">Context API vs Redux</strong>
                </div>
                <div className="p-4">
                  <ul className="text-sm space-y-3 m-0 p-0 list-none text-slate-400">
                    <li className="flex gap-2">
                      <span className="text-amber-400 shrink-0">Context:</span> Built into React.
                      Simpler, less boilerplate. Great for small/medium apps.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-400 shrink-0">Redux:</span> External library. More
                      advanced, complex setup. Better for large enterprise apps.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h4 className="text-white mt-0 font-medium">Context Folder Structure</h4>
              <p className="text-sm text-slate-400">
                Large projects usually organize contexts in a dedicated folder to keep the
                architecture clean.
              </p>
              <CodeBlock
                code={`src/
 ├── context/
 │    ├── AuthContext.jsx
 │    ├── ThemeContext.jsx
 │    ├── CartContext.jsx
 │    └── LanguageContext.jsx`}
                title="Folder Structure"
              />
            </div>

            <div className="bg-indigo-500/10 p-6 rounded-2xl border border-indigo-500/20">
              <h4 className="text-white mt-0 font-medium mb-2">Context API with useReducer</h4>
              <p className="text-sm text-indigo-300">
                For extremely complex state management (like a shopping cart with many actions),
                developers often combine the <code>Context API</code> with the{" "}
                <code>useReducer</code> hook inside the Context Provider.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Workflow className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">
              4. Real-World Use Cases & Performance
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Context should not be used for <em>everything</em>—local state (<code>useState</code>)
              should still handle UI states like "is this button hovered" or "is this dropdown
              open". But Context excels at <strong>Application-Wide Shared State</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <strong className="text-white block mb-1">🔐 AuthContext</strong>
                <span className="text-sm text-slate-400">
                  Stores current user info, login status, and auth JWT tokens. Needed universally
                  across views.
                </span>
              </div>
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <strong className="text-white block mb-1">🌗 ThemeContext</strong>
                <span className="text-sm text-slate-400">
                  Stores 'light' or 'dark' mode. Needed universally to style the UI elements.
                </span>
              </div>
              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                <strong className="text-white block mb-1">🛒 CartContext</strong>
                <span className="text-sm text-slate-400">
                  Stores shopping cart items for an e-commerce app, visible across different pages.
                </span>
              </div>
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                <strong className="text-white block mb-1">🌐 LanguageContext</strong>
                <span className="text-sm text-slate-400">
                  Stores the user's current locale (e.g., "en", "es"). Needed to translate global
                  text.
                </span>
              </div>
            </div>

            <div className="mt-12 bg-[#0d1117] border border-white/10 rounded-2xl p-6">
              <h4 className="text-amber-400 mt-0 font-medium pb-2 border-b border-white/10 mb-4">
                Limits & Performance
              </h4>
              <ul className="text-sm text-slate-300 space-y-3 mt-2 list-disc ml-4">
                <li>
                  <strong>Excessive Re-renders:</strong> Whenever the Context <code>value</code>{" "}
                  changes, <em>every</em> component hooked into it will re-render natively.
                </li>
                <li>
                  <strong>Split Your Contexts:</strong> Don't make one giant{" "}
                  <code>&lt;GlobalContext&gt;</code>. If a user toggles Dark Mode, you don't want
                  the Auth mechanism or Shopping Cart to re-render. Logically split them:{" "}
                  <code>&lt;AuthProvider&gt; &lt;ThemeProvider&gt; ...</code>
                </li>
              </ul>

              <h4 className="text-red-400 mt-8 font-medium pb-2 border-b border-white/10 mb-4">
                Common Beginner Mistakes
              </h4>
              <ul className="text-sm text-slate-300 space-y-3 mt-2 list-disc ml-4">
                <li>
                  <strong>Using Context Everywhere:</strong> Not all data needs global access! Local
                  states usually suffice.
                </li>
                <li>
                  <strong>Forgetting Provider Wrapping:</strong> If you try to consume Context but
                  forgot the <code>&lt;Provider&gt;</code>, <code>useContext</code> silently returns
                  the default value.
                </li>
                <li>
                  <strong>Confusing Context with Database Storage:</strong> Context only stores{" "}
                  <em>temporary</em> application state. It resets completely on browser refresh!
                </li>
              </ul>
            </div>

            <div className="mt-8 bg-teal-500/10 border-l-4 border-teal-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-teal-400 text-xl">💡</span> Lecturer's Insight: Keep Providers
                Low
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                Because a change in Context value re-renders <em>all</em> consumers, you should wrap
                your <code>&lt;Provider&gt;</code> as deeply in the component tree as possible. If
                only the Sidebar and its children need a specific Context, don't wrap the entire{" "}
                <code>&lt;App&gt;</code> in it. Wrap it only around the <code>&lt;Sidebar&gt;</code>
                . This minimizes unnecessary re-renders in other parts of the app!
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
