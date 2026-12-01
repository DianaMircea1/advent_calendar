import { useEffect } from "react";
import type { CSSProperties } from "react";
import { theme } from "../styles/theme";
import { formatDate } from "../utils/dates";
import type { Day, DayEntry } from "../types";

const s = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15,23,42,.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  box: {
    background: theme.bg,
    animation: "advent-pop-in .3s ease-out",
    boxShadow: "0 20px 50px rgba(0,0,0,.25)",
    border: `1px solid ${theme.border}`,
    borderRadius: theme.radius,
    maxWidth: 600,
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: 24,
  },
  tag: {
    display: "inline-block",
    fontSize: 12,
    padding: "2px 8px",
    marginRight: 6,
    borderRadius: 99,
    background: theme.panel,
    color: theme.accent,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    background: theme.panel,
    color: theme.text,
    border: `1px solid ${theme.border}`,
    borderRadius: 8,
    padding: 10,
    fontFamily: theme.font,
    marginTop: 6,
  },
} satisfies Record<string, CSSProperties>;

const doneButton = (done: boolean): CSSProperties => ({
  background: done ? theme.locked : theme.done,
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "10px 16px",
  cursor: "pointer",
  fontWeight: 600,
});

interface Props {
  day: Day;
  entry: DayEntry;
  onClose: () => void;
  onToggle: () => void;
  onChange: (field: "note" | "repo", value: string) => void;
}

export default function DayModal({ day, entry, onClose, onToggle, onChange }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const done = Boolean(entry.doneAt);

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.box} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginTop: 0 }}>
          Ziua {day.day}: {day.title}
        </h2>
        <div>
          <span style={s.tag}>{day.level}</span>
          {day.tools.map((t) => (
            <span key={t} style={s.tag}>
              {t}
            </span>
          ))}
        </div>

        <p>{day.description}</p>
        <p style={{ color: theme.muted }}>
          <strong>Scop:</strong> {day.goal}
        </p>

        <h3>Pași</h3>
        <ol>
          {day.steps.map((st) => (
            <li key={st}>{st}</li>
          ))}
        </ol>

        {day.links.length > 0 && (
          <>
            <h3>Resurse</h3>
            <ul>
              {day.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noreferrer" style={{ color: theme.accent }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}

        <label style={{ display: "block", marginTop: 16 }}>
          Link repo
          <input
            style={s.input}
            value={entry.repo ?? ""}
            onChange={(e) => onChange("repo", e.target.value)}
            placeholder="https://github.com/..."
          />
        </label>

        <label style={{ display: "block", marginTop: 16 }}>
          Notițe (ce ai învățat)
          <textarea
            style={{ ...s.input, minHeight: 90 }}
            value={entry.note ?? ""}
            onChange={(e) => onChange("note", e.target.value)}
          />
        </label>

        <div style={{ display: "flex", gap: 10, marginTop: 20, alignItems: "center" }}>
          <button style={doneButton(done)} onClick={onToggle}>
            {done ? "Anulează completarea" : "Marchează ca terminat"}
          </button>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: theme.muted, cursor: "pointer" }}
          >
            Închide
          </button>
          {done && (
            <span style={{ color: theme.done }}>Terminat pe {formatDate(entry.doneAt)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
