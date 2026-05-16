import { Server, Package, FileCode, Network, Link, Cpu, Shield } from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section7Quiz } from "../data/quizzes/section7";

import type { SectionProps } from "../types";

export default function Section7({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={7}
      title="Node.js & Server-Side JavaScript"
      subtitle="Step out of the browser. We explore how Node.js allows JavaScript to run on servers, handle files, build robust APIs with Express, and manage packages with npm."
      icon={<Server className="w-6 h-6" />}
      accentColor="green"
      quizId="sec-7"
      quizQuestions={section7Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-green-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction to Node.js</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">What is Node.js?</h4>
                <p className="text-sm text-slate-400">
                  Node.js is an open-source, cross-platform JavaScript runtime environment built on
                  Chrome's V8 engine. It allows developers to execute JavaScript outside of a web
                  browser, making full-stack JS possible.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Why is it Important?</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <strong>Fast Performance:</strong> Uses JIT compilation.
                  </li>
                  <li>
                    <strong>Non-Blocking I/O:</strong> Highly scalable event-driven architecture
                    handles many simultaneous connections.
                  </li>
                  <li>
                    <strong>Unified Language:</strong> Use JS for both frontend and backend.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-blue-500/5 p-6 rounded-2xl border border-blue-500/10 mb-8">
              <h4 className="text-white mt-0 font-medium">The Non-Blocking Event Loop</h4>
              <p className="text-sm text-slate-400 mb-6">
                Unlike traditional servers that create a new thread for every request (which
                consumes heavy memory), Node operates on a single thread. It delegates heavy tasks
                (like Database reads) to the system, and continues serving other users instantly.
                When the DB is done, it triggers a callback to finish the original request.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 text-xs font-mono text-center">
                <div className="p-3 bg-white/5 border border-white/10 rounded-lg flex-1 w-full">
                  Request 1 (DB Query) &rarr; <span className="text-purple-400">Delegated</span>
                </div>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg flex-1 w-full">
                  Request 2 (Instant) &rarr; Served
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-lg flex-1 w-full">
                  DB Query Done &rarr; Callback &rarr; Served
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white/5 p-6 rounded-2xl border border-white/5">
              <h4 className="text-green-400 m-0 pb-2">Client-Side vs Server-Side</h4>
              <p className="text-sm text-slate-400 mt-2">
                <strong>Client-Side:</strong> Runs in the browser (HTML/CSS/JS), handles UI, visible
                to users.
                <br />
                <strong>Server-Side:</strong> Runs on a server (Node.js, Python), handles data,
                business logic, auth, and database connections.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-green-400" />
            <h2 className="text-2xl text-white font-medium">2. Packages & Modules</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Node.js relies heavily on <strong>npm</strong> (Node Package Manager), the largest
              software registry in the world. It is used to install libraries and manage
              dependencies.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="text-white mt-0">Initializing a Project</h4>
                <p className="text-sm text-slate-400 mb-4">
                  <code>npm init -y</code> creates a <code>package.json</code> file to track
                  metadata, scripts, and installed dependencies.
                </p>
                <CodeBlock
                  code={`{
  "name": "my-backend",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}`}
                  title="package.json"
                />

                <div className="mt-6 border-t border-white/10 pt-4">
                  <h5 className="text-white font-medium flex items-center gap-2 mb-2 text-sm">
                    <span className="text-green-400">💡</span> Lecturer's Insight
                  </h5>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <code>package.json</code> states what dependencies your app needs (e.g.,
                    "express version 4 or higher"). The <code>package-lock.json</code> file,
                    however, records the <strong>exact</strong> byte-for-byte version tree installed
                    on your machine. Always commit BOTH files to version control so your teammates
                    install the exact same tree of dependencies, avoiding the dreaded "it works on
                    my machine" bug.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                  <h4 className="text-white mt-0">Built-in Modules</h4>
                  <p className="text-sm text-slate-400 mb-2">
                    Node.js comes with built-in modules like <code>fs</code> (File System),{" "}
                    <code>http</code> (Web Server), and <code>path</code>.
                  </p>

                  <div className="flex flex-col gap-4 mt-4">
                    <div>
                      <span className="text-xs font-mono text-green-400 block mb-1">
                        File System (fs)
                      </span>
                      <CodeBlock
                        code={`const fs = require("fs");

// Reading a file
fs.readFile("test.txt", "utf8", (err, data) => {
  console.log(data);
});

// Writing a file
fs.writeFile("test.txt", "Hello", (err) => {
  console.log("Saved");
});`}
                        title="fs.js"
                      />
                    </div>

                    <div>
                      <span className="text-xs font-mono text-green-400 block mb-1">
                        Basic HTTP Server
                      </span>
                      <CodeBlock
                        code={`const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Hello World");
  res.end();
});

server.listen(3000);`}
                        title="http.js"
                      />
                    </div>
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
            <Network className="w-5 h-5 text-green-400" />
            <h2 className="text-2xl text-white font-medium">3. Express.js & Routing</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              While you can build a server using Node's built-in <code>http</code> module,{" "}
              <strong>Express.js</strong> is the industry-standard framework that drastically
              simplifies creating APIs, handling routes, and managing middleware.
            </p>

            <CodeBlock
              code={`const express = require("express");
const app = express();

// A generic Route
app.get("/", (req, res) => {
  res.send("Hello World from Express!");
});

// Returning JSON data
app.get("/users", (req, res) => {
  res.json([{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});`}
              title="server.js"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Understanding req & res</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <strong>req (Request):</strong> Information coming from the client (URLs,
                    Headers, Method, Body, Parameters).
                  </li>
                  <li>
                    <strong>res (Response):</strong> Functions to send data back (res.send,
                    res.json, res.status).
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Common HTTP Status Codes</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <strong className="text-emerald-400">200 / 201:</strong> Success / Created
                  </li>
                  <li>
                    <strong className="text-yellow-400">400 / 401:</strong> Bad Request /
                    Unauthorized
                  </li>
                  <li>
                    <strong className="text-red-400">404 / 500:</strong> Not Found / Server Error
                  </li>
                </ul>
              </div>
            </div>

            <h4 className="text-white mt-10">REST API & HTTP Methods</h4>
            <ul className="text-sm space-y-2 mt-4 text-slate-300">
              <li>
                <strong className="text-green-400 font-mono">GET /users</strong> : Retrieve data
                (e.g., getting a list of users).
              </li>
              <li>
                <strong className="text-green-400 font-mono">POST /users</strong> : Create new data
                (e.g., registering a new user).
              </li>
              <li>
                <strong className="text-green-400 font-mono">PUT /users/:id</strong> : Update
                existing data entirely.
              </li>
              <li>
                <strong className="text-green-400 font-mono">DELETE /users/:id</strong> : Remove
                data.
              </li>
            </ul>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Link className="w-5 h-5 text-green-400" />
            <h2 className="text-2xl text-white font-medium">4. Middleware & Parameters</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Middleware</h4>
                <p className="text-sm text-slate-400">
                  Functions that run between the request and the final response. Great for logging,
                  authentication, or parsing data.
                </p>
                <CodeBlock
                  code={`// Global Middleware
app.use((req, res, next) => {
  console.log(\`Request to: \${req.url}\`);
  next(); // Must call next() to continue!
});

// Parse incoming JSON bodies
app.use(express.json());`}
                  title="Middleware"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Route Parameters</h4>
                <p className="text-sm text-slate-400">
                  Dynamic variables extracted from the URL structure itself.
                </p>
                <CodeBlock
                  code={`// Example request: GET /users/42
app.get("/users/:id", (req, res) => {
  const userId = req.params.id; // "42"
  
  res.json({ id: userId, status: "found" });
});`}
                  title="Route Params"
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
            <Shield className="w-5 h-5 text-green-400" />
            <h2 className="text-2xl text-white font-medium">5. Environment & Architecture</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Secrets & dotenv</h4>
                <p className="text-sm text-slate-400">
                  Never hardcode passwords or API keys in your code! Use a <code>.env</code> file
                  (which you MUST add to <code>.gitignore</code>) and load them using the{" "}
                  <code>dotenv</code> package.
                </p>
                <CodeBlock
                  code={`require('dotenv').config();

const port = process.env.PORT || 3000;
const dbKey = process.env.DATABASE_KEY;`}
                  title="Config"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Scalable Architecture</h4>
                <p className="text-sm text-slate-400">
                  Putting everything in <code>server.js</code> leads to spaghetti code. Separate
                  concerns:
                </p>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <strong>/routes:</strong> HTTP endpoint definitions.
                  </li>
                  <li>
                    <strong>/controllers:</strong> Core business logic.
                  </li>
                  <li>
                    <strong>/models:</strong> Database schemas.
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
            <FileCode className="w-5 h-5 text-green-400" />
            <h2 className="text-2xl text-white font-medium">6. TypeScript & Tooling</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 mb-8">
              <h4 className="text-white mt-0">Why TypeScript?</h4>
              <p className="text-sm text-slate-400">
                Adding TypeScript to Node.js brings static typing, auto-completion, and catches
                massive errors before you ever run the code. It is compiled down to raw JavaScript
                using <code>tsc</code> (TypeScript Compiler) configured via{" "}
                <code>tsconfig.json</code>.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-2 px-4 font-normal">Tool</th>
                    <th className="py-2 px-4 font-normal">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 divide-y divide-white/5">
                  <tr>
                    <td className="py-3 px-4 font-mono text-green-400">nodemon</td>
                    <td className="py-3 px-4">
                      Automatically watches for file changes and restarts the Node server. Vital for
                      fast development.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-green-400">ts-node</td>
                    <td className="py-3 px-4">
                      Allows you to run TypeScript files directly without manually running the
                      compiler first.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span className="w-5 h-5 flex items-center justify-center text-red-400">⚠️</span>
            <h2 className="text-2xl text-white font-medium">7. Common Mistakes & Practices</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Common Beginner Mistakes</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li className="leading-relaxed">
                    <strong className="text-red-400 block mb-1">Forgetting express.json()</strong>{" "}
                    Attempting to read <code>req.body</code> on a POST request will be{" "}
                    <code>undefined</code> without this middleware.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-red-400 block mb-1">Hardcoding Secrets</strong> Putting
                    database passwords in code instead of using <code>.env</code>.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-red-400 block mb-1">Not Handling Errors</strong> A
                    single unhandled error can crash the entire Node server for all users.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Best Practices</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li className="leading-relaxed">
                    <strong className="text-green-400 block mb-1">Organize Architecture</strong>{" "}
                    Separating Routes, Controllers, and Models keeps the app maintainable.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-green-400 block mb-1">Use Environment Variables</strong>{" "}
                    Protect sensitive data.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-green-400 block mb-1">Keep APIs RESTful</strong> Use
                    intuitive, resource-based endpoints and correct HTTP methods.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
