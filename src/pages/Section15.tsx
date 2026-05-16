import {
  Search,
  Globe,
  Layers,
  Smartphone,
  TrendingUp,
  AlertCircle,
  BarChart3,
} from "lucide-react";
import { Reveal } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section15Quiz } from "../data/quizzes/section15";

import type { SectionProps } from "../types";

export default function Section15({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={15}
      title="SEO & Web Analytics"
      subtitle="Learn how to improve search rankings, increase organic traffic, and measure user behavior using Web Analytics."
      icon={<Search className="w-6 h-6" />}
      accentColor="fuchsia"
      quizId="sec-15"
      quizQuestions={section15Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">1. How Search Engines Work</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400">
              <strong>SEO (Search Engine Optimization)</strong> is the process of improving website
              visibility and increasing <strong>organic</strong> (unpaid) traffic from search
              engines like Google or Bing.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Globe className="w-4 h-4 text-blue-400" /> 1. Crawling
                </strong>
                <p className="text-sm text-slate-400">
                  Bots discover new or updated web pages by following links.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                <strong className="text-white flex items-center gap-2 mb-2">
                  <Layers className="w-4 h-4 text-emerald-400" /> 2. Indexing
                </strong>
                <p className="text-sm text-slate-400">
                  The crawler's findings are analyzed and stored in a massive database.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                <strong className="text-white flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-amber-400" /> 3. Ranking
                </strong>
                <p className="text-sm text-slate-400">
                  When a user searches, the engine returns the most relevant results from the index.
                </p>
              </div>
            </div>

            <h4 className="text-white border-b border-fuchsia-500/20 pb-2 mb-4">
              The 3 Pillars of SEO
            </h4>
            <div className="space-y-4">
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 flex flex-col md:flex-row gap-4">
                <div className="md:w-1/4 shrink-0 font-medium text-fuchsia-300">On-Page SEO</div>
                <div className="text-sm text-slate-400">
                  Optimizing content inside the website. Includes{" "}
                  <strong className="text-white">Keywords</strong> (based on search intent:
                  informational, navigational, transactional, commercial),{" "}
                  <strong className="text-white">Title Tags & Meta Descriptions</strong>, Header
                  structure (H1-H6), semantic URLs, and{" "}
                  <strong className="text-white">Image Optimization</strong> (descriptive names, alt
                  text, and compression).
                </div>
              </div>
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 flex flex-col md:flex-row gap-4">
                <div className="md:w-1/4 shrink-0 font-medium text-blue-300">Off-Page SEO</div>
                <div className="text-sm text-slate-400">
                  Building external website reputation, primarily driven by{" "}
                  <strong>Backlinks</strong> (other trusted websites linking to your site—a key
                  signal of domain authority and trust).
                </div>
              </div>
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 flex flex-col md:flex-row gap-4">
                <div className="md:w-1/4 shrink-0 font-medium text-emerald-300">Technical SEO</div>
                <div className="text-sm text-slate-400">
                  Optimizing infrastructure: Fast performance, HTTPS security,{" "}
                  <code>robots.txt</code>, XML Sitemaps, <strong>Canonical URLs</strong> (preventing
                  duplicate content penalties), <strong>Structured Data / Schema Markup</strong>{" "}
                  (helping engines understand content via JSON-LD), and Mobile-First Indexing.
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
            <Smartphone className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">2. Core Web Vitals & Mobile SEO</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Google uses <strong>Mobile-First Indexing</strong>, meaning it primarily uses the
              mobile version of the content for indexing and ranking. It also measures user
              experience aggressively using <strong>Core Web Vitals</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl">
                <strong className="text-white block mb-1">LCP (Largest Contentful Paint)</strong>
                <span className="text-xs text-slate-400">
                  Measures loading performance. How fast does the main visible content load? (Goal:
                  &lt;2.5s)
                </span>
              </div>
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <strong className="text-white block mb-1">CLS (Cumulative Layout Shift)</strong>
                <span className="text-xs text-slate-400">
                  Measures visual stability. Do things jump around unexpectedly as the page loads?
                </span>
              </div>
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <strong className="text-white block mb-1">INP (Interaction to Next Paint)</strong>
                <span className="text-xs text-slate-400">
                  Measures responsiveness. How quickly does the site react to a click?
                </span>
              </div>
            </div>

            <div className="mt-8 bg-blue-500/10 border border-blue-500/20 p-5 rounded-xl text-sm">
              <strong className="text-blue-300 flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4" /> Sitemaps and Robots
              </strong>
              <ul className="list-disc ml-4 space-y-1 text-blue-100">
                <li>
                  <strong>sitemap.xml</strong>: A file providing search engines an exact map of all
                  pages they should crawl.
                </li>
                <li>
                  <strong>robots.txt</strong>: Tells crawlers which routes they are <em>Allowed</em>{" "}
                  or <em>Disallowed</em> from visiting (e.g., hiding the <code>/admin</code> panel).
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
            <BarChart3 className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">3. Web Analytics</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="text-sm text-slate-400 mb-6">
              Analytics helps organizations understand user behavior, measure performance, and
              identify problems. Tools like Google Analytics provide metrics to support business
              optimization.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="py-3 px-4 font-semibold text-white">Metric</th>
                    <th className="py-3 px-4 font-semibold text-white">Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-400">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-fuchsia-300 font-medium">Bounce Rate</td>
                    <td className="py-3 px-4">
                      Percentage of users who leave the website quickly after viewing only one page
                      (often indicates poor UX or irrelevant content).
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-fuchsia-300 font-medium">Conversion Rate</td>
                    <td className="py-3 px-4">
                      Percentage of users completing a desired goal (e.g., making a purchase,
                      signing up).
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-fuchsia-300 font-medium">Traffic Sources</td>
                    <td className="py-3 px-4">
                      Where visitors came from (Organic Search, Direct, Referrals, Social Media,
                      Paid Ads).
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-fuchsia-300 font-medium">Dwell Time</td>
                    <td className="py-3 px-4">
                      How long users stay on your pages before returning to search results.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10">
                <strong className="text-white block mb-2">Event Tracking & Heatmaps</strong>
                <p className="text-xs text-slate-400">
                  Analytics aren't just for page visits. You can track <strong>Events</strong>{" "}
                  (button clicks, video plays). Some tools provide <strong>Heatmaps</strong> to
                  visually show where users click and how far they scroll.
                </p>
              </div>
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10">
                <strong className="text-white block mb-2">A/B Testing</strong>
                <p className="text-xs text-slate-400">
                  Comparing two versions of a webpage or component (e.g., a green button vs a red
                  button) to determine which one performs better for conversion rates.
                </p>
              </div>
              <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 md:col-span-2 flex flex-col gap-2">
                <strong className="text-white block">Essential SEO & Analytics Tools</strong>
                <ul className="text-xs text-slate-400 list-disc ml-4 space-y-1">
                  <li>
                    <strong>Google Analytics:</strong> The industry standard for tracking traffic,
                    sessions, and conversion events.
                  </li>
                  <li>
                    <strong>Google Search Console:</strong> Monitors indexing, detects SEO problems,
                    and manages sitemaps directly with Google.
                  </li>
                  <li>
                    <strong>Lighthouse:</strong> Built-in Chrome DevTools auditor for SEO,
                    accessibility, and Core Web Vitals performance.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-rose-500 pl-4 py-3 text-sm text-slate-400 bg-rose-500/5 rounded-r-xl">
              <strong className="text-rose-400 mb-2 flex text-base items-center gap-2">
                <AlertCircle className="w-5 h-5" /> Common SEO Mistakes & Black Hat SEO
              </strong>
              <p className="mb-2">
                Avoid unethical ranking manipulations (Black Hat SEO) like <em>Keyword Stuffing</em>
                , hidden text, and link farms. Search engines will penalize or completely ban a site
                employing these tactics.
              </p>
              <ul className="list-disc ml-4 space-y-1 text-slate-300">
                <li>
                  <strong>Slow Websites:</strong> Hurts rankings drastically and drives users away.
                </li>
                <li>
                  <strong>Poor Mobile Optimization:</strong> Devastating due to Mobile-First
                  Indexing.
                </li>
                <li>
                  <strong>Missing Meta Tags:</strong> Reduces search visibility and click-through
                  rates.
                </li>
                <li>
                  <strong>Duplicate Content:</strong> Confuses search engines on which page to
                  prioritize.
                </li>
              </ul>
            </div>

            <div className="mt-8 bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
              <h4 className="text-white m-0 flex items-center gap-2 mb-4">
                <span className="text-emerald-400 text-xl">💡</span> Lecturer's Insight:
                Accessibility = SEO
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Many developers view Web Accessibility (a11y) and SEO as separate tasks.{" "}
                <strong>They are intensely connected.</strong> Search engine bots basically "see"
                your website exactly the way a Screen Reader used by a visually impaired user does.
                If you use Semantic HTML (like <code>&lt;nav&gt;</code> instead of{" "}
                <code>&lt;div&gt;</code>), provide descriptive <code>alt</code> text for images, and
                ensure good text contrast, you are simultaneously improving the UX for disabled
                users <em>and</em> skyrocketing your SEO rankings.
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
