import { useEffect, useState } from "react";
import type { Progress } from "../types";

const KEY = "networking-advent-2026";

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Progress) : {};
  } catch {
    return {};
  }
}

// React Compiler memoizează automat, deci nu mai e nevoie de useCallback/useMemo.
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Nu am putut salva:", e);
    }
  }, [progress]);

  const toggleDone = (day: number) => {
    setProgress((p) => {
      const current = p[day] ?? {};
      return {
        ...p,
        [day]: { ...current, doneAt: current.doneAt ? null : new Date().toISOString() },
      };
    });
  };

  const updateField = (day: number, field: "note" | "repo", value: string) => {
    setProgress((p) => ({ ...p, [day]: { ...(p[day] ?? {}), [field]: value } }));
  };

  const importData = (data: Progress) => setProgress(data);
  const reset = () => setProgress({});

  const isDone = (day: number) => Boolean(progress[day]?.doneAt);
  const doneCount = Object.values(progress).filter((v) => v?.doneAt).length;

  return { progress, isDone, doneCount, toggleDone, updateField, importData, reset };
}
