import {
  Activity,
  ArrowRightLeft,
  Cookie,
  Globe,
  LayoutGrid,
  MonitorSmartphone,
  Server,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section1Quiz } from "../data/quizzes/section1";
import { motion } from "motion/react";
import type { SectionProps } from "../types";

export default function Section1({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={1}
      title="Web Fundamentals"
      subtitle="A deep dive into the Client-Server model, HTTP protocol, caching, cookies, and the building blocks of the modern web."
      icon={<Globe className="w-6 h-6" />}
      accentColor="indigo"
      quizId="sec-1"
      quizQuestions={section1Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal>
        <section className="space-y-6">
          <p className="text-lg text-slate-400 leading-relaxed">
            Web applications work because different systems communicate with each other over the
            internet. The two main participants are the <strong>Client</strong> and the{" "}
            <strong>Server</strong>.
          </p>

          <div className="bg-white/5 border-l-4 border-indigo-500 p-6 rounded-r-xl my-6">
            <h4 className="text-white font-medium flex items-center gap-2 mb-2">
              <span className="text-indigo-400 text-xl">💡</span> Let's Use an Analogy: The
              Restaurant
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Imagine dining at a restaurant. <strong>You are the Client</strong> (the browser). You
              read the menu and give your order. The <strong>Waiter makes the HTTP Request</strong>,
              carrying your order to the kitchen. The <strong>Kitchen is the Server</strong>,
              processing your request, gathering the ingredients (from the Database), cooking the
              meal, and sending back the finished food via the Waiter exactly as you requested (the
              HTTP Response).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-[#0e0e11] border border-white/5 p-8 rounded-2xl">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <MonitorSmartphone className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-white font-medium">Client (Frontend)</h4>
                <p className="text-sm text-slate-500 mt-1">
                  Browser or mobile app. Sends requests & displays responses.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center gap-2 text-slate-600">
              <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-400">
                HTTP Protocol
              </span>
              <div className="flex items-center w-full justify-center gap-2">
                <div className="h-px bg-linear-to-r from-transparent via-indigo-500/50 to-indigo-500 flex-1 ml-4" />
                <ArrowRightLeft className="w-5 h-5 text-indigo-400 shrink-0" />
                <div className="h-px bg-linear-to-l from-transparent via-indigo-500/50 to-indigo-500 flex-1 mr-4" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Server className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-white font-medium">Server (Backend)</h4>
                <p className="text-sm text-slate-500 mt-1">
                  Processes requests, interacts with DB, sends responses.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <h3 className="text-2xl text-white font-medium">Anatomy of a URL</h3>
          <p className="text-slate-400">
            Before making a request, you need to know exactly <em>where</em> to send it.
          </p>

          <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl overflow-x-auto my-4">
            <div className="min-w-max">
              <div className="text-xl font-mono mb-4 text-white">
                <span className="text-pink-400">https://</span>
                <span className="text-emerald-400">www.example.com</span>
                <span className="text-slate-400">:</span>
                <span className="text-amber-400">443</span>
                <span className="text-sky-400">/products</span>
                <span className="text-fuchsia-400">?sort=price</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm mt-4">
                <div>
                  <strong className="text-pink-400">Protocol</strong>
                  <p className="text-slate-400 mt-1">Rules for communication (secure HTTP).</p>
                </div>
                <div>
                  <strong className="text-emerald-400">Domain Name</strong>
                  <p className="text-slate-400 mt-1">Human-readable address resolving to an IP.</p>
                </div>
                <div>
                  <strong className="text-amber-400">Port (443)</strong>
                  <p className="text-slate-400 mt-1">The "door" on the server. Often omitted.</p>
                </div>
                <div>
                  <strong className="text-sky-400">Path (/...)</strong>
                  <p className="text-slate-400 mt-1">Specific resource location on the server.</p>
                </div>
                <div>
                  <strong className="text-fuchsia-400">Query Params</strong>
                  <p className="text-slate-400 mt-1">Extra data passed as key/value pairs.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <h3 className="text-2xl text-white font-medium">The HTTP Request/Response Cycle</h3>
          <p className="text-slate-400">
            HTTP (HyperText Transfer Protocol) works using a continuous Request → Response cycle.
            Every action online involves this cycle.
          </p>

          <div className="space-y-4">
            {[
              {
                title: "User Interaction",
                desc: "User enters a URL in browser or interacts with UI.",
              },
              { title: "Request Sent", desc: "Browser sends an HTTP request to the server." },
              { title: "Processing", desc: "Server processes the request & gathers data." },
              { title: "Response Sent", desc: "Server sends an HTTP response back." },
              { title: "Render", desc: "Browser displays the response to the user." },
            ].map((step, i) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="flex gap-4 items-start bg-white/5 p-4 rounded-xl"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-white font-medium">{step.title}</h4>
                  <p className="text-sm text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-8">
          <h3 className="text-2xl text-white font-medium">Anatomy of HTTP</h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-indigo-400 uppercase tracking-widest text-xs font-bold flex items-center gap-2">
                <Globe className="w-4 h-4" /> The Request
              </h4>
              <p className="text-sm text-slate-400 text-balance">
                Contains the HTTP Method, URL, Version, Headers, and an optional Body.
              </p>
              <CodeBlock
                title="Example Request"
                code={`POST /login HTTP/1.1
Host: example.com
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}`}
              />
            </div>

            <div className="space-y-4">
              <h4 className="text-emerald-400 uppercase tracking-widest text-xs font-bold flex items-center gap-2">
                <Server className="w-4 h-4" /> The Response
              </h4>
              <p className="text-sm text-slate-400">
                Contains the Status Code, Headers, and the Body with actual data.
              </p>
              <CodeBlock
                title="Example Response"
                code={`HTTP/1.1 200 OK
Content-Type: application/json

{
  "message": "Login successful"
}`}
              />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <h3 className="text-2xl text-white font-medium">HTTP Status Codes</h3>
          <p className="text-slate-400">
            Status codes indicate the result of an HTTP request. They are broken into 5 main
            categories.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-xl">
              <div className="text-xl font-mono text-slate-300 font-bold mb-2">1xx — Info</div>
              <p className="text-xs text-slate-400">
                Informational responses. Rarely used directly in normal applications. (e.g. 100
                Continue)
              </p>
            </div>

            <div className="bg-emerald-900/20 border border-emerald-500/20 p-5 rounded-xl">
              <div className="text-xl font-mono text-emerald-400 font-bold mb-2">2xx — Success</div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li>
                  <strong className="text-emerald-300">200 OK:</strong> Request successful.
                </li>
                <li>
                  <strong className="text-emerald-300">201 Created:</strong> New resource
                  successfully created.
                </li>
                <li>
                  <strong className="text-emerald-300">204 No Content:</strong> Success, no body.
                </li>
              </ul>
            </div>

            <div className="bg-amber-900/20 border border-amber-500/20 p-5 rounded-xl">
              <div className="text-xl font-mono text-amber-400 font-bold mb-2">3xx — Redirect</div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li>
                  <strong className="text-amber-300">301 Moved:</strong> Permanent redirect.
                </li>
                <li>
                  <strong className="text-amber-300">302 Found:</strong> Temporary redirect.
                </li>
              </ul>
            </div>

            <div className="bg-orange-900/20 border border-orange-500/20 p-5 rounded-xl">
              <div className="text-xl font-mono text-orange-400 font-bold mb-2">
                4xx — Client Error
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li>
                  <strong className="text-orange-300">400 Bad Req:</strong> Invalid syntax. You
                  messed up the payload.
                </li>
                <li>
                  <strong className="text-orange-300">401 Unauth:</strong> You are not logged in.
                  Who are you?
                </li>
                <li>
                  <strong className="text-orange-300">403 Forbidden:</strong> Logged in, but you
                  lack permission to view this.
                </li>
                <li>
                  <strong className="text-orange-300">404 Not Found:</strong> Resource missing.
                </li>
                <li>
                  <strong className="text-orange-300">429 Too Many Req:</strong> Rate limited. Stop
                  spamming.
                </li>
              </ul>
            </div>

            <div className="bg-red-900/20 border border-red-500/20 p-5 rounded-xl">
              <div className="text-xl font-mono text-red-400 font-bold mb-2">
                5xx — Server Error
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li>
                  <strong className="text-red-300">500 Int Error:</strong> Unexpected server issue.
                </li>
                <li>
                  <strong className="text-red-300">503 Unavailable:</strong> Server down/overloaded.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <div className="flex justify-between items-end mb-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="text-2xl text-white font-medium mb-2">HTTP Methods & CRUD</h3>
              <p className="text-slate-400 text-sm">Mapping HTTP verbs to database operations.</p>
            </div>
            <div className="hidden sm:flex text-xs font-mono bg-white/5 px-3 py-1.5 rounded text-indigo-300 border border-white/10">
              Create Read Update Delete
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex max-md:flex-col items-center justify-between p-4 bg-[#141418] rounded-xl border border-white/5 gap-4">
              <div className="w-24 text-center font-mono text-xl font-bold text-sky-400 border border-sky-400/20 bg-sky-400/10 px-3 py-1 rounded">
                GET
              </div>
              <div className="flex-1">
                <span className="text-sm text-slate-400">
                  <strong className="text-white">READ</strong>. Retrieves data. Read-only, no
                  modifications. Params in URL. <br />
                  <span className="italic text-slate-500 text-xs mt-1 block">
                    Ex: Viewing products.
                  </span>
                </span>
              </div>
            </div>

            <div className="flex max-md:flex-col items-center justify-between p-4 bg-[#141418] rounded-xl border border-white/5 gap-4">
              <div className="w-24 text-center font-mono text-xl font-bold text-emerald-400 border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 rounded">
                POST
              </div>
              <div className="flex-1">
                <span className="text-sm text-slate-400">
                  <strong className="text-white">CREATE</strong>. Creates new resources. Sends
                  payload in request body, usually changes state.{" "}
                  <span className="italic text-slate-500 text-xs mt-1 block">
                    Ex: Registering users.
                  </span>
                </span>
              </div>
            </div>

            <div className="flex max-md:flex-col items-center justify-between p-4 bg-[#141418] rounded-xl border border-white/5 gap-4">
              <div className="w-24 text-center font-mono text-xl font-bold text-yellow-400 border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 rounded">
                PUT
              </div>
              <div className="flex-1">
                <span className="text-sm text-slate-400">
                  <strong className="text-white">UPDATE</strong>. Completely replaces an existing
                  resource. Sends complete object in payload.
                </span>
              </div>
            </div>

            <div className="flex max-md:flex-col items-center justify-between p-4 bg-[#141418] rounded-xl border border-white/5 gap-4">
              <div className="w-24 text-center font-mono text-xl font-bold text-orange-400 border border-orange-400/20 bg-orange-400/10 px-3 py-1 rounded">
                PATCH
              </div>
              <div className="flex-1">
                <span className="text-sm text-slate-400">
                  <strong className="text-white">UPDATE</strong>. Partially updates a resource. Only
                  specifies the fields to be changed.
                </span>
              </div>
            </div>

            <div className="flex max-md:flex-col items-center justify-between p-4 bg-[#141418] rounded-xl border border-white/5 gap-4">
              <div className="w-24 text-center font-mono text-xl font-bold text-red-500 border border-red-500/20 bg-red-500/10 px-3 py-1 rounded">
                DELETE
              </div>
              <div className="flex-1">
                <span className="text-sm text-slate-400">
                  <strong className="text-white">DELETE</strong>. Removes a resource entirely.{" "}
                  <span className="italic text-slate-500 text-xs mt-1 block">
                    Ex: Deleting an account.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-6">
            <h3 className="text-2xl text-white font-medium flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-indigo-400" /> HTTP Headers
            </h3>
            <p className="text-slate-400 text-sm">Headers contain vital metadata.</p>
            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-xl border-l-2 border-indigo-400">
                <h4 className="text-white text-sm font-medium">Content-Type</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Tells server what format the body uses (e.g. <code>application/json</code>,{" "}
                  <code>multipart/form-data</code>).
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border-l-2 border-indigo-400">
                <h4 className="text-white text-sm font-medium">Accept</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Specifies the response format the client expects.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border-l-2 border-indigo-400">
                <h4 className="text-white text-sm font-medium">Authorization</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Contains credentials like <code>Bearer tokens</code>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-2xl text-white font-medium flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" /> Caching
            </h3>
            <p className="text-slate-400 text-sm">
              Stores responses temporarily to improve performance, controlled via{" "}
              <code>Cache-Control</code>.
            </p>
            <div className="space-y-4">
              <div className="bg-emerald-900/10 p-4 rounded-xl border border-emerald-500/20">
                <h4 className="text-emerald-400 font-mono text-sm font-medium">max-age</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Defines cache lifetime in seconds. <code>max-age=3600</code> = 1 hour.
                </p>
              </div>
              <div className="bg-orange-900/10 p-4 rounded-xl border border-orange-500/20">
                <h4 className="text-orange-400 font-mono text-sm font-medium">no-store</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Do not cache anything! Crucial for banking, auth, and sensitive data.
                </p>
              </div>
              <div className="bg-blue-900/10 p-4 rounded-xl border border-blue-500/20">
                <h4 className="text-blue-400 font-mono text-sm font-medium">no-cache</h4>
                <p className="text-xs text-slate-400 mt-1">
                  May be cached, but must be validated by the server before reuse.
                </p>
              </div>
            </div>
          </section>
        </div>
      </Reveal>

      <Reveal>
        <section className="space-y-6 bg-[#0e0e11] border border-white/5 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-pink-500/10 border border-pink-500/20 rounded-lg">
              <Cookie className="w-6 h-6 text-pink-400" />
            </div>
            <h3 className="text-2xl text-white font-medium">Cookies & State</h3>
          </div>

          <div className="prose prose-invert prose-slate max-w-none">
            <h4 className="text-lg text-white font-medium">The Problem: HTTP is Stateless</h4>
            <p className="text-slate-400 text-sm">
              Each request is completely independent. The server has no memory of past requests. To
              remember users (like remaining logged in), we use Cookies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
              <div className="bg-[#1a1a20] p-5 rounded-xl border border-white/5 border-t-2 border-t-pink-400">
                <h5 className="text-white text-sm font-bold mb-2">1. HttpOnly</h5>
                <p className="text-xs text-slate-400">
                  Prevents JavaScript access. Protects against Cross-Site Scripting (XSS). Essential
                  for auth tokens.
                </p>
              </div>
              <div className="bg-[#1a1a20] p-5 rounded-xl border border-white/5 border-t-2 border-t-teal-400">
                <h5 className="text-white text-sm font-bold mb-2">2. Secure</h5>
                <p className="text-xs text-slate-400">
                  Cookie is sent ONLY over HTTPS. Improves security against packet sniffing.
                </p>
              </div>
              <div className="bg-[#1a1a20] p-5 rounded-xl border border-white/5 border-t-2 border-t-indigo-400">
                <h5 className="text-white text-sm font-bold mb-2">3. SameSite</h5>
                <p className="text-xs text-slate-400">
                  Controls cross-site sharing (Strict, Lax, None). Prevents CSRF attacks.
                </p>
              </div>
            </div>

            <div className="bg-[#1a1a20] p-4 rounded-xl inline-block mt-4 border border-white/5">
              <span className="text-xs font-mono text-slate-500">Secure Cookie Setup Example:</span>
              <code className="block mt-2 text-sm text-pink-300 font-mono">
                Set-Cookie: authToken=xyz123; HttpOnly; Secure; SameSite=Lax
              </code>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <h3 className="text-2xl text-white font-medium">Key Comparisons</h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="overflow-hidden rounded-xl border border-white/10">
              <div className="bg-[#141418] px-4 py-3 border-b border-white/10 font-medium text-white flex justify-between">
                <span className="text-sky-400">GET</span>
                <span className="text-emerald-400">POST</span>
              </div>
              <div className="bg-[#0a0a0c] divide-y divide-white/5">
                <div className="flex text-sm">
                  <div className="w-1/2 p-4 text-slate-400">Retrieves data</div>
                  <div className="w-1/2 p-4 text-slate-400 border-l border-white/5">Sends data</div>
                </div>
                <div className="flex text-sm bg-white/2">
                  <div className="w-1/2 p-4 text-slate-400">Data in URL (query params)</div>
                  <div className="w-1/2 p-4 text-slate-400 border-l border-white/5">
                    Data in body payload
                  </div>
                </div>
                <div className="flex text-sm">
                  <div className="w-1/2 p-4 text-slate-400">Cacheable by default</div>
                  <div className="w-1/2 p-4 text-slate-400 border-l border-white/5">
                    Usually not cached
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10">
              <div className="bg-[#141418] px-4 py-3 border-b border-white/10 font-medium text-white flex justify-between">
                <span className="text-yellow-400">PUT</span>
                <span className="text-orange-400">PATCH</span>
              </div>
              <div className="bg-[#0a0a0c] divide-y divide-white/5">
                <div className="flex text-sm">
                  <div className="w-1/2 p-4 text-slate-400">Full replacement</div>
                  <div className="w-1/2 p-4 text-slate-400 border-l border-white/5">
                    Partial update
                  </div>
                </div>
                <div className="flex text-sm bg-white/2">
                  <div className="w-1/2 p-4 text-slate-400">Sends complete object</div>
                  <div className="w-1/2 p-4 text-slate-400 border-l border-white/5">
                    Sends changed fields only
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
