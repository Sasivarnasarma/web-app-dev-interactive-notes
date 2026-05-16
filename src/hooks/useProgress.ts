import { useState, useEffect } from "react";

export function useProgress() {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [moduleScores, setModuleScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const stored = localStorage.getItem("study_progress");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCompletedModules(parsed);

          setModuleScores({});
        } else {
          setCompletedModules(parsed.completed || []);

          setModuleScores(parsed.scores || {});
        }
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  const markCompleted = (moduleId: string, score?: number) => {
    const raw = localStorage.getItem("study_progress");
    let completed: string[] = [];
    let scores: Record<string, number> = {};
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          completed = parsed;
        } else {
          completed = parsed.completed || [];
          scores = parsed.scores || {};
        }
      } catch {
        // ignore parse error
      }
    }

    // fallback state sync just in case
    completed = completed.length > 0 ? completed : [...completedModules];
    scores = Object.keys(scores).length > 0 ? scores : { ...moduleScores };

    if (!completed.includes(moduleId)) {
      completed.push(moduleId);
    }
    if (score !== undefined) {
      scores[moduleId] = Math.max(scores[moduleId] || 0, score);
    }

    localStorage.setItem("study_progress", JSON.stringify({ completed, scores }));
    setCompletedModules(completed);
    setModuleScores(scores);
  };

  const clearProgress = () => {
    setCompletedModules([]);
    setModuleScores({});
    localStorage.removeItem("study_progress");

    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("quiz_")) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  };

  return { completedModules, moduleScores, markCompleted, clearProgress };
}
