import {
  Palette,
  Layers,
  BoxSelect,
  SquareTerminal,
  LayoutTemplate,
  Smartphone,
  Wand2,
  Paintbrush,
  Type,
  AlertTriangle,
} from "lucide-react";
import { Reveal, CodeBlock } from "../components/ui/LayoutElements";
import { SectionLayout } from "../components/ui/SectionLayout";
import { section3Quiz } from "../data/quizzes/section3";

import type { SectionProps } from "../types";

export default function Section3({ onComplete, isCompleted }: SectionProps) {
  return (
    <SectionLayout
      sectionNumber={3}
      title="CSS Fundamentals"
      subtitle="Master the styling language of the web. Learn the Box Model, layouts via Flexbox and Grid, responsiveness, and creating beautiful, scalable styles."
      icon={<Palette className="w-6 h-6" />}
      accentColor="fuchsia"
      quizId="sec-3"
      quizQuestions={section3Quiz}
      onComplete={onComplete}
      isCompleted={isCompleted}
    >
      <Reveal delay={0.1}>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Paintbrush className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">1. Introduction & Adding CSS</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              <strong>CSS (Cascading Style Sheets)</strong> is the language you use to style and
              layout your HTML documents. While HTML provides the skeleton and meaning, CSS dictates
              colors, fonts, spacing, animations, and responsiveness.
            </p>

            <h3 className="text-white mt-8 mb-4">Three Ways to Add CSS</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-fuchsia-400 block mb-2">Inline CSS</strong>
                <p className="text-sm text-slate-400 mb-4">
                  Written directly inside the HTML element via the <code>style</code> attribute. Bad
                  practice at scale.
                </p>
                <CodeBlock
                  code={`<p style="color:red">
  Text
</p>`}
                  title="HTML"
                />
              </div>
              <div className="p-5 bg-white/5 rounded-xl border border-white/5">
                <strong className="text-fuchsia-400 block mb-2">Internal CSS</strong>
                <p className="text-sm text-slate-400 mb-4">
                  Placed inside a <code>&lt;style&gt;</code> block within the HTML document's{" "}
                  <code>&lt;head&gt;</code>.
                </p>
                <CodeBlock
                  code={`<style>
  p { color: blue; }
</style>`}
                  title="HTML"
                />
              </div>
              <div className="p-5 rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/5">
                <strong className="text-fuchsia-400 block mb-2">External CSS</strong>
                <p className="text-sm text-slate-400 mb-4">
                  Written in a separate <code>.css</code> file.{" "}
                  <strong>The industry standard</strong> for maintainability.
                </p>
                <CodeBlock code={`<link rel="stylesheet" href="styles.css">`} title="HTML" />
              </div>
            </div>

            <div className="mt-8 flex flex-col md:flex-row gap-6 p-6 md:p-8 bg-[#141418] border border-white/5 rounded-2xl items-center">
              <div className="flex-1 space-y-4">
                <h4 className="text-white text-lg m-0 leading-tight">Basic Syntax Structure</h4>
                <p className="text-slate-400 text-sm m-0 leading-relaxed">
                  CSS consists of a <strong>Selector</strong> (what to target), a{" "}
                  <strong>Property</strong> (what to change), and a <strong>Value</strong> (the
                  resulting change).
                </p>
              </div>
              <div className="w-full md:w-auto shrink-0 shadow-2xl">
                <CodeBlock
                  code={`p {
    color: red;
    font-size: 20px;
}`}
                  title="CSS"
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
            <SquareTerminal className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">
              2. Selectors, Specificity & The Cascade
            </h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <h3 className="text-white">Selectors</h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-4 px-4 font-mono font-normal">Selector Type</th>
                    <th className="py-4 px-4 font-mono font-normal">Syntax Example</th>
                    <th className="py-4 px-4 font-normal">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300 font-light divide-y divide-white/5">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white">Element</td>
                    <td className="py-3 px-4 text-fuchsia-400 font-mono">p {`{}`}</td>
                    <td className="py-3 px-4">Targets all specific HTML tags directly.</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white">Class</td>
                    <td className="py-3 px-4 text-fuchsia-400 font-mono">.card {`{}`}</td>
                    <td className="py-3 px-4">
                      Targets any element with <code>class="card"</code>. Highly reusable.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white">ID</td>
                    <td className="py-3 px-4 text-fuchsia-400 font-mono">#header {`{}`}</td>
                    <td className="py-3 px-4">
                      Targets exactly one element with <code>id="header"</code>. Strict.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white">Descendant</td>
                    <td className="py-3 px-4 text-fuchsia-400 font-mono">div p {`{}`}</td>
                    <td className="py-3 px-4">
                      Targets tags nested inside a parent (e.g. all <code>p</code> within a{" "}
                      <code>div</code>).
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white">Child</td>
                    <td className="py-3 px-4 text-fuchsia-400 font-mono">div &gt; p {`{}`}</td>
                    <td className="py-3 px-4">Targets direct children only (not nested deeper).</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white">Adjacent Sibling</td>
                    <td className="py-3 px-4 text-fuchsia-400 font-mono">h1 + p {`{}`}</td>
                    <td className="py-3 px-4">
                      Targets the first element immediately following another.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-white/5 p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Layers className="w-24 h-24" />
                </div>
                <h4 className="text-amber-400 mt-0">The Cascade & Specificity</h4>
                <p className="text-sm mt-3">
                  When rules conflict, the <strong>Cascade</strong> determines the winner based on
                  Specificity. Think of it as a point system:
                </p>
                <ul className="text-xs space-y-1 mt-3 font-mono text-slate-400">
                  <li>
                    <strong className="text-fuchsia-400">Inline Style:</strong> 1000 points
                  </li>
                  <li>
                    <strong className="text-amber-400">ID Selector (#):</strong> 100 points
                  </li>
                  <li>
                    <strong className="text-emerald-400">Class (.):</strong> 10 points
                  </li>
                  <li>
                    <strong className="text-sky-400">Element (p):</strong> 1 point
                  </li>
                </ul>
                <p className="text-xs text-slate-500 mt-3 border-t border-white/10 pt-2">
                  A rule with 1 ID and 2 Classes beats a rule with 14 Classes!
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-2xl">
                <h4 className="text-red-400 mt-0">!important</h4>
                <p className="text-sm mt-3">
                  Adding <code>!important</code> to a CSS value overrides nearly all specificity
                  rules natively. Use it very sparingly, as it completely breaks the cascading
                  nature of CSS and makes code a nightmare to maintain.
                </p>
                <CodeBlock code={`color: red !important;`} title="CSS" />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Type className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">3. Typography, Colors & Units</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white mt-0">Colors & Backgrounds</h4>
                <p className="text-sm">CSS supports several color formats:</p>
                <ul className="text-sm space-y-2 mt-4">
                  <li>
                    <strong>Color Names:</strong> <code>red</code>, <code>blue</code>
                  </li>
                  <li>
                    <strong>HEX Values:</strong> <code>#ff0000</code>, <code>#000000</code>
                  </li>
                  <li>
                    <strong>RGB / RGBA:</strong> <code>rgb(255, 0, 0)</code>,{" "}
                    <code>rgba(0, 0, 0, 0.5)</code> (with opacity)
                  </li>
                  <li>
                    <strong>HSL:</strong> Hue, Saturation, Lightness.
                  </li>
                </ul>
                <p className="text-sm mt-4 text-slate-400">
                  Use <code>background-color</code>, <code>background-image</code>,{" "}
                  <code>background-size</code>, and <code>background-repeat</code> to control
                  backgrounds.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white mt-0">Text Styling</h4>
                <ul className="text-sm space-y-2 mt-4">
                  <li>
                    <code>font-size: 20px;</code> - Size of the font.
                  </li>
                  <li>
                    <code>font-family: Arial, sans-serif;</code> - Font choice.
                  </li>
                  <li>
                    <code>font-weight: bold;</code> - Thickness (e.g., normal, bold, 400, 700).
                  </li>
                  <li>
                    <code>text-align: center;</code> - Horizontal alignment.
                  </li>
                  <li>
                    <code>text-decoration: underline;</code> - Adds lines (underline, line-through).
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl mt-8 border border-white/5">
              <h4 className="text-fuchsia-400 mt-0">CSS Units</h4>
              <p className="text-sm mb-4">
                You must measure sizes correctly for responsive design.
              </p>
              <ul className="text-sm space-y-3 text-slate-300">
                <li>
                  <strong className="text-white bg-slate-800 px-2 py-1 rounded">px (Pixels)</strong>{" "}
                  Fixed absolute scale. E.g., <code>width: 200px</code>.
                </li>
                <li>
                  <strong className="text-white bg-slate-800 px-2 py-1 rounded">
                    % (Percentages)
                  </strong>{" "}
                  Scales relative to the exact width/height of its direct Parent.
                </li>
                <li>
                  <strong className="text-white bg-slate-800 px-2 py-1 rounded">vw / vh</strong> 1vw
                  = 1% of the entire Viewport (Screen) width. Perfect for full height sections
                  (100vh).
                </li>
                <li>
                  <strong className="text-white bg-slate-800 px-2 py-1 rounded">em vs rem</strong>{" "}
                  <code>em</code> scales relative to the font-size of its immediate parent (causing
                  math headaches). <code>rem</code> scales relative to the Root (
                  <code>&lt;html&gt;</code>) font size (usually 16px).{" "}
                  <strong>
                    Always prefer <code>rem</code> for fonts and spacing!
                  </strong>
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
            <BoxSelect className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">4. The CSS Box Model</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Every element in CSS is a rectangular box. The <strong>Box Model</strong> dictates how
              spacing is calculated around and inside this box.
            </p>

            <div className="mt-8 flex flex-col md:flex-row gap-8 items-center bg-[#141418] p-8 rounded-2xl border border-white/5">
              <div className="flex-1 space-y-4">
                <div>
                  <strong className="text-white p-1 bg-white/10 rounded">Content</strong>: The
                  text/images.
                </div>
                <div>
                  <strong className="text-emerald-400 lg:p-1 lg:bg-emerald-500/10 rounded">
                    Padding
                  </strong>
                  : Space INSIDE the border. Pushes background out.
                </div>
                <div>
                  <strong className="text-amber-400 lg:p-1 lg:bg-amber-500/10 rounded">
                    Border
                  </strong>
                  : The outline wrapping the padding.
                </div>
                <div>
                  <strong className="text-fuchsia-400 lg:p-1 lg:bg-fuchsia-500/10 rounded">
                    Margin
                  </strong>
                  : Invisible space OUTSIDE the border pushing away other items.
                </div>
              </div>

              <div className="flex-1 w-full max-w-xs aspect-square bg-[#0e0e11] rounded-xl flex items-center justify-center relative shadow-xl overflow-hidden border border-white/5">
                {/* Margin */}
                <div className="absolute inset-2 border-2 border-dashed border-fuchsia-500/30 bg-fuchsia-500/5 flex items-start justify-center pt-2 text-xs text-fuchsia-500/50 font-bold tracking-widest">
                  MARGIN
                </div>
                {/* Border */}
                <div className="absolute inset-10 border-2 border-solid border-amber-500/50 bg-[#0e0e11] flex items-start justify-center pt-2 text-xs text-amber-500/70 font-bold tracking-widest shadow-lg">
                  BORDER
                </div>
                {/* Padding */}
                <div className="absolute inset-16 border border-dashed border-emerald-500/30 bg-emerald-500/10 flex items-start justify-center pt-3 text-xs text-emerald-500/70 font-bold tracking-widest shadow-inner">
                  PADDING
                </div>
                {/* Content */}
                <div className="absolute inset-[100px] bg-white/10 rounded border border-white/20 flex flex-col items-center justify-center text-xs text-white shadow-xl">
                  CONTENT
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-indigo-400 mt-0">
                Crucial Concept: <code>box-sizing: border-box</code>
              </h4>
              <p className="text-sm mt-3">
                By default, if you set <code>width: 300px</code> and add 20px of padding, the
                element becomes 340px wide natively (Content-Box). By applying{" "}
                <code>box-sizing: border-box;</code>, the padding shrinks the content inward
                instead, guaranteeing your element stays exactly 300px wide. Always use this.
              </p>
            </div>

            <div className="mt-8 border-l-2 border-slate-700 pl-4 py-2">
              <h4 className="text-white m-0 text-lg">
                The <code>overflow</code> Property
              </h4>
              <p className="text-sm text-slate-400 mt-2">
                When content is larger than its box dimensions, <code>overflow</code> dictates what
                happens. Values include <code>visible</code> (default, freely spills out),{" "}
                <code>hidden</code> (clips content), <code>scroll</code> (forces scrollbars), or{" "}
                <code>auto</code> (scrolls only if strictly necessary).
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <LayoutTemplate className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">5. Display, Positioning & Layouts</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Layout in CSS is primarily controlled by the <code>display</code> property.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full text-left text-sm border-collapse">
                <tbody className="text-slate-300 font-light divide-y divide-white/5">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-fuchsia-400 w-1/4">none</td>
                    <td className="py-3 px-4">
                      Completely hides the element. It is removed from the layout entirely.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-fuchsia-400">block</td>
                    <td className="py-3 px-4">
                      Takes full horizontal width. <code>div</code>, <code>p</code>, <code>h1</code>{" "}
                      default to this.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-fuchsia-400">inline</td>
                    <td className="py-3 px-4">
                      Only takes as much width as required. Cannot set manual width/height.{" "}
                      <code>span</code>, <code>a</code>.
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-fuchsia-400">inline-block</td>
                    <td className="py-3 px-4">
                      Flows inline with text, but allows manual <code>width</code> and{" "}
                      <code>height</code> to be set.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-white mt-10">Flexbox (One-Dimensional)</h3>
            <p className="mb-4">
              Flexbox makes it incredibly easy to align elements inside a container. It operates on
              two axes: the <strong>Main Axis</strong> (controlled by <code>justify-content</code>)
              and the <strong>Cross Axis</strong> (controlled by <code>align-items</code>).
            </p>

            <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl">
              <CodeBlock
                code={`.container {
    display: flex;
    flex-direction: row;     /* Layout left-to-right (Main Axis) */
    justify-content: center; /* Horizontally centers children on Main Axis */
    align-items: center;     /* Vertically centers children on Cross Axis */
    gap: 20px;               /* Adds space between items */
}`}
                title="CSS"
              />
            </div>

            <h3 className="text-white mt-10">CSS Grid (Two-Dimensional)</h3>
            <p>
              While Flexbox handles lines of elements, CSS Grid can handle complex row and column
              grids simultaneously. Perfect for structural page layouts or image galleries.
            </p>
            <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl">
              <CodeBlock
                code={`.grid-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr; /* Creates 3 equal width columns */
    gap: 16px;
}`}
                title="CSS"
              />
            </div>

            <h3 className="text-white mt-10">Positioning & Float</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h4 className="text-fuchsia-400 mt-0">
                  The <code>position</code> Property
                </h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <strong>static:</strong> Default document flow.
                  </li>
                  <li>
                    <strong>relative:</strong> Positioned relative to its normal location (allows{" "}
                    <code>top</code>/<code>left</code> nudging).
                  </li>
                  <li>
                    <strong>absolute:</strong> Removed from flow, positioned relative to the nearest
                    positioned ancestor.
                  </li>
                  <li>
                    <strong>fixed:</strong> Locked to the viewport (e.g., sticky headers).
                  </li>
                  <li>
                    <strong>sticky:</strong> Toggles from relative to fixed depending on scroll
                    position.
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col">
                <h4 className="text-slate-200 mt-0">
                  Legacy <code>float</code> Layouts
                </h4>
                <p className="text-sm mt-4 text-slate-400">
                  Before Flexbox and Grid, developers used <code>float: left;</code> to build
                  layouts. It is an older technique now mostly used just to naturally wrap text
                  around an image. Modern interfaces should rely almost entirely on Flexbox and CSS
                  Grid.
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
            <Smartphone className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">6. Responsive Web Design</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>
              Responsive design ensures your website looks beautiful on a 4K desktop monitor, a
              tablet, and a mobile phone. We achieve this scaling using relative units (
              <code>%</code>, <code>vw</code>, <code>vh</code>, <code>rem</code>) instead of strict
              absolute units (<code>px</code>), and by utilizing <strong>Media Queries</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="space-y-4">
                <h4 className="text-white m-0">The Viewport Meta Tag</h4>
                <p className="text-sm text-slate-400">
                  Place this in your HTML <code>&lt;head&gt;</code> to prevent mobile browsers from
                  artificially "zooming out" your webpage.
                </p>
                <CodeBlock
                  code={`<meta name="viewport" 
  content="width=device-width, 
  initial-scale=1.0">`}
                  title="HTML"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-white m-0">Media Queries</h4>
                <p className="text-sm text-slate-400">
                  Media queries allow you to inject CSS rules ONLY when the screen size matches your
                  condition.
                </p>
                <CodeBlock
                  code={`@media (max-width: 768px) {
    /* Below 768px (Mobile) */
    .container {
        flex-direction: column;
    }
}`}
                  title="CSS"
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
            <Wand2 className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">7. Visuals & Interactions</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-white m-0">Pseudo-Classes & Elements</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <code>:hover</code> - Applies styles while the mouse enters the element box.
                  </li>
                  <li>
                    <code>:focus</code> - Applies styles when a form input is actively clicked into.
                  </li>
                  <li>
                    <code>::before / ::after</code> - Literally generates new content/shapes before
                    or after an element via the <code>content: ""</code> property.
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-white m-0">Z-Index</h4>
                <ul className="text-sm space-y-2 mt-4 text-slate-300">
                  <li>
                    <code>z-index: 50;</code> controls the 3D stacking depth over overlapping
                    elements.
                  </li>
                  <li>Higher values appear on top of lower values.</li>
                  <li>
                    <strong>Crucial:</strong> <code>z-index</code> only works on positioned elements
                    (relative, absolute, fixed, or sticky). It does not work on static elements.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl mt-8">
              <h4 className="text-fuchsia-400 mt-0">Transitions & Transforms</h4>
              <p className="text-sm mb-4">
                Rather than jumping abruptly between states (like a hover color change),{" "}
                <code>transition</code> interpolates the shift smoothly. <code>transform</code>{" "}
                applies physical geometry shifts (scale, rotate, translate) without disrupting the
                document flow layout.
              </p>
              <CodeBlock
                code={`.card {
    transition: transform 0.3s ease, background 0.3s;
}
.card:hover {
    transform: scale(1.05) translateY(-5px);
}`}
                title="CSS"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="border-white/5" />

      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-fuchsia-400" />
            <h2 className="text-2xl text-white font-medium">8. Best Practices & Anti-Patterns</h2>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <p>To write maintainable and scalable CSS, avoid these common beginner mistakes:</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="p-5 bg-red-500/5 rounded-xl border border-red-500/10">
                <strong className="text-red-400 block mb-1">Overusing Inline Styles</strong>
                <p className="text-sm text-slate-400 m-0">
                  Inline styles cannot be reused and are extremely difficult to track down and
                  maintain across a large project. Stick to external CSS files.
                </p>
              </div>
              <div className="p-5 bg-red-500/5 rounded-xl border border-red-500/10">
                <strong className="text-red-400 block mb-1">Using IDs Excessively</strong>
                <p className="text-sm text-slate-400 m-0">
                  IDs lock down specificity making it hard to override later. Use classes (
                  <code>.card</code>) for reusable styling instead of IDs (<code>#card</code>).
                </p>
              </div>
              <div className="p-5 bg-red-500/5 rounded-xl border border-red-500/10">
                <strong className="text-red-400 block mb-1">Fixed Width Layouts</strong>
                <p className="text-sm text-slate-400 m-0">
                  Locking containers to things like <code>width: 1000px;</code> guarantees ugly
                  horizontal scrolling on mobile. Rely on <code>max-width</code>, <code>%</code>, or
                  flexbox.
                </p>
              </div>
              <div className="p-5 bg-red-500/5 rounded-xl border border-red-500/10">
                <strong className="text-red-400 block mb-1">Ignoring Mobile Design</strong>
                <p className="text-sm text-slate-400 m-0">
                  Desktop-only sites are heavily penalized and hurt user experience. Build
                  "mobile-first" and ensure your media queries handle smaller devices gracefully.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </SectionLayout>
  );
}
