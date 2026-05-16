import { useProgress } from "./hooks/useProgress";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Trash2,
  Menu,
  X,
  LayoutDashboard,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, Suspense, Fragment } from "react";
import { Routes, Route, useNavigate, useLocation, Link } from "react-router-dom";
import { COURSE_MODULES } from "./config/modules";
import { PwaInstallPrompt } from "./components/ui/PwaInstallPrompt";

export default function App() {
  const { completedModules, markCompleted, clearProgress } = useProgress();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const studyModules = COURSE_MODULES.filter((m) => m.id !== "home");
  const completedCount = completedModules.filter((id) => id !== "home").length;
  const progressPercentage =
    studyModules.length > 0 ? Math.round((completedCount / studyModules.length) * 100) : 0;

  // Derive active module from current route
  const activeModule =
    COURSE_MODULES.find((m) => m.path === location.pathname) || COURSE_MODULES[0];
  const activeModuleId = activeModule.id;

  const navigateTo = (id: string) => {
    const mod = COURSE_MODULES.find((m) => m.id === id);
    if (mod) {
      navigate(mod.path);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-dvh w-full bg-[#0a0a0c] overflow-hidden text-slate-300 font-sans">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between h-16 px-4 border-b border-white/5 bg-[#0e0e11] shrink-0 z-20 relative">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.3)]">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-sm font-medium tracking-tight text-white">Web App Dev</h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 -mr-2 text-slate-400 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside
        className={`absolute md:relative inset-y-0 left-0 z-30 w-80 bg-[#0c0c0f] border-r border-white/5 flex flex-col transform transition-transform duration-300 md:translate-x-0 shrink-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:flex`}
      >
        <div className="hidden md:block p-6 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.3)]">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-medium tracking-tight text-white">
              Web Application Development
            </h1>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
              <span>Course Progress</span>
              <span className="text-xs font-mono text-indigo-400 normal-case tracking-normal">
                {progressPercentage}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Head */}
        <div className="md:hidden p-6 border-b border-white/5 shrink-0 bg-[#0c0c0f] pt-20">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
              <span>Course Progress</span>
              <span className="text-xs font-mono text-indigo-400 normal-case tracking-normal">
                {progressPercentage}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1 bg-[#0c0c0f]">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-4 px-2 font-bold mt-2">
            Navigation
          </h3>
          {COURSE_MODULES.map((mod) => {
            const isActive = activeModuleId === mod.id;
            const isCompleted = completedModules.includes(mod.id) && mod.id !== "home";
            const isHome = mod.id === "home";

            return (
              <Link
                key={mod.id}
                to={mod.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all no-underline ${
                  isActive
                    ? "bg-white/5 text-white"
                    : "text-slate-500 opacity-80 hover:bg-white/5 hover:opacity-100"
                }`}
              >
                {isHome ? (
                  <LayoutDashboard
                    className={`w-4 h-4 shrink-0 ${isActive ? "text-indigo-400" : "text-slate-600"}`}
                  />
                ) : isCompleted ? (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${isActive ? "text-indigo-400" : "text-emerald-500"}`}
                  />
                ) : (
                  <Circle
                    className={`w-4 h-4 shrink-0 ${isActive ? "text-indigo-400" : "text-slate-600"}`}
                  />
                )}
                <span className="text-left select-none text-sm font-medium leading-snug">
                  {mod.title}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="p-6 border-t border-white/5 shrink-0 bg-[#0c0c0f]">
          <button
            onClick={() => setShowClearConfirm(true)}
            className="flex items-center justify-center gap-2 w-full py-2 px-4 border border-white/10 hover:bg-white/5 hover:border-white/20 rounded-md text-xs font-medium text-slate-400 transition-colors mb-4"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Progress
          </button>
          <div className="text-center text-[10px] text-slate-500 uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5 opacity-70">
            <span>Developed by</span>
            <a
              href="https://github.com/Sasivarnasarma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Sasivarnasarma
            </a>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 bg-[#0a0a0c] flex flex-col overflow-y-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 w-full"
          >
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center min-h-[50vh]">
                  <div className="flex flex-col items-center gap-4 text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
                    <p className="text-sm font-medium animate-pulse">Loading Module...</p>
                  </div>
                </div>
              }
            >
              <Routes>
                {COURSE_MODULES.map((mod) => {
                  const Component = mod.component;
                  if (!Component) return null;
                  return (
                    <Fragment key={mod.id}>
                      <Route
                        path={mod.path}
                        element={
                          <Component
                            onComplete={(score?: number) => markCompleted(mod.id, score)}
                            isCompleted={completedModules.includes(mod.id)}
                            onNavigate={navigateTo}
                          />
                        }
                      />
                    </Fragment>
                  );
                })}
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>

        <div className="md:hidden mt-auto p-4 flex justify-center items-center border-t border-white/5 opacity-50 shrink-0">
          <div className="text-center text-[10px] text-slate-500 uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
            <span>Developed by</span>
            <a
              href="https://github.com/Sasivarnasarma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Sasivarnasarma
            </a>
          </div>
        </div>
      </main>

      {/* Clear Progress Confirm Modal */}
      <AnimatePresence>
        {showClearConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowClearConfirm(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#141418] border border-white/10 p-8 rounded-2xl shadow-xl w-full max-w-md relative z-10"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                <Trash2 className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-medium text-white mb-2">Clear all progress?</h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                This will delete all your generated scores, finished modules, and local quiz data.
                This action cannot be undone. Are you sure you want to proceed?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 py-3 px-4 uppercase tracking-widest text-xs font-bold border border-white/10 text-slate-300 rounded-lg hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    clearProgress();
                    setShowClearConfirm(false);
                  }}
                  className="flex-1 py-3 px-4 uppercase tracking-widest text-xs font-bold bg-red-500 hover:bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] rounded-lg transition-colors"
                >
                  Clear Data
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <PwaInstallPrompt />
    </div>
  );
}
