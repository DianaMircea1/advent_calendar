export type Level = "Ușor" | "Mediu" | "Greu";

export interface DayLink {
  label: string;
  url: string;
}

export interface Day {
  day: number;
  title: string;
  level: Level;
  tools: string[];
  description: string;
  goal: string;
  steps: string[];
  links: DayLink[];
}

export interface DayEntry {
  doneAt?: string | null;
  note?: string;
  repo?: string;
}

export type Progress = Record<number, DayEntry>;

export type Status = "done" | "open" | "locked";
