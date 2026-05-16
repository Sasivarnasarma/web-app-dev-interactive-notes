import { ReactNode } from "react";
import { Reveal } from "./LayoutElements";
import { Quiz } from "./Quiz";
import type { Question, AccentColor } from "../../types";

/**
 * Color class mappings — Tailwind needs full class strings at build time,
 * so we use a lookup object instead of template literals.
 */
const ACCENT_CLASSES: Record<
  AccentColor,
  {
    iconBg: string;
    iconBorder: string;
    iconText: string;
    labelText: string;
    completionBg: string;
    completionBorder: string;
    completionText: string;
  }
> = {
  indigo: {
    iconBg: "bg-indigo-500/10",
    iconBorder: "border-indigo-500/20",
    iconText: "text-indigo-400",
    labelText: "text-indigo-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  fuchsia: {
    iconBg: "bg-fuchsia-500/10",
    iconBorder: "border-fuchsia-500/20",
    iconText: "text-fuchsia-400",
    labelText: "text-fuchsia-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  amber: {
    iconBg: "bg-amber-500/10",
    iconBorder: "border-amber-500/20",
    iconText: "text-amber-400",
    labelText: "text-amber-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  blue: {
    iconBg: "bg-blue-500/10",
    iconBorder: "border-blue-500/20",
    iconText: "text-blue-400",
    labelText: "text-blue-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  green: {
    iconBg: "bg-green-500/10",
    iconBorder: "border-green-500/20",
    iconText: "text-green-400",
    labelText: "text-green-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  cyan: {
    iconBg: "bg-cyan-500/10",
    iconBorder: "border-cyan-500/20",
    iconText: "text-cyan-400",
    labelText: "text-cyan-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  red: {
    iconBg: "bg-red-500/10",
    iconBorder: "border-red-500/20",
    iconText: "text-red-400",
    labelText: "text-red-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  sky: {
    iconBg: "bg-sky-500/10",
    iconBorder: "border-sky-500/20",
    iconText: "text-sky-400",
    labelText: "text-sky-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
  orange: {
    iconBg: "bg-orange-500/10",
    iconBorder: "border-orange-500/20",
    iconText: "text-orange-400",
    labelText: "text-orange-400",
    completionBg: "bg-orange-500/5",
    completionBorder: "border-orange-500/20",
    completionText: "text-orange-400",
  },
  emerald: {
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/20",
    iconText: "text-emerald-400",
    labelText: "text-emerald-400",
    completionBg: "bg-emerald-500/5",
    completionBorder: "border-emerald-500/20",
    completionText: "text-emerald-400",
  },
};

type SectionLayoutProps = {
  sectionNumber: number;
  title: string;
  subtitle: string;
  icon: ReactNode;
  accentColor?: AccentColor;
  quizId: string;
  quizQuestions: Question[];
  onComplete: (score?: number) => void;
  isCompleted: boolean;
  completionMessage?: string;
  completionIcon?: ReactNode;
  children: ReactNode;
};

export function SectionLayout({
  sectionNumber,
  title,
  subtitle,
  icon,
  accentColor = "indigo",
  quizId,
  quizQuestions,
  onComplete,
  isCompleted,
  completionMessage,
  completionIcon,
  children,
}: SectionLayoutProps) {
  const c = ACCENT_CLASSES[accentColor];
  const paddedNum = String(sectionNumber).padStart(2, "0");

  return (
    <div className="max-w-4xl mx-auto w-full p-8 md:p-12 lg:p-16 flex flex-col gap-16 pb-32">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span
              className={`w-12 h-12 rounded-2xl ${c.iconBg} flex items-center justify-center border ${c.iconBorder} ${c.iconText}`}
            >
              {icon}
            </span>
            <span
              className={`${c.labelText} font-mono font-bold tracking-widest text-sm uppercase`}
            >
              Section {paddedNum}
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {title}
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">{subtitle}</p>
        </div>
      </Reveal>

      {/* Section-specific content */}
      {children}

      {/* Quiz + Completion */}
      <Reveal delay={0.2}>
        <div className="mt-12 mb-16">
          <Quiz quizId={quizId} questions={quizQuestions} onComplete={onComplete} />
        </div>

        {isCompleted && (
          <div
            className={`flex flex-col items-center justify-center p-10 ${c.completionBg} rounded-2xl border ${c.completionBorder} text-center gap-6`}
          >
            {completionIcon}
            <div>
              <h3
                className="text-2xl font-light text-white mb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Section Completed
              </h3>
              <p className={c.completionText}>
                {completionMessage || `You've successfully completed the quiz for ${title}!`}
              </p>
            </div>
          </div>
        )}
      </Reveal>
    </div>
  );
}
