import {
  FileCode2,
  AppWindow,
  Type,
  ShieldCheck,
  SquareTerminal,
  Hash,
  Box,
  Link2,
  ListPlus,
  MousePointerClick,
  Columns,
  AlignLeft,
  ToggleLeft,
  SearchCheck,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section2Quiz } from "../data/quizzes/section2";

import type { SectionProps } from "../types";

export default function Section2({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={2}
      title="HTML Fundamentals"
      subtitle="Learn the foundational markup language that constructs every page on the web. We dive into documents, elements, semantics, and forms."
      icon={<FileCode2 className="w-6 h-6" />}
      accentColor="indigo"
      quizId="sec-2"
      quizQuestions={section2Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <AppWindow className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction & Structure</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300 space-y-6">
            <p>
              HTML stands for <strong>HyperText Markup Language</strong>. It is the core language
              used to structure web pages and give meaning to the content within them. HTML does not
              style content (CSS does that) and it does not make content interactive (JavaScript
              does that).
            </p>

            <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl space-y-4">
              <h3 className="text-white font-medium">Anatomy of an HTML Document</h3>
              <p className="text-sm text-slate-400">
                Every single web page follows this foundational shell structure.
              </p>

              <CodeBlock
                code={`<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Hello World</h1>
</body>
</html>`}
                title="HTML"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <code className="text-indigo-400 mb-2 block font-bold">&lt;!DOCTYPE html&gt;</code>
                <p className="text-sm text-slate-400">
                  Tells the browser to process the document using modern HTML5 standards.
                </p>
              </div>
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <code className="text-indigo-400 mb-2 block font-bold">&lt;html&gt;</code>
                <p className="text-sm text-slate-400">
                  The absolute root element of the webpage that wraps all other code.
                </p>
              </div>
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <code className="text-indigo-400 mb-2 block font-bold">&lt;head&gt;</code>
                <p className="text-sm text-slate-400">
                  Contains invisible metadata like page titles, CSS links, and SEO tags.
                </p>
              </div>
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <code className="text-indigo-400 mb-2 block font-bold">&lt;body&gt;</code>
                <p className="text-sm text-slate-400">
                  Contains all the visible content a user actually views on the screen.
                </p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-indigo-500 pl-4 py-2">
              <h4 className="text-white m-0 text-lg">The DOM Tree</h4>
              <p className="text-sm text-slate-400 mt-2">
                Browsers read your HTML and construct a <strong>Document Object Model (DOM)</strong>{" "}
                tree. Every tag becomes a "Node" with parent-child relationships. E.g., the{" "}
                <code>&lt;body&gt;</code> is the parent to your <code>&lt;h1&gt;</code> child.
                Understanding this tree architecture is crucial for when we later use JavaScript to
                manipulate it.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <SquareTerminal className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">2. Elements & Attributes</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              An <strong>HTML Element</strong> usually consists of an opening tag, the content, and
              a closing tag. <strong>Attributes</strong> live inside the opening tag and provide
              extra information or configuration.
            </p>

            <div className="mt-8 flex flex-col md:flex-row gap-6 p-6 md:p-8 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl items-center">
              <div className="flex-1 space-y-4">
                <h4 className="text-white text-lg m-0 leading-tight">Attributes Syntax</h4>
                <p className="text-slate-400 text-sm m-0 leading-relaxed">
                  Attributes always follow the pattern <code>name="value"</code>. Here,{" "}
                  <code className="text-indigo-300">href</code> specifies where a link should
                  navigate.
                </p>
              </div>
              <div className="w-full md:w-auto shrink-0 shadow-2xl">
                <CodeBlock code={`<a href="https://google.com">Google</a>`} title="HTML" />
              </div>
            </div>

            <h4 className="text-white mt-10">Commonly Used Attributes</h4>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-4 px-4 font-mono font-normal">Attribute</th>
                    <th className="py-4 px-4 font-normal">Core Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 font-light divide-y divide-white/5">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-indigo-400">id / class</td>
                    <td className="py-3 px-4">
                      Identifiers that group or target specific elements, mostly for CSS styling.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-indigo-400">href</td>
                    <td className="py-3 px-4">
                      Specifies the destination URL of a hyperlink anchor <code>&lt;a&gt;</code>{" "}
                      tag.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-indigo-400">src / alt</td>
                    <td className="py-3 px-4">
                      Provides the file path and alternative text description for images.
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
            <Type className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">3. Text, Links & Images</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2 text-white">
                <Hash className="w-4 h-4 text-emerald-400" />
                <h3 className="font-medium">Headings</h3>
              </div>
              <p className="text-sm text-slate-400">
                HTML provides 6 hierarchical heading levels for SEO and structure. Use only one `h1`
                per page.
              </p>
              <CodeBlock
                code={`<h1>Title</h1>
<h2>Section</h2>
<h3>Subsection</h3>`}
                title="HTML"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2 text-white">
                <AlignLeft className="w-4 h-4 text-indigo-400" />
                <h3 className="font-medium">Paragraphs</h3>
              </div>
              <p className="text-sm text-slate-400">
                The standard block container for text. Automatically sizes spacing margins.
              </p>
              <CodeBlock
                code={`<p>This is standard 
text on a page.</p>`}
                title="HTML"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2 text-white">
                <Link2 className="w-4 h-4 text-blue-400" />
                <h3 className="font-medium">Links (Paths)</h3>
              </div>
              <p className="text-sm text-slate-400">
                You can use an <strong>Absolute Path</strong> (
                <code>href="https://google.com"</code>) to link to external sites, or a{" "}
                <strong>Relative Path</strong> (<code>href="/about.html"</code>) to link to internal
                pages on your own site.
              </p>
              <CodeBlock
                code={`<a href="/about.html" 
   target="_blank">
  About Us
</a>`}
                title="HTML"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2 text-white">
                <Box className="w-4 h-4 text-amber-400" />
                <h3 className="font-medium">Images</h3>
              </div>
              <p className="text-sm text-slate-400">
                An empty (self-closing) tag that displays graphics. The <code>alt</code> tag is
                crucial.
              </p>
              <CodeBlock
                code={`<img src="cat.jpg" 
     alt="A cute cat" />`}
                title="HTML"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Columns className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">4. Block, Inline & Semantic HTML</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="flex flex-col md:flex-row gap-6 mb-12">
              <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Box className="w-24 h-24" />
                </div>
                <h3 className="text-emerald-400 mt-0 font-medium">Block Elements</h3>
                <p className="text-sm">
                  They forcefully start on a new line and stretch out to take up the full available
                  width.
                </p>
                <ul className="text-sm font-mono mt-4 text-slate-400">
                  <li>&lt;div&gt;</li>
                  <li>&lt;p&gt;</li>
                  <li>&lt;section&gt;</li>
                  <li>&lt;h1&gt;</li>
                </ul>
              </div>

              <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <AlignLeft className="w-24 h-24" />
                </div>
                <h3 className="text-indigo-400 mt-0 font-medium">Inline Elements</h3>
                <p className="text-sm">
                  They sit side-by-side with other content and only take up exactly as much width as
                  required.
                </p>
                <ul className="text-sm font-mono mt-4 text-slate-400">
                  <li>&lt;span&gt;</li>
                  <li>&lt;a&gt;</li>
                  <li>&lt;strong&gt;</li>
                  <li>&lt;img&gt;</li>
                </ul>
              </div>
            </div>

            <h3 className="text-white">Semantic HTML</h3>
            <p>
              In the early days, websites were built using hundreds of generic{" "}
              <code>&lt;div&gt;</code> tags ("div soup"). Semantic HTML introduced specific tags
              that clearly describe their purpose to search algorithms and assistive screen readers.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white/5 p-4 rounded-xl text-center">
                <code className="text-indigo-400">&lt;header&gt;</code>
                <p className="text-xs text-slate-400 mt-2">Logo & Navigation.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl text-center">
                <code className="text-indigo-400">&lt;main&gt;</code>
                <p className="text-xs text-slate-400 mt-2">The unique core content.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl text-center">
                <code className="text-indigo-400">&lt;article&gt;</code>
                <p className="text-xs text-slate-400 mt-2">
                  Independent, reusable pieces (e.g. blog post).
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl text-center">
                <code className="text-indigo-400">&lt;footer&gt;</code>
                <p className="text-xs text-slate-400 mt-2">Copyright & legal links.</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ListPlus className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">5. Lists & Tables</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <p className="text-slate-300">
                You can group items linearly using bulleted unordered lists (<code>ul</code>) or
                numbered ordered lists (<code>ol</code>). List items are defined with{" "}
                <code>li</code>.
              </p>
              <CodeBlock
                code={`<ul>
    <li>Apples</li>
    <li>Bananas</li>
</ul>

<ol>
    <li>Step One</li>
    <li>Step Two</li>
</ol>`}
                title="HTML"
              />
            </div>

            <div className="space-y-4">
              <p className="text-slate-300">
                Tables render data in grids using Table Rows (<code>tr</code>), Table Headings (
                <code>th</code>), and strict Table Data Cells (<code>td</code>).
              </p>
              <CodeBlock
                code={`<table>
    <tr>
        <th>Name</th>
        <th>Age</th>
    </tr>
    <tr>
        <td>John</td>
        <td>25</td>
    </tr>
</table>`}
                title="HTML"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <MousePointerClick className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">6. Interactive Forms</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Forms are the main vehicle for users to submit data back to a server. They contain
              strict field types to validate constraints like required numbers, dates, or emails.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
              <div className="space-y-6">
                <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                  <h4 className="text-white mt-0 mb-4 font-medium">Core Form Structure</h4>
                  <CodeBlock
                    code={`<form action="/login" method="POST">
    <label for="email">Email</label>
    <input id="email" type="email" required>
    
    <label for="pass">Word</label>
    <input id="pass" type="password">
    
    <button type="submit">Login</button>
</form>`}
                    title="HTML"
                  />
                  <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                    Always use <code>label</code> elements mapped to inputs via "id" matching for
                    high usability and clickability.
                  </p>
                </div>

                <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                  <h4 className="text-white mt-0 mb-4 font-medium">Form Grouping & Attributes</h4>
                  <div className="text-sm text-slate-300 space-y-4">
                    <div>
                      <strong className="text-indigo-400 block mb-1">action & method</strong>
                      <code>action="/path"</code> points to where data is sent.{" "}
                      <code>method="POST"</code> securely sends data in the background, while{" "}
                      <code>method="GET"</code> appends data to the URL (like search queries).
                    </div>
                    <div>
                      <strong className="text-indigo-400 block mb-1">
                        &lt;fieldset&gt; and &lt;legend&gt;
                      </strong>
                      Use <code>&lt;fieldset&gt;</code> to group related form controls together, and{" "}
                      <code>&lt;legend&gt;</code> to provide a caption for the group. Good for large
                      forms.
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-white items-center gap-2 flex mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Native Validation & Fields
                </h4>
                <ul className="space-y-3">
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">
                      &lt;input type="email"&gt;
                    </code>
                    <span className="text-sm">Rejects missing "@" signs.</span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">
                      &lt;input type="radio"&gt;
                    </code>
                    <span className="text-sm">Only one value from a group.</span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">&lt;textarea&gt;</code>
                    <span className="text-sm">Enables multi-line scrolling inputs.</span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-amber-400 font-bold shrink-0">required</code>
                    <span className="text-sm">Halts submission until field is filled.</span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-amber-400 font-bold shrink-0">placeholder="..."</code>
                    <span className="text-sm">Faded background hint text.</span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-amber-400 font-bold shrink-0">disabled</code>
                    <span className="text-sm">
                      Makes field un-editable and excludes its value from submission.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-amber-400 font-bold shrink-0">readonly</code>
                    <span className="text-sm">
                      Makes field un-editable, but its value is still submitted.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <ToggleLeft className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">
              7. Advanced Form Controls & Multimedia
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Beyond standard text inputs, HTML provides specialized interactive elements for richer
              data collection and media playback.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
              <div className="space-y-4">
                <h4 className="text-white">Advanced Inputs</h4>
                <ul className="space-y-3">
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">&lt;select&gt;</code>
                    <span className="text-sm">
                      Creates a dropdown menu. Used with <code>&lt;option&gt;</code> and{" "}
                      <code>&lt;optgroup&gt;</code> tags.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">
                      &lt;input type="file"&gt;
                    </code>
                    <span className="text-sm">
                      Prompts the user to select and upload a local file.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">
                      &lt;input type="range"&gt;
                    </code>
                    <span className="text-sm">
                      Displays a visual slider constraint for numeric values.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">
                      &lt;input type="checkbox"&gt;
                    </code>
                    <span className="text-sm">
                      Allows the user to select multiple options in a set.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <code className="text-indigo-400 font-bold shrink-0">
                      &lt;button type="reset"&gt;
                    </code>
                    <span className="text-sm">
                      Clears all filled data in the nearest parent form.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white">Native Multimedia</h4>
                <p className="text-sm text-slate-400">
                  Modern HTML5 no longer requires third-party plugins (like Flash) to play audio or
                  video. Native tags allow embedding media right into the structure.
                </p>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <CodeBlock
                    code={`<video controls width="100%">
    <source src="movie.mp4" type="video/mp4">
</video>

<audio controls>
    <source src="song.mp3" type="audio/mp3">
</audio>`}
                    title="HTML"
                  />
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
            <SearchCheck className="w-5 h-5 text-indigo-400" />
            <h2 className="text-2xl text-white font-medium">
              8. Best Practices: Accessibility & SEO
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Great HTML isn't just about what looks right on the screen. It is about building
              resilient websites that search engines can read and everyone can use.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                <h4 className="text-emerald-400 mt-0">Accessibility (A11y)</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    • ALWAYS include descriptive <code>alt</code> text on images.
                  </li>
                  <li>
                    • Bind <code>&lt;label&gt;</code> elements directly to their inputs using the{" "}
                    <code>for</code> attribute matching the input's <code>id</code>.
                  </li>
                  <li>
                    • Ensure interactive elements like buttons are keyboard accessible (avoid
                    replacing a <code>button</code> with a clickable <code>div</code>).
                  </li>
                  <li>
                    • Use semantic tags so screen readers understand where the main content sits vs
                    navigation headers.
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                <h4 className="text-indigo-400 mt-0">SEO & Structure</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    • ONLY use one <code>&lt;h1&gt;</code> per page to establish the primary topic.
                  </li>
                  <li>
                    • Never skip heading levels (don't jump from an <code>h2</code> straight to an{" "}
                    <code>h4</code>).
                  </li>
                  <li>
                    • Keep <code>&lt;title&gt;</code> tags concise and descriptive within the{" "}
                    <code>&lt;head&gt;</code>.
                  </li>
                  <li>
                    • Use HTML Entities (like <code>&amp;lt;</code> for <code>&lt;</code>, and{" "}
                    <code>&amp;amp;</code> for <code>&amp;</code>) to print reserved characters
                    safely.
                  </li>
                </ul>
              </div>
            </div>

            <h4 className="text-white mt-8 mb-4">Common Beginner Anti-Patterns</h4>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-full border border-red-500/20 shadow-sm">
                Forgetting closing tags
              </span>
              <span className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-full border border-red-500/20 shadow-sm">
                "Div soup" (using divs for everything)
              </span>
              <span className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-full border border-red-500/20 shadow-sm">
                Missing `alt` attributes
              </span>
              <span className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-full border border-red-500/20 shadow-sm">
                Inputs without labels
              </span>
              <span className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-full border border-red-500/20 shadow-sm">
                Inline arbitrary <code>&lt;br&gt;</code> tags for spacing
              </span>
            </div>

            <p className="mt-8">
              A helpful trick: Use <code>&lt;!-- --&gt;</code> to comment out code or leave notes
              for yourself. Browsers ignore comments entirely.
            </p>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
