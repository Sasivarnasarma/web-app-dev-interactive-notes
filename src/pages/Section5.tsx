import {
  Activity,
  Clock3,
  RotateCw,
  Network,
  Loader2,
  Workflow,
  Link,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section5Quiz } from "../data/quizzes/section5";

import type { SectionProps } from "../types";

export default function Section5({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={5}
      title="Asynchronous JavaScript"
      subtitle="JavaScript is single-threaded, but it needs to perform long-running tasks without freezing. Learn how the Event Loop, Promises, and async/await solve this problem."
      icon={<Activity className="w-6 h-6" />}
      accentColor="indigo"
      quizId="sec-5"
      quizQuestions={section5Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Clock3 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">1. Synchronous vs. Asynchronous</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Synchronous Execution</h4>
                <p className="text-sm text-slate-400">
                  Code executes line by line. Each operation waits for the previous one to finish.
                  If a task takes 5 seconds, the entire browser tab freezes for 5 seconds.
                </p>
                <CodeBlock
                  code={`console.log("Start");
console.log("Middle");
console.log("End");`}
                  title="Output: Start, Middle, End"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Asynchronous Execution</h4>
                <p className="text-sm text-slate-400">
                  Long-running tasks run in the background. JavaScript continues executing the rest
                  of the code while waiting.
                </p>
                <CodeBlock
                  code={`console.log("Start");

setTimeout(() => {
  console.log("Timeout Finished");
}, 2000);

console.log("End");`}
                  title="Output: Start, End, Timeout Finished"
                />
              </div>
            </div>

            <div className="mt-8 border-l-2 border-indigo-500 pl-4 py-2 bg-indigo-500/5 rounded-r-2xl border-y border-r border-y-white/5 border-r-white/5">
              <h4 className="text-indigo-400 m-0">Single-Threaded Model</h4>
              <p className="text-sm text-slate-400 mt-2">
                JavaScript is inherently <strong>single-threaded</strong>, meaning it operates on
                one single Call Stack and can only compute one thing at a time. It achieves
                concurrency through Web APIs and the Event Loop rather than actual multi-threading.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <RotateCw className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">2. The Event Loop Architecture</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              The runtime environment (like the Browser or Node.js) coordinates code execution using
              a system of mechanisms.
            </p>

            <div className="flex flex-col xl:flex-row items-center gap-4 mt-6">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm flex-1 w-full relative">
                <strong className="text-indigo-400 block mb-2">1. Call Stack</strong>
                Tracks currently executing functions. Functions are pushed onto the stack and
                removed after completion.
              </div>
              <ArrowRight className="w-5 h-5 text-slate-600 shrink-0 rotate-90 xl:rotate-0" />
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm flex-1 w-full">
                <strong className="text-indigo-400 block mb-2">2. Web APIs</strong>
                The browser handles async tasks (like <code>setTimeout</code> or <code>fetch</code>)
                completely outside the Call Stack.
              </div>
              <ArrowRight className="w-5 h-5 text-slate-600 shrink-0 rotate-90 xl:rotate-0" />
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm flex-1 w-full">
                <strong className="text-indigo-400 block mb-2">3. Callback Queue</strong>
                Stores completed asynchronous callbacks that are waiting for their turn to execute.
              </div>
              <ArrowRight className="w-5 h-5 text-slate-600 shrink-0 rotate-90 xl:rotate-0" />
              <div className="bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/30 text-sm flex-1 w-full">
                <strong className="text-indigo-400 block mb-2">4. Event Loop</strong>
                Continuously checks if the Call Stack is empty. If it is, it picks the first waiting
                callback from the Queue and pushes it to the Stack.
              </div>
            </div>

            <div className="mt-8 bg-[#141418] p-6 rounded-2xl border border-white/5">
              <h4 className="text-white mt-0">Predicting Execution Order (0ms Delay)</h4>
              <p className="text-sm text-slate-400 mb-4">
                Even if <code>setTimeout</code> has a delay of 0 milliseconds, it is still relegated
                to the Web API and Callback Queue. Therefore, it will ALWAYS execute after the
                synchronous code in the current Call Stack has finished.
              </p>
              <CodeBlock
                code={`console.log("A");

setTimeout(() => {
    console.log("B"); // Added to Queue, waits for Stack to empty
}, 0);

console.log("C");

// Output: A, C, B`}
                title="JS Event Loop Check"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Workflow className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">3. Callbacks & Callback Hell</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              A <strong>callback</strong> is simply a function passed into another function to
              execute later (often upon completion of a task).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <h4 className="text-white mt-0">The Problem: Callback Hell</h4>
                <p className="text-sm text-slate-400 mb-4">
                  When chaining multiple asynchronous operations that inherently depend on each
                  other, you end up with deeply nested, pyramid-shaped code that is extraordinarily
                  difficult to read, debug, and maintain.
                </p>
              </div>
              <div>
                <CodeBlock
                  code={`login(user, () => {
  getProfile(() => {
    getPosts(() => {
      getComments(() => {
        console.log("Done");
      });
    });
  });
});`}
                  title="Callback Hell"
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
            <Link className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">4. Promises</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              A <strong>Promise</strong> represents the future success or failure of an asynchronous
              operation. It flattens callback hell into an elegant, readable chain.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <span className="px-4 py-2 rounded-full border border-slate-700 bg-slate-800/50 text-sm">
                <strong>Pending:</strong> Still fetching
              </span>
              <span className="px-4 py-2 rounded-full border border-emerald-700 bg-emerald-800/30 text-emerald-400 text-sm">
                <strong>Fulfilled:</strong> Successful
              </span>
              <span className="px-4 py-2 rounded-full border border-red-700 bg-red-800/30 text-red-400 text-sm">
                <strong>Rejected:</strong> Failed
              </span>
            </div>

            <h4 className="text-white mt-10">Creating & Consuming Promises</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
              <div className="space-y-4">
                <CodeBlock
                  code={`const fetchData = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data Loaded!");
  } else {
    reject("Failed to load.");
  }
});`}
                  title="Creating (Publisher)"
                />
              </div>
              <div className="space-y-4">
                <CodeBlock
                  code={`fetchData
  .then((data) => {
    console.log("Data:", data);
    return processData(data); // Returns a new Promise to chain
  })
  .then((result) => {
    console.log("Result:", result);
  })
  .catch((error) => {
    // Catches errors from ANY step in the chain
    console.error("Chain failed:", error);
  });`}
                  title="Consuming & Chaining Promises"
                />
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 mt-8">
              <h4 className="text-white mt-0 mb-4">Parallel Execution with Promise.all()</h4>
              <p className="text-sm text-slate-400 mb-4">
                Sometimes you need to fetch from multiple places at once. Waiting for them
                sequentially is inefficient. <code>Promise.all()</code> runs them concurrently and
                waits for ALL of them to finish.
              </p>
              <CodeBlock
                code={`const [users, posts] = await Promise.all([
  fetch("/api/users"),
  fetch("/api/posts")
]);
// This takes only as long as the SLOWEST request, not both combined.`}
                title="JS"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">5. async / await & Fetch API</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              The <code>async/await</code> syntax is built directly on top of Promises. It allows
              you to write asynchronous, non-blocking code that <em>looks</em> synchronous. It is
              the modern standard for handling network requests.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="text-indigo-400 border-b border-white/10 pb-2 m-0 mb-4">
                  Fetching Data (GET)
                </h4>
                <CodeBlock
                  code={`// 1. Declare function as async
async function loadUser() {
  try {
    // 2. await pauses execution until fetch resolves
    const response = await fetch("https://api.example.com/users");
    
    // 3. await the JSON parsing
    const user = await response.json();
    console.log(user);

  } catch (error) {
    // 4. Catches network failures
    console.log("Error loading user", error);
  }
}`}
                  title="modern-fetch.js"
                />
              </div>

              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="text-emerald-400 border-b border-white/10 pb-2 m-0 mb-4">
                  Sending Data (POST)
                </h4>
                <CodeBlock
                  code={`async function createUser(userData) {
  try {
    const response = await fetch("/api/users", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json" 
      },
      // Must stringify objects before sending
      body: JSON.stringify(userData)
    });
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Creation failed", error);
  }
}`}
                  title="post-fetch.js"
                />
              </div>
            </div>

            <div className="mt-8 border-l-2 border-red-500/50 pl-4 py-2">
              <h4 className="text-red-400 m-0">Crucial: Error Handling</h4>
              <p className="text-sm text-slate-400 mt-2">
                Network requests can fail due to lost connections, bad formatting, or downed
                servers. You <strong>must</strong> wrap <code>await</code> calls in a{" "}
                <code>try/catch</code> block to prevent entire application crashes.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Network className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">6. Advanced: Tasks & Timers</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Microtasks vs Macrotasks</h4>
                <p className="text-sm text-slate-400">
                  The Callback Queue is actually split into two lanes. <strong>Microtasks</strong>{" "}
                  (like <code>Promise.then</code>) have higher priority and will always execute
                  BEFORE <strong>Macrotasks</strong> (like <code>setTimeout</code>).
                </p>
                <CodeBlock
                  code={`setTimeout(() => console.log("Macro"), 0);

Promise.resolve().then(() => console.log("Micro"));

// Output priority: 
// 1. Micro
// 2. Macro`}
                  title="Queue Priority"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Intervals</h4>
                <p className="text-sm text-slate-400">
                  Instead of running once after a delay, <code>setInterval()</code> runs repeatedly
                  at the given interval forever until explicitly stopped with{" "}
                  <code>clearInterval()</code>.
                </p>
                <CodeBlock
                  code={`const tickerId = setInterval(() => {
  console.log("Tick");
}, 1000);

// Stop it 5 seconds later
setTimeout(() => {
  clearInterval(tickerId);
}, 5000);`}
                  title="Timers"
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
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl text-white font-medium">7. Common Mistakes & Best Practices</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Common Beginner Mistakes</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li className="leading-relaxed">
                    <strong className="text-amber-400 block mb-1">Forgetting `await`</strong>{" "}
                    Calling <code>const data = fetch(url);</code> without <code>await</code> returns
                    a Promise object instead of the actual data values.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-amber-400 block mb-1">Ignoring Errors</strong> Leaving
                    out <code>try/catch</code> blocks can crash your whole application when a
                    network request inevitably fails.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-amber-400 block mb-1">Misunderstanding Queue</strong>{" "}
                    Thinking <code>setTimeout(..., 0)</code> runs instantly, rather than waiting for
                    the synchronous Call Stack to empty.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Best Practices</h4>
                <ul className="text-sm space-y-3 mt-4 text-slate-300">
                  <li className="leading-relaxed">
                    <strong className="text-emerald-400 block mb-1">Prefer async/await</strong> Use
                    the modern syntax over <code>.then()</code> chains whenever possible for better
                    readability and a more natural control flow.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-emerald-400 block mb-1">Handle Every Error</strong>{" "}
                    Always account for failures. Network operations are inherently unreliable.
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-emerald-400 block mb-1">
                      Understand the Event Loop
                    </strong>{" "}
                    Knowing how Microtasks (promises) and Macrotasks (timers) are prioritized helps
                    predict complex execution orders.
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
