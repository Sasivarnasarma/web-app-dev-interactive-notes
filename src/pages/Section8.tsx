import {
  Network,
  RefreshCcw,
  ArrowRightLeft,
  FolderOpen,
  Database,
  Box,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section8Quiz } from "../data/quizzes/section8";

import type { SectionProps } from "../types";

export default function Section8({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={8}
      title="RESTful API Design"
      subtitle="Design scalable and maintainable APIs that power the modern web. Learn the principles of Representational State Transfer (REST)."
      icon={<Network className="w-6 h-6" />}
      accentColor="fuchsia"
      quizId="sec-8"
      quizQuestions={section8Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ArrowRightLeft className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction to APIs & REST</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">What is an API?</h4>
                <p className="text-sm text-slate-400">
                  An <strong>Application Programming Interface (API)</strong> is a bridge that
                  allows different software systems to communicate. It's how the frontend asks the
                  backend for data, or how your app talks to Stripe to process a payment.
                </p>
                <div className="flex items-center justify-between mt-6 p-4 bg-white/5 rounded-xl border border-white/10 text-xs font-mono text-center">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded">
                    Frontend App
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                  <div className="p-3 bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 rounded">
                    API Bridge
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded">
                    Backend/DB
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">What is REST?</h4>
                <p className="text-sm text-slate-400">
                  <strong>Representational State Transfer (REST)</strong> is an architectural style
                  for designing APIs. REST APIs typically use HTTP, exchange JSON data, and organize
                  endpoints around "Resources".
                </p>
              </div>
            </div>

            <div className="mt-8 bg-fuchsia-500/5 border border-fuchsia-500/10 p-6 rounded-2xl">
              <h4 className="text-fuchsia-400 m-0 pb-2">Core Principles of REST</h4>
              <ul className="text-sm space-y-3 mt-4 text-slate-300">
                <li>
                  <strong className="text-white">Statelessness:</strong> The server remembers
                  nothing about previous requests. Every single request must contain all the
                  information needed (e.g., Auth tokens).
                </li>
                <li>
                  <strong className="text-white">Client-Server Separation:</strong> The frontend
                  (UI) and backend (Data) evolve independently.
                </li>
                <li>
                  <strong className="text-white">Uniform Interface:</strong> Consistent
                  resource-based URLs, standardized JSON responses, and correct HTTP methods.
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
            <FolderOpen className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">2. Resource-Based URLs</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              In a REST API, you design your endpoints around <strong>Resources</strong> (nouns like
              Users, Products, Orders) rather than actions (verbs like GetUser, CreateProduct). The
              action is defined by the HTTP method.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
              <div>
                <h4 className="mt-0 text-red-400 border-b border-red-500/20 pb-2">
                  Anti-Pattern (RPC Style)
                </h4>
                <ul className="text-sm space-y-2 mt-4 font-mono text-slate-400">
                  <li>
                    <span className="text-blue-400">GET</span> /getAllBooks
                  </li>
                  <li>
                    <span className="text-blue-400">POST</span> /createNewBook
                  </li>
                  <li>
                    <span className="text-blue-400">POST</span> /deleteBookById?id=5
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mt-0 text-emerald-400 border-b border-emerald-500/20 pb-2">
                  RESTful Style
                </h4>
                <ul className="text-sm space-y-2 mt-4 font-mono text-slate-400">
                  <li>
                    <span className="text-blue-400">GET</span> /books
                  </li>
                  <li>
                    <span className="text-yellow-400">POST</span> /books
                  </li>
                  <li>
                    <span className="text-red-400">DELETE</span> /books/5
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-white mt-0">Collections vs Sentinels</h4>
              <ul className="text-sm space-y-2 mt-4 text-slate-300">
                <li>
                  <code>/users</code> (Collection): Interacts with the entire list of users (GET
                  all, POST new).
                </li>
                <li>
                  <code>/users/123</code> (Single Resource): Interacts with a specific user (GET
                  one, PUT/PATCH, DELETE).
                </li>
                <li>
                  <code>/users/123/orders</code> (Nested): Orders belonging to a specific user.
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
            <RefreshCcw className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">3. CRUD & HTTP Methods</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-2 px-4 font-normal">CRUD Action</th>
                    <th className="py-2 px-4 font-normal">HTTP Method</th>
                    <th className="py-2 px-4 font-normal">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 divide-y divide-white/5">
                  <tr>
                    <td className="py-3 px-4 font-semibold">Create</td>
                    <td className="py-3 px-4 font-mono text-yellow-400">POST</td>
                    <td className="py-3 px-4">Creates a new resource on the server.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold">Read</td>
                    <td className="py-3 px-4 font-mono text-blue-400">GET</td>
                    <td className="py-3 px-4">Retrieves data without modifying it.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold">Update (Full)</td>
                    <td className="py-3 px-4 font-mono text-emerald-400">PUT</td>
                    <td className="py-3 px-4">Completely replaces an existing resource.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold">Update (Partial)</td>
                    <td className="py-3 px-4 font-mono text-emerald-400">PATCH</td>
                    <td className="py-3 px-4">Modifies specific fields of an existing resource.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold">Delete</td>
                    <td className="py-3 px-4 font-mono text-red-400">DELETE</td>
                    <td className="py-3 px-4">Removes a resource from the server.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8">
              <h4 className="text-white mt-0">Idempotency</h4>
              <p className="text-sm text-slate-400">
                An operation is <strong>Idempotent</strong> if running it multiple times produces
                the same result as running it once.
                <code>GET</code>, <code>PUT</code>, and <code>DELETE</code> are idempotent.{" "}
                <code>POST</code> is <strong>not</strong> (calling POST 5 times creates 5
                resources).
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Box className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">4. Parameters & Responses</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Route vs Query Parameters</h4>
                <ul className="text-sm space-y-4 mt-4 text-slate-300">
                  <li>
                    <strong className="text-fuchsia-400">Route Parameters (Path)</strong>
                    <br />
                    Used to <em>identify</em> a specific resource.
                    <br />
                    <code className="text-xs">
                      GET /users/<strong>42</strong>
                    </code>
                  </li>
                  <li>
                    <strong className="text-fuchsia-400">Query Parameters</strong>
                    <br />
                    Used to <em>filter, sort, or paginate</em> a collection.
                    <br />
                    <code className="text-xs">
                      GET /products?<strong>category=shoes&limit=10</strong>
                    </code>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Consistent JSON Envelopes</h4>
                <p className="text-sm text-slate-400">
                  Don't return raw arrays. Wrap your data in consistent JSON objects so frontend
                  logic doesn't break.
                </p>
                <CodeBlock
                  code={`{
  "success": true,
  "data": [ ... ],
  "meta": {
    "total": 150,
    "page": 1
  }
}`}
                  title="Response"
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
            <Database className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">5. JSON & Data Exchange</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">REST APIs vs Traditional Websites</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-fuchsia-400">Traditional Websites:</strong> Return fully
                    rendered HTML to be displayed directly in the browser.
                  </li>
                  <li>
                    <strong className="text-fuchsia-400">REST APIs:</strong> Return lightweight JSON
                    data. The frontend application (React, Mobile App) then decides how to render
                    that data.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Consistent JSON Envelopes</h4>
                <p className="text-sm text-slate-400">
                  Don't return raw arrays. Wrap your data in consistent JSON objects so frontend
                  logic doesn't break.
                </p>
                <CodeBlock
                  code={`{
  "success": true,
  "data": [ ... ],
  "meta": {
    "total": 150,
    "page": 1
  }
}`}
                  title="Response Structure"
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
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">6. Validation, Errors & Security</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-white/10 pb-2">HTTP Status Codes</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300 font-mono">
                  <li>
                    <span className="text-emerald-400">200 OK</span> (Success)
                  </li>
                  <li>
                    <span className="text-emerald-400">201 Created</span> (POST success)
                  </li>
                  <li>
                    <span className="text-yellow-400">400 Bad Request</span> (Invalid input data)
                  </li>
                  <li>
                    <span className="text-yellow-400">401 Unauthorized</span> (Not logged in)
                  </li>
                  <li>
                    <span className="text-red-400">403 Forbidden</span> (No permission)
                  </li>
                  <li>
                    <span className="text-red-400">404 Not Found</span> (Resource missing)
                  </li>
                  <li>
                    <span className="text-red-500">500 Server Error</span> (Backend crash)
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0 border-b border-white/10 pb-2">Auth & Security</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li>
                    <strong className="text-white">Authentication:</strong> Verifying <em>who</em>{" "}
                    the user is (e.g., JWT, session cookies, API keys).
                  </li>
                  <li>
                    <strong className="text-white">Authorization:</strong> Determining <em>what</em>{" "}
                    the user is allowed to do (e.g., Admins vs Users).
                  </li>
                  <li>
                    <strong className="text-white">HTTPS Only:</strong> Encrypt all traffic to
                    prevent interception of sensitive data.
                  </li>
                </ul>

                <div className="bg-amber-500/10 border-l-2 border-amber-500 p-3 rounded mt-4">
                  <h5 className="text-amber-400 font-medium text-xs mb-1 uppercase">
                    Lecturer's Warning: CORS
                  </h5>
                  <p className="text-xs text-slate-300">
                    <strong>Cross-Origin Resource Sharing (CORS)</strong> is a browser security
                    feature. It blocks frontend apps (e.g., running on <code>localhost:3000</code>)
                    from requesting data from backend APIs on a different port (e.g.,{" "}
                    <code>localhost:4000</code>) unless the backend explicitly allows it. You've
                    been warned: you <em>will</em> encounter CORS errors in your career. Solve them
                    by configuring the <code>cors</code> middleware on your backend!
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-white mt-0 mb-4">REST API Best Practices</h4>
              <ul className="text-sm space-y-3 mt-4 text-slate-300 columns-1 sm:columns-2 gap-8">
                <li className="break-inside-avoid">
                  <strong className="text-fuchsia-400">Version Your APIs:</strong> Use{" "}
                  <code>/v1/users</code> to avoid breaking existing clients when making major
                  changes.
                </li>
                <li className="break-inside-avoid">
                  <strong className="text-fuchsia-400">Validate Everything:</strong> Never trust the
                  client. Validate ALL incoming data to prevent injection attacks.
                </li>
                <li className="break-inside-avoid">
                  <strong className="text-fuchsia-400">Meaningful Errors:</strong> Respond with
                  detailed JSON error messages, not just a status code.
                </li>
                <li className="break-inside-avoid">
                  <strong className="text-fuchsia-400">Use Pagination:</strong> Never return 1,000+
                  records at once. Always limit datasets.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
