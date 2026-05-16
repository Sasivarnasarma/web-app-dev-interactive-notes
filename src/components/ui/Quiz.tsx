import {
  ShieldCheck,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal } from "./LayoutElements";
import type { Question } from "../../types";

export type { Question };

export function Quiz({
  quizId,
  questions,
  onComplete,
}: {
  quizId: string;
  questions: Question[];
  onComplete?: (score: number) => void;
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [draftAnswer, setDraftAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null),
  );
  const [showHints, setShowHints] = useState<boolean[]>(new Array(questions.length).fill(false));
  const [quizFinished, setQuizFinished] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (!quizId) return;
    const stored = localStorage.getItem(`quiz_${quizId}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.userAnswers && parsed.userAnswers.length === questions.length) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUserAnswers(parsed.userAnswers);
          if (parsed.quizFinished) {
            setQuizFinished(true);
          } else {
            const firstUnanswered = parsed.userAnswers.findIndex((a: number | null) => a === null);
            if (firstUnanswered !== -1) {
              setCurrentIdx(firstUnanswered);
            }
          }
        }
      } catch (e) {
        console.error("Failed to parse quiz progress", e);
      }
    }

    setHasLoaded(true);
  }, [quizId, questions.length]);

  useEffect(() => {
    if (!hasLoaded || !quizId) return;
    localStorage.setItem(`quiz_${quizId}`, JSON.stringify({ userAnswers, quizFinished }));
  }, [userAnswers, quizFinished, hasLoaded, quizId]);

  const question = questions[currentIdx];
  const isAnswered = userAnswers[currentIdx] !== null;
  const selectedIdx = isAnswered ? userAnswers[currentIdx] : draftAnswer;
  const showHint = showHints[currentIdx];

  const handleAnswerSubmit = () => {
    if (draftAnswer === null) return;

    const newAnswers = [...userAnswers];
    newAnswers[currentIdx] = draftAnswer;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setDraftAnswer(null);
    } else {
      const firstUnanswered = userAnswers.findIndex((a) => a === null);
      if (firstUnanswered !== -1) {
        setCurrentIdx(firstUnanswered);
        setDraftAnswer(null);
      } else {
        setQuizFinished(true);
        const finalScore = userAnswers.reduce(
          (acc: number, ans, idx) => acc + (ans === questions[idx].correctAnswer ? 1 : 0),
          0,
        );
        const percentage = Math.round((finalScore / questions.length) * 100);
        if (onComplete) onComplete(percentage);
      }
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
      setDraftAnswer(null);
    }
  };

  const restartQuiz = () => {
    if (quizId) {
      localStorage.removeItem(`quiz_${quizId}`);
    }
    setCurrentIdx(0);
    setDraftAnswer(null);
    setUserAnswers(new Array(questions.length).fill(null));
    setShowHints(new Array(questions.length).fill(false));
    setQuizFinished(false);
  };

  const toggleHint = () => {
    const newHints = [...showHints];
    newHints[currentIdx] = true;
    setShowHints(newHints);
  };

  if (!hasLoaded) return null;

  if (quizFinished) {
    const finalScore = userAnswers.reduce(
      (acc: number, ans, idx) => acc + (ans === questions[idx].correctAnswer ? 1 : 0),
      0,
    );
    const percentage = Math.round((finalScore / questions.length) * 100);
    return (
      <Reveal>
        <div className="bg-[#0e0e11] border border-white/5 rounded-2xl p-8 max-w-2xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 rounded-full border-4 border-indigo-500/20 flex flex-col items-center justify-center relative bg-indigo-500/10">
            <span className="text-2xl font-bold text-white">{percentage}%</span>
          </div>
          <div>
            <h3
              className="text-2xl font-light text-white mb-2"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Quiz Completed
            </h3>
            <p className="text-slate-400">
              You scored {finalScore} out of {questions.length}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3 sm:gap-4 mt-6">
            <button
              onClick={() => {
                setQuizFinished(false);
                setCurrentIdx(0);
                setDraftAnswer(null);
              }}
              className="w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-full font-bold uppercase tracking-widest text-xs border border-indigo-500/30 hover:bg-indigo-500/10 text-indigo-300 transition-colors whitespace-nowrap"
            >
              Review Answers
            </button>
            <button
              onClick={restartQuiz}
              className="w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-full font-bold uppercase tracking-widest text-xs border border-white/10 hover:bg-white/5 text-slate-300 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 inline mr-2 -mt-0.5" />
              Retake Quiz
            </button>
          </div>
        </div>
      </Reveal>
    );
  }

  return (
    <div className="bg-[#0e0e11] rounded-2xl border border-white/5 p-6 md:p-10 flex flex-col gap-8 max-w-3xl mx-auto">
      <div className="flex justify-between items-start">
        <span className="bg-indigo-500/10 text-indigo-400 text-[10px] px-3 py-1.5 rounded font-bold uppercase tracking-wider border border-indigo-500/20">
          Knowledge Check
        </span>
        <span className="text-slate-500 text-[10px] font-mono font-bold tracking-widest uppercase">
          {currentIdx + 1} / {questions.length}
        </span>
      </div>

      <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-3 rounded-xl flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-amber-200/80 text-sm">
          <strong>Note:</strong> To mark this module as finished, you need to complete this quiz.
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-white text-xl md:text-2xl leading-snug">{question.question}</h4>

        {!showHint && !isAnswered && (
          <button
            onClick={toggleHint}
            className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
          >
            <HelpCircle className="w-3 h-3" /> Show Hint
          </button>
        )}

        <AnimatePresence>
          {showHint && !isAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm p-4 rounded-xl"
            >
              <strong className="text-emerald-400 mr-2">Hint:</strong> {question.hint}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-3">
        {question.answers.map((ans, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrect = isAnswered && idx === question.correctAnswer;
          const isWrongSelected = isAnswered && isSelected && idx !== question.correctAnswer;

          let btnClass =
            "w-full text-left p-4 rounded-xl border transition-all text-sm group flex flex-col relative overflow-hidden ";

          if (!isAnswered) {
            btnClass += isSelected
              ? "border-indigo-500/50 bg-indigo-500/10 text-white shadow-[0_0_15px_rgba(99,102,241,0.1)]"
              : "border-white/5 bg-[#141418] hover:border-indigo-500/30 hover:bg-white/5 text-slate-300 cursor-pointer";
          } else {
            if (isCorrect) {
              btnClass += "border-emerald-500/50 bg-emerald-500/10 text-white";
            } else if (isWrongSelected) {
              btnClass += "border-red-500/50 bg-red-500/10 text-white";
            } else {
              btnClass += "border-white/5 bg-[#141418] opacity-70 text-slate-400";
            }
          }

          return (
            <div
              key={idx}
              onClick={() => {
                if (!isAnswered) setDraftAnswer(idx);
              }}
              className={btnClass}
            >
              <div className="flex justify-between items-start z-10 w-full relative">
                <div className="flex">
                  <span
                    className={`mr-4 font-mono font-bold ${
                      !isAnswered
                        ? isSelected
                          ? "text-indigo-400"
                          : "text-slate-500 group-hover:text-indigo-400"
                        : isCorrect
                          ? "text-emerald-400"
                          : isWrongSelected
                            ? "text-red-400"
                            : "text-slate-600"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="leading-snug">{ans.answer}</span>
                </div>

                {isAnswered && isCorrect && (
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 z-10 ml-4 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                )}
                {isAnswered && isWrongSelected && (
                  <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center shrink-0 z-10 ml-4 mt-0.5">
                    <XCircle className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3 pl-8 text-xs ${isCorrect ? "text-emerald-200/80" : isWrongSelected ? "text-red-200/80" : "text-slate-500"} border-t border-white/5 pt-3`}
                >
                  {ans.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isAnswered ? (
        <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className={`flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-full font-bold uppercase tracking-widest text-xs transition-colors ${
              currentIdx === 0
                ? "opacity-30 cursor-not-allowed text-slate-500"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">Prev</span>
          </button>

          <button
            disabled={draftAnswer === null}
            onClick={handleAnswerSubmit}
            className={`flex items-center justify-center w-full sm:w-auto px-8 py-3 sm:py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              draftAnswer === null
                ? "bg-white/5 text-slate-500 cursor-not-allowed text-center"
                : "bg-white text-black hover:bg-indigo-400 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(129,140,248,0.5)] cursor-pointer text-center"
            }`}
          >
            <span className="whitespace-nowrap">Submit Answer</span>
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 bg-[#141418] border border-white/5 rounded-2xl p-4 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center sm:items-center text-center sm:text-left">
            <div className="shrink-0 p-3 sm:p-2 rounded-xl sm:rounded-lg bg-white/5 flex items-center justify-center mb-1 sm:mb-0">
              <ShieldCheck className="w-6 h-6 sm:w-6 sm:h-6 text-indigo-400" />
            </div>
            <div className="flex-1 w-full">
              <p className="text-sm font-medium text-white leading-relaxed">
                {question.overallExplanation}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/5 pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-4 sm:px-6 py-3 sm:py-2.5 rounded-full font-bold uppercase tracking-widest text-xs transition-colors ${
                currentIdx === 0
                  ? "opacity-30 cursor-not-allowed text-slate-500"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Prev</span>
            </button>
            <button
              onClick={handleNext}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 sm:px-6 py-3 sm:py-2.5 rounded-full bg-indigo-500 text-white text-xs font-bold uppercase tracking-widest hover:bg-indigo-400 transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)]"
            >
              <span className="whitespace-nowrap">
                {currentIdx < questions.length - 1
                  ? "Next Question"
                  : userAnswers.every((a) => a !== null)
                    ? "Finish Quiz"
                    : "Skip Unanswered"}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
