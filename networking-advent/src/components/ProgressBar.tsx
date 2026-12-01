import { theme } from "../styles/theme";

interface Props {
  done: number;
  total: number;
}

export default function ProgressBar({ done, total }: Props) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 14,
          color: theme.muted,
        }}
      >
        <span>
          {done} / {total} zile completate
        </span>
        <span>{pct}%</span>
      </div>
      <div
        style={{
          height: 10,
          background: theme.panel,
          borderRadius: 99,
          marginTop: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: theme.done,
            transition: "width .4s",
          }}
        />
      </div>
    </div>
  );
}
