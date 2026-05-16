import { motion } from "motion/react";
import { ReactNode } from "react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/5 my-4 bg-[#141418]">
      {title && (
        <div className="bg-[#1a1a20] px-4 py-2 border-b border-white/5 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
          </div>
          <span className="text-[10px] text-slate-500 font-mono tracking-wider ml-2">{title}</span>
        </div>
      )}
      <div className="p-4 overflow-x-auto text-sm">
        <pre>
          <code className="text-indigo-300 font-mono leading-relaxed">{code}</code>
        </pre>
      </div>
    </div>
  );
}
