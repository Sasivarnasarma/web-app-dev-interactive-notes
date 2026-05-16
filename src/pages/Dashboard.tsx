import { motion } from "motion/react";
import { CheckCircle2, ChevronRight, Trophy, Target, LayoutDashboard, Award } from "lucide-react";
import { Reveal } from "../components/ui/LayoutElements";
import { COURSE_MODULES } from "../config/modules";
import { useProgress } from "../hooks/useProgress";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const { completedModules, moduleScores } = useProgress();

  const studyModules = COURSE_MODULES.filter((m) => m.id !== "home");
  const totalModules = studyModules.length;

  const completedCount = completedModules.filter((id) => id !== "home").length;
  const progressPercentage =
    totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

  const scores = Object.values(moduleScores) as number[];
  const averageScore =
    scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  const nextModule = studyModules.find((m) => !completedModules.includes(m.id));
  const nextTargetText = nextModule ? nextModule.title : "Course Completed!";

  return (
    <div className="max-w-6xl mx-auto w-full p-4 md:p-8 lg:p-12 flex flex-col gap-12 pb-32">
      {/* Hero Header */}
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <LayoutDashboard className="w-5 h-5" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Dashboard</span>
            </div>
            <h1
              className="text-4xl md:text-5xl font-light tracking-tight text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Welcome back
            </h1>
            <p className="text-slate-400 text-lg max-w-xl">
              Track your progress and continue mastering web application development.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-[#0e0e11] border border-white/5 rounded-2xl p-4 shrink-0">
            <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 flex items-center justify-center relative">
              <svg
                className="w-full h-full absolute top-0 left-0 -rotate-90 transform"
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-indigo-500/10"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-indigo-500 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                  strokeDasharray="289.026"
                  strokeDashoffset={289.026 - (289.026 * progressPercentage) / 100}
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 289.026 }}
                  animate={{ strokeDashoffset: 289.026 - (289.026 * progressPercentage) / 100 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <span className="text-sm font-mono font-bold text-white relative z-10">
                {progressPercentage}%
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
                Course Mastery
              </p>
              <p className="text-sm text-slate-300 mt-1">
                <strong className="text-white text-lg">{completedCount}</strong> / {totalModules}{" "}
                Modules
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Stats Overview */}
      <Reveal delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#141418] border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-indigo-500/30 transition-colors">
            <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
                Next Objective
              </p>
              <p className="text-white font-medium">{nextTargetText}</p>
            </div>
          </div>
          <div className="bg-[#141418] border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-emerald-500/30 transition-colors">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
                Total Average Score
              </p>
              <p className="text-white font-medium">
                {scores.length > 0 ? `${averageScore}%` : "No scores yet"}
              </p>
            </div>
          </div>
          <div className="bg-[#141418] border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-sky-500/30 transition-colors">
            <div className="p-3 bg-sky-500/10 rounded-xl text-sky-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
                Highest Score
              </p>
              <p className="text-white font-medium">
                {scores.length > 0 ? `${Math.max(...scores)}%` : "No scores yet"}
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Modules Grid */}
      <Reveal delay={0.2}>
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="text-xl text-white font-medium">Study Modules</h3>
            <span className="text-xs font-mono text-indigo-400">
              {studyModules.length} Modules Total
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {studyModules.map((mod, index) => {
              const isCompleted = completedModules.includes(mod.id);
              const isAvailable = !!mod.component;
              const score = moduleScores[mod.id];

              return (
                <div
                  key={mod.id}
                  onClick={() => {
                    if (isAvailable) {
                      const mod_ = COURSE_MODULES.find((m) => m.id === mod.id);
                      if (mod_) navigate(mod_.path);
                    }
                  }}
                  className={`group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 ${
                    isAvailable
                      ? "bg-[#0e0e11] border-white/5 hover:border-indigo-500/50 hover:bg-[#141418] cursor-pointer"
                      : "bg-[#0a0a0c] border-white/5 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
                      Sec {String(index + 1).padStart(2, "0")}
                    </span>
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-white/10" />
                    )}
                  </div>
                  <h4
                    className={`text-lg font-medium mb-2 ${isAvailable ? "text-white" : "text-slate-400"}`}
                  >
                    {mod.title}
                  </h4>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-600">
                        {isAvailable ? "Interactive Notes" : "Coming Soon"}
                      </span>
                      {score !== undefined && (
                        <span className="text-xs font-mono text-emerald-400 mt-1">
                          Score: {score}%
                        </span>
                      )}
                    </div>
                    {isAvailable && (
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400 -translate-x-2 group-hover:translate-x-0 transform duration-300">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  {/* Highlight on hover */}
                  {isAvailable && (
                    <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-hover:border-indigo-500/50 transition-colors pointer-events-none" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
