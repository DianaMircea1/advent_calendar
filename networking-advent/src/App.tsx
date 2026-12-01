import { useState } from "react";
import { days } from "./data/days";
import { useProgress } from "./hooks/useProgress";
import { isUnlocked } from "./utils/dates";
import { theme } from "./styles/theme";
import type { Day, Status } from "./types";
import Header from "./components/Header";
import ProgressBar from "./components/ProgressBar";
import DayGrid from "./components/DayGrid";
import DayModal from "./components/DayModal";
import BackupControls from "./components/BackupControls";
import Keyframes from "./components/Keyframes";
import Lights from "./components/Lights";

const TOTAL_DAYS = 24;

// pentru zilele care nu au încă proiect în days.ts
const placeholder = (n: number): Day => ({
  day: n,
  title: "Proiect de completat",
  level: "Ușor",
  tools: [],
  description: "Adaugă acest proiect în src/data/days.ts.",
  goal: "-",
  steps: [],
  links: [],
});

export default function App() {
  const [selected, setSelected] = useState<number | null>(null);
  const { progress, isDone, doneCount, toggleDone, updateField, importData, reset } =
    useProgress();

  const getStatus = (d: number): Status =>
    isDone(d) ? "done" : isUnlocked(d) ? "open" : "locked";
  const selectedDay =
    selected === null ? undefined : (days.find((d) => d.day === selected) ?? placeholder(selected));

  return (
    <div style={{ minHeight: "100vh", background: theme.bg }}>
      <Keyframes />
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "24px 16px 48px" }}>
        <Header />
        <ProgressBar done={doneCount} total={TOTAL_DAYS} />
        <Lights>
          <DayGrid
            days={days}
            total={TOTAL_DAYS}
            getStatus={getStatus}
            progress={progress}
            onSelect={setSelected}
          />
        </Lights>
        <BackupControls progress={progress} onImport={importData} onReset={reset} />
      </div>
      {selectedDay && (
        <DayModal
          day={selectedDay}
          entry={progress[selectedDay.day] ?? {}}
          onClose={() => setSelected(null)}
          onToggle={() => toggleDone(selectedDay.day)}
          onChange={(field, value) => updateField(selectedDay.day, field, value)}
        />
      )}
    </div>
  );
}
