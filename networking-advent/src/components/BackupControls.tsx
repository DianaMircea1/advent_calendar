import { useRef } from "react";
import type { ChangeEvent, CSSProperties } from "react";
import { theme } from "../styles/theme";
import type { Progress } from "../types";

const btn: CSSProperties = {
  background: theme.panel,
  color: theme.text,
  border: `1px solid ${theme.border}`,
  borderRadius: 8,
  padding: "8px 14px",
  cursor: "pointer",
};

interface Props {
  progress: Progress;
  onImport: (data: Progress) => void;
  onReset: () => void;
}

export default function BackupControls({ progress, onImport, onReset }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "advent-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data: unknown = JSON.parse(String(reader.result));
        if (typeof data === "object" && data !== null && !Array.isArray(data)) {
          onImport(data as Progress);
        } else {
          alert("Fișier invalid");
        }
      } catch {
        alert("Fișier invalid");
      }
    };
    reader.readAsText(file);
    input.value = ""; // permite reimportarea aceluiași fișier
  };

  const confirmReset = () => {
    if (window.confirm("Sigur ștergi tot progresul?")) onReset();
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        justifyContent: "center",
        marginTop: 32,
        flexWrap: "wrap",
      }}
    >
      <button style={btn} onClick={exportJson}>
        Export progres
      </button>
      <button style={btn} onClick={() => fileRef.current?.click()}>
        Import progres
      </button>
      <button style={{ ...btn, color: theme.danger }} onClick={confirmReset}>
        Resetează
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        onChange={importJson}
        style={{ display: "none" }}
      />
    </div>
  );
}
