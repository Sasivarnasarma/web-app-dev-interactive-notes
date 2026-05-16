import {
  Building2,
  Box,
  Layers,
  FolderTree,
  Shuffle,
  ArrowRight,
  User,
  Database,
  CheckCircle2,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section9Quiz } from "../data/quizzes/section9";

import type { SectionProps } from "../types";

export default function Section9({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={9}
      title="MVC Architecture"
      subtitle="Bring order to chaos. Learn to separate concerns using the Model-View-Controller design pattern for building scalable server-side systems."
      icon={<Building2 className="w-6 h-6" />}
      accentColor="indigo"
      quizId="sec-9"
      quizQuestions={section9Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">1. Principles of Architecture</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-indigo-500/20 pb-2">
                  Why Architecture Matters
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Without architecture, all your logic (database queries, routing, data processing,
                  formatting) lives in one giant file. This makes your application difficult to
                  scale, hard to maintain, and nearly impossible for a team of developers to
                  collaborate on.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-indigo-500/20 pb-2">
                  Separation of Concerns
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  <strong>Separation of concerns</strong> is the principle of dividing your
                  application into distinct sections, where each section handles a specific,
                  isolated responsibility. MVC is the most popular way to achieve this on the
                  backend.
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
            <Box className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">2. The MVC Layers</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Model */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col gap-3">
                <h4 className="text-indigo-400 m-0 font-mono text-lg flex items-center justify-between">
                  Model <span className="opacity-30">M</span>
                </h4>
                <ul className="text-sm space-y-2 mt-2 text-slate-300">
                  <li>Handles Data & State</li>
                  <li>Business Logic</li>
                  <li>Database Queries</li>
                  <li>Validations</li>
                </ul>
                <CodeBlock
                  code={`// User.js
User.findById = (id) => {
  return db.query('...');
}`}
                  title="Model"
                />
              </div>

              {/* View */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col gap-3">
                <h4 className="text-pink-400 m-0 font-mono text-lg flex items-center justify-between">
                  View <span className="opacity-30">V</span>
                </h4>
                <ul className="text-sm space-y-2 mt-2 text-slate-300">
                  <li>Presentation Layer</li>
                  <li>Renders HTML / UI</li>
                  <li>In APIs: Formats JSON</li>
                  <li>Has no business logic</li>
                </ul>
                <CodeBlock
                  code={`// In modern APIs
{
  "name": "John"
}`}
                  title="JSON output"
                />
              </div>

              {/* Controller */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col gap-3">
                <h4 className="text-emerald-400 m-0 font-mono text-lg flex items-center justify-between">
                  Controller <span className="opacity-30">C</span>
                </h4>
                <ul className="text-sm space-y-2 mt-2 text-slate-300">
                  <li>Request Handler</li>
                  <li>Coordinates Flow</li>
                  <li>Asks Model for Data</li>
                  <li>Sends Data to View</li>
                </ul>
                <CodeBlock
                  code={`// userController.js
getProfile(req, res) {
  const data = User.get();
  res.json(data);
}`}
                  title="Controller"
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
            <Shuffle className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">3. Request Flow & Express Structure</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="flex flex-col gap-4">
              <p className="text-lg text-slate-400">How MVC processes an incoming request:</p>

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 bg-white/5 p-6 rounded-2xl border border-white/10 text-xs font-mono mb-4 text-center">
                <div className="flex flex-col items-center gap-2 text-slate-400 w-full sm:w-auto">
                  <User className="w-5 h-5" />
                  <span>Client</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 mx-2 rotate-90 sm:rotate-0" />
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded-lg w-full sm:w-auto">
                  Controller
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 mx-2 rotate-90 sm:rotate-0" />
                <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 p-3 rounded-lg w-full sm:w-auto">
                  Model
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 mx-2 rotate-90 sm:rotate-0" />
                <div className="flex flex-col items-center gap-2 text-slate-400 w-full sm:w-auto">
                  <Database className="w-5 h-5" />
                  <span>DB</span>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-[#0d1117] border border-white/10 rounded-2xl p-6 font-mono text-sm">
              <div className="text-green-400 mb-4">// Common MVC Folder Structure</div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-slate-500" /> src/
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <FolderTree className="w-4 h-4 text-blue-400" /> controllers/{" "}
                  <span className="text-slate-500 text-xs ml-2">
                    // Request handling (userController.js)
                  </span>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <FolderTree className="w-4 h-4 text-yellow-400" /> models/{" "}
                  <span className="text-slate-500 text-xs ml-2">
                    // Database operations (User.js)
                  </span>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <FolderTree className="w-4 h-4 text-pink-400" /> views/{" "}
                  <span className="text-slate-500 text-xs ml-2">
                    // Templates (or handled by React!)
                  </span>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <FolderTree className="w-4 h-4 text-emerald-400" /> routes/{" "}
                  <span className="text-slate-500 text-xs ml-2">
                    // Maps URLs to Controllers (userRoutes.js)
                  </span>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <FolderTree className="w-4 h-4 text-slate-400" /> middleware/{" "}
                  <span className="text-slate-500 text-xs ml-2">// Authentication, Validation</span>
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
            <CheckCircle2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">
              4. Advanced Patterns: Thin Controllers & Services
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="mt-0 border-b text-red-400 border-red-500/20 pb-2">
                  "Fat" Controllers (Bad)
                </h4>
                <p className="text-sm text-slate-400">
                  A controller is "fat" if it contains massive blocks of business logic, complex
                  data transformations, and direct database queries inside of the request handler.
                  This makes the code very hard to re-use or test cleanly.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="mt-0 border-b text-emerald-400 border-emerald-500/20 pb-2">
                  "Thin" Controllers (Good)
                </h4>
                <p className="text-sm text-slate-400">
                  A "thin" controller only does three things: extracts data from the Request
                  (params, body), calls a Model or Service to process the data, and returns the
                  Response. It delegates the heavy lifting.
                </p>
              </div>
            </div>

            <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl mt-8">
              <h4 className="text-indigo-400 mt-0 mb-2">
                The Service Layer <em>(Enterprise Pattern)</em>
              </h4>
              <p className="text-sm text-slate-300">
                In very large applications, even Models can become bloated. A{" "}
                <strong>Service Layer</strong> is introduced to handle pure <em>business logic</em>.
                <br />
                <br />
                <code className="text-indigo-300 bg-indigo-900/30 px-2 py-1 rounded">
                  Controller
                </code>{" "}
                &rarr;{" "}
                <code className="text-emerald-300 bg-emerald-900/30 px-2 py-1 rounded">
                  Service (Business Logic)
                </code>{" "}
                &rarr;{" "}
                <code className="text-pink-300 bg-pink-900/30 px-2 py-1 rounded">
                  Model (DB Only)
                </code>
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">5. Pros, Cons & Best Practices</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-white/10 pb-2">
                  Advantages & Disadvantages
                </h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-emerald-400">Pros:</strong> Better organization, easier
                    debugging, seamless team collaboration, scalable, and highly testable.
                  </li>
                  <li>
                    <strong className="text-red-400">Cons:</strong> More initial setup required, can
                    feel like overkill for very small or simple projects, requires strict
                    architectural discipline.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-white/10 pb-2">
                  Common Beginner Mistakes
                </h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-indigo-400">Mixing Responsibilities:</strong> e.g.,
                    Putting database queries (Model logic) directly inside the formatting functions
                    (Views).
                  </li>
                  <li>
                    <strong className="text-indigo-400">Duplicate Logic:</strong> Copy/pasting the
                    same business logic in multiple controllers instead of making a shared service
                    or model method.
                  </li>
                  <li>
                    <strong className="text-indigo-400">Messy Architecture:</strong> Dumping
                    everything in <code>server.js</code> instead of creating dedicated folders.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-white/5 p-6 rounded-2xl border border-white/5">
              <h4 className="text-white mt-0 mb-4">Backend MVC vs Frontend Components (React)</h4>
              <p className="text-sm text-slate-400">
                Modern frontend frameworks like React use a{" "}
                <strong>Component-Based Architecture</strong>, where HTML, CSS, and localized logic
                are grouped tightly into reusable pieces. Meanwhile, Backend systems still heavily
                rely on <strong>MVC</strong>. Both architectures emphasize{" "}
                <em>separation of concerns</em> and <em>maintainability</em>, but they apply them in
                different ways depending on the environment.
              </p>
            </div>

            <div className="mt-8 bg-indigo-500/10 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-indigo-400 text-xl">💡</span> Lecturer's Insight: Monoliths vs
                Microservices
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                MVC is a pattern typically used inside a single codebase. When the entire
                application (User Auth, Payments, Inventory, Logistics) lives in one massive MVC
                project, we call it a <strong>Monolith</strong>.
              </p>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                As companies like Netflix and Uber scaled to millions of users, monolithic codebases
                became too large for any one team to understand. Their solution was to invent{" "}
                <strong>Microservices</strong>—breaking the monolith down into dozens of tiny,
                independent APIs (one just for Auth, one just for Payments) that talk to each other
                over the network.
              </p>
              <p className="text-sm text-indigo-300 font-medium mt-2">
                Start with a Monolith. Only graduate to Microservices when organizational scale
                forces you to.
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
