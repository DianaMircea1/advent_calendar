import type { CSSProperties, ReactNode } from "react";
import { lightColors, theme } from "../styles/theme";

const INSET = 14; // distanța firului față de marginea containerului
const HORIZONTAL = 15; // becuri sus/jos
const VERTICAL = 11; // becuri stânga/dreapta

function Bulb({ index }: { index: number }) {
  const color = lightColors[index % lightColors.length];
  return (
    <span
      style={{
        flex: "none",
        width: 12,
        height: 16,
        borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
        background: color,
        boxShadow: `0 0 10px 3px ${color}`,
        animation: `advent-twinkle ${1.4 + (index % 3) * 0.3}s ease-in-out ${(index * 0.23) % 2}s infinite`,
      }}
    />
  );
}

interface StrandProps {
  count: number;
  offset: number;
  style: CSSProperties;
}

function Strand({ count, offset, style }: StrandProps) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        pointerEvents: "none",
        ...style,
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <Bulb key={i} index={i + offset} />
      ))}
    </div>
  );
}

export default function Lights({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", padding: 40 }}>
      {/* firul */}
      <div
        style={{
          position: "absolute",
          inset: INSET,
          border: `2px solid ${theme.wire}`,
          borderRadius: 8,
          pointerEvents: "none",
        }}
      />

      {/* becurile */}
      <Strand
        count={HORIZONTAL}
        offset={0}
        style={{ top: INSET, left: INSET, right: INSET, transform: "translateY(-50%)" }}
      />
      <Strand
        count={HORIZONTAL}
        offset={3}
        style={{ bottom: INSET, left: INSET, right: INSET, transform: "translateY(50%)" }}
      />
      <Strand
        count={VERTICAL}
        offset={1}
        style={{
          left: INSET,
          top: INSET + 28,
          bottom: INSET + 28,
          flexDirection: "column",
          transform: "translateX(-50%)",
        }}
      />
      <Strand
        count={VERTICAL}
        offset={2}
        style={{
          right: INSET,
          top: INSET + 28,
          bottom: INSET + 28,
          flexDirection: "column",
          transform: "translateX(50%)",
        }}
      />

      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}
