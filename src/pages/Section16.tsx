import { Server, Zap, Globe, Cloud, Gauge, ArrowUpRight, Blocks } from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section16Quiz } from "../data/quizzes/section16";

import type { SectionProps } from "../types";

export default function Section16({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={16}
      title="Web Hosting & Performance"
      subtitle="Learn where websites live, how to serve them to users globally, and exactly how to optimize their delivery for maximum speed and scalability."
      icon={<Server className="w-6 h-6" />}
      accentColor="cyan"
      quizId="sec-16"
      quizQuestions={section16Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">1. DNS & Types of Hosting</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              When a user types a <strong>Domain Name</strong> (like <code>example.com</code>), the{" "}
              <strong>DNS (Domain Name System)</strong> translates that human-readable address into
              an <strong>IP Address</strong> (like <code>192.168.1.1</code>), so the computer knows
              exactly which <strong>Web Server</strong> to request the web files from.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Blocks className="w-4 h-4 text-emerald-400" /> Shared & VPS Hosting
                </strong>
                <ul className="text-sm text-slate-400 list-disc ml-4 space-y-1 mt-2">
                  <li>
                    <strong className="text-emerald-300">Shared:</strong> Multiple websites share
                    the exact same physical server and its resources. Cheap, but low performance.
                  </li>
                  <li>
                    <strong className="text-emerald-300">VPS (Virtual Private Server):</strong> Uses
                    virtualization to give your app isolated, dedicated resources on a shared
                    machine. Better control and speed.
                  </li>
                </ul>
              </div>
              <div className="bg-[#0d1117] border border-white/10 p-6 rounded-2xl">
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Cloud className="w-4 h-4 text-blue-400" /> Cloud & Dedicated Hosting
                </strong>
                <ul className="text-sm text-slate-400 list-disc ml-4 space-y-1 mt-2">
                  <li>
                    <strong className="text-blue-300">Dedicated:</strong> An entire physical server
                    for one customer. Maximum performance and control.
                  </li>
                  <li>
                    <strong className="text-blue-300">Cloud Hosting:</strong> Uses multiple
                    connected servers across datacenters (AWS, GCP). Highly scalable, flexible, and
                    usually Pay-As-You-Go.
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-sm">
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2">Common Web Servers</strong>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 text-xs m-0">
                  <li>
                    <strong>Apache:</strong> One of the oldest and most popular servers.
                  </li>
                  <li>
                    <strong>Nginx:</strong> High-performance lightweight server.
                  </li>
                  <li>
                    <strong>Microsoft IIS:</strong> Windows-based server.
                  </li>
                  <li>
                    <strong>Node.js Server:</strong> JavaScript runtime-based server.
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <strong className="text-white block mb-2">Static vs Dynamic Hosting</strong>
                <ul className="text-slate-400 list-disc ml-4 space-y-1 text-xs m-0">
                  <li>
                    <strong>Static:</strong> Serve fixed files (HTML/CSS/JS). Platforms: Vercel,
                    Netlify, GitHub Pages.
                  </li>
                  <li>
                    <strong>Dynamic:</strong> Generate content dynamically via logic/databases.
                    Platforms: AWS EC2, Render, Heroku.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-cyan-500/10 p-6 rounded-2xl border border-cyan-500/20 text-sm mt-8">
              <strong className="text-cyan-300 block mb-2">Environment Variables</strong>
              <p className="text-cyan-100/70 mb-3">
                In Production environments, sensitive configuration values (like API keys, JWT
                secrets, database passwords) must NEVER be hardcoded into the source code. Instead,
                we use Environment Variables.
              </p>
              <CodeBlock
                code={`PORT=3000\nDB_PASSWORD=secret123\nJWT_SECRET=super_secret_key`}
                title=".env (Server only)"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">2. Optimization & Content Delivery</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Web Performance refers to how fast websites load and respond. High latency (delay)
              causes user frustration, higher bounce rates, and lower SEO rankings.
            </p>

            <h4 className="text-white mt-0 font-medium">Techniques for Maximum Speed</h4>
            <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10 mb-4 text-sm text-slate-300">
              <strong className="text-white block mb-1">Latency vs. Bandwidth</strong>
              <p className="mb-0 text-slate-400">
                <strong>Latency</strong> is the delay between a request and a response.{" "}
                <strong>Bandwidth</strong> is the total amount of data that can be transferred over
                time. Both must be managed for a fast site.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white">Minification & Bundling</strong>
                <p className="text-slate-400 mt-1">
                  Removing spaces, comments, and combining multiple JS/CSS files into one to reduce
                  file size and total HTTP requests.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white">Lazy Loading</strong>
                <p className="text-slate-400 mt-1">
                  Delaying the loading of non-critical resources (like images further down the page)
                  until the user actually scrolls to them.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white">Compression (Gzip/Brotli)</strong>
                <p className="text-slate-400 mt-1">
                  Compressing text-based responses (HTML, CSS, JSON) on the server before sending
                  them to the browser.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white">Caching</strong>
                <p className="text-slate-400 mt-1">
                  Temporarily storing frequently used data (in the browser, or in server memory like
                  Redis) to avoid repeating expensive operations.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white">Image Optimization</strong>
                <p className="text-slate-400 mt-1">
                  Compressing, resizing, and using modern formats (like WebP or AVIF) to drastically
                  shrink heavy visual assets.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white">Database & API Optimization</strong>
                <p className="text-slate-400 mt-1">
                  Adding Database Indexes to speed up lookups, optimizing slow queries, and reducing
                  API payload sizes.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col md:flex-row gap-6 items-center bg-[#0d1117] p-6 rounded-2xl border border-white/10 text-sm">
              <div className="w-16 h-16 shrink-0 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center">
                <Globe className="w-8 h-8" />
              </div>
              <div>
                <strong className="text-blue-400 text-base block mb-1">
                  Content Delivery Network (CDN)
                </strong>
                <p className="text-slate-400 m-0">
                  A global network of distributed servers. Instead of serving an image to a user in
                  Japan from your single server in New York, a CDN caches the image in a datacenter
                  in Tokyo and serves it from there. This drastically reduces latency, decreases
                  your main server load, and improves uptime.
                </p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-amber-500 pl-4 py-2 text-sm text-slate-400 bg-amber-500/5 rounded-r-xl">
              <strong className="text-amber-400 block mb-1">Performance Testing Tools</strong>
              Use tools like <strong>Lighthouse</strong>, <strong>GTmetrix</strong>, and{" "}
              <strong>WebPageTest</strong> to continuously audit your website's performance,
              accessibility, SEO, and best practices.
            </div>

            <div className="mt-8 bg-cyan-500/10 border-l-4 border-cyan-500 p-6 rounded-r-2xl">
              <h4 className="text-white m-0 flex items-center gap-2">
                <span className="text-cyan-400 text-xl">💡</span> Lecturer's Insight: Cache
                Invalidation
              </h4>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                As the famous software engineering quote goes,{" "}
                <em>
                  "There are only two hard things in Computer Science: cache invalidation and naming
                  things."
                </em>{" "}
                When you use a CDN or browser caching, you must have a solid strategy to clear
                (invalidate) that cache when you push a new version of your site, otherwise users
                will be stuck viewing old, broken, or outdated files!
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Gauge className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl text-white font-medium">3. Scaling & Architecture</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              When an application receives surging traffic, the server might struggle. Scaling
              provides a way to handle increased load.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <h4 className="text-emerald-400 mt-0 flex items-center gap-2 border-b border-emerald-500/20 pb-2">
                  <ArrowUpRight className="w-4 h-4" /> Vertical Scaling
                </h4>
                <p className="text-sm text-slate-300">
                  Increasing the hardware power of your <em>single existing server</em> (Adding more
                  CPU power, RAM, or storage).
                </p>
                <span className="text-xs text-slate-500 bg-black px-2 py-1 rounded border border-white/5">
                  Limit: A single machine can only get so big.
                </span>
              </div>
              <div className="space-y-4">
                <h4 className="text-blue-400 mt-0 flex items-center gap-2 border-b border-blue-500/20 pb-2">
                  <Blocks className="w-4 h-4" /> Horizontal Scaling
                </h4>
                <p className="text-sm text-slate-300">
                  Adding <em>more servers</em> to run your app, distributing the workload across
                  multiple parallel machines.
                </p>
                <span className="text-xs text-slate-500 bg-black px-2 py-1 rounded border border-white/5">
                  Limit: Requires complex architecture and load balancing.
                </span>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-sm">
              <strong className="text-white block mb-2">Load Balancing</strong>
              <p className="text-slate-400 m-0 mb-4">
                When you horizontally scale across multiple servers, you need a{" "}
                <strong>Load Balancer</strong> sitting in front of them. The load balancer receives
                the user's request and cleanly routes it to whichever server has the least traffic,
                preventing any single server from overloading.
              </p>

              <strong className="text-white block mb-2">
                Production vs Development & Monitoring
              </strong>
              <p className="text-slate-400 m-0 text-xs">
                Production environments (unlike local Development) require strict security (HTTPS,
                Firewalls, DDoS protection), constant monitoring (CPU usage, logs, error tracking),
                guarantees of <strong>Uptime (e.g. 99.9%)</strong>, and automated{" "}
                <strong>Backups</strong> for disaster recovery. Modern cloud-native apps often use
                Containers, Kubernetes, and Auto-scaling to manage all this automatically.
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
