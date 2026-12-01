import { useState } from "react";
import { theme } from "../styles/theme";
import { formatDate } from "../utils/dates";
import type { Status } from "../types";
import Gift from "./Gift";
import type { GiftState } from "./Gift";

const OPEN_MS = 650; // cât durează animația înainte să apară fereastra

interface Props {
  day: number;
  title: string;
  status: Status;
  doneAt?: string | null;
  onClick: () => void;
}

export default function DayCard({ day, title, status, doneAt, onClick }: Props) {
  const [hover, setHover] = useState(false);
  const [opening, setOpening] = useState(false);
  const locked = status === "locked";

  const state: GiftState = locked
    ? "locked"
    : opening
      ? "opening"
      : status === "done"
        ? "opened"
        : "closed";

  const handleClick = () => {
    if (locked || opening) return;
    if (status === "done") {
      onClick(); // cadoul e deja desfăcut, deschidem direct detaliile
      return;
    }
    setOpening(true);
    window.setTimeout(() => {
      setOpening(false);
      onClick();
    }, OPEN_MS);
  };

  return (
    <button
      onClick={handleClick}
      disabled={locked}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`Ziua ${day}${locked ? " (blocată)" : ""}`}
      title={locked ? "Încă nu e ziua asta" : title}
      style={{
        background: "none",
        border: "none",
        padding: 0,
        color: theme.text,
        fontFamily: theme.font,
        cursor: locked ? "not-allowed" : "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        transform: hover && !locked && !opening ? "translateY(-4px) scale(1.04)" : "none",
        transition: "transform .15s",
      }}
    >
      <Gift day={day} state={state} />
      <span style={{ fontSize: 11, color: theme.done, minHeight: 14 }}>
        {status === "done" ? `✓ ${formatDate(doneAt)}` : ""}
      </span>
    </button>
  );
}
