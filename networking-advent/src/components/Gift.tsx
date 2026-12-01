import type { CSSProperties } from "react";
import { giftPalettes, theme } from "../styles/theme";

export type GiftState = "locked" | "closed" | "opening" | "opened";

interface Props {
  day: number;
  state: GiftState;
}

export default function Gift({ day, state }: Props) {
  const p = giftPalettes[(day - 1) % giftPalettes.length];
  const locked = state === "locked";
  const opening = state === "opening";
  const opened = state === "opened";

  const ribbonV: CSSProperties = {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: "18%",
    transform: "translateX(-50%)",
    background: p.ribbon,
  };

  const loop: CSSProperties = {
    position: "absolute",
    bottom: 0,
    width: "55%",
    height: "75%",
    border: `4px solid ${p.ribbon}`,
    borderRadius: "50%",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "1",
        filter: locked ? "grayscale(0.9)" : "none",
        opacity: locked ? 0.55 : 1,
      }}
    >
      {/* corpul cutiei */}
      <div
        style={{
          position: "absolute",
          left: "4%",
          right: "4%",
          bottom: 0,
          height: "60%",
          background: p.box,
          borderRadius: "0 0 8px 8px",
          boxShadow: "0 3px 6px rgba(0,0,0,.18)",
          overflow: "hidden",
          animation: opening ? "advent-shake .4s ease-in-out" : undefined,
        }}
      >
        <div style={ribbonV} />
        {opened && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "16%",
              background: "rgba(0,0,0,.3)",
            }}
          />
        )}
      </div>

      {/* capacul + fundița (zboară când deschizi) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "58%",
          height: "24%",
          background: p.lid,
          borderRadius: 6,
          boxShadow: "0 2px 4px rgba(0,0,0,.2)",
          transformOrigin: "0% 100%",
          transform: opened ? "rotate(-32deg)" : "none",
          transition: "transform .4s",
          animation: opening ? "advent-lid .65s ease-in forwards" : undefined,
        }}
      >
        <div style={ribbonV} />
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "90%",
            width: "36%",
            aspectRatio: "1.7",
            transform: "translateX(-50%)",
          }}
        >
          <div style={{ ...loop, left: 0, transform: "rotate(-25deg)" }} />
          <div style={{ ...loop, right: 0, transform: "rotate(25deg)" }} />
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: "8%",
              width: "26%",
              aspectRatio: "1",
              transform: "translateX(-50%)",
              background: p.ribbon,
              borderRadius: "50%",
            }}
          />
        </div>
      </div>

      {/* scântei la deschidere */}
      {opening && (
        <>
          <span
            style={{
              position: "absolute",
              left: "32%",
              bottom: "50%",
              fontSize: 18,
              animation: "advent-sparkle .9s ease-out forwards",
            }}
          >
            ✨
          </span>
          <span
            style={{
              position: "absolute",
              left: "68%",
              bottom: "50%",
              fontSize: 18,
              animation: "advent-sparkle .9s .1s ease-out forwards",
            }}
          >
            ✨
          </span>
        </>
      )}

      {/* numărul zilei */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "68%",
          transform: "translate(-50%, -50%)",
          width: "38%",
          aspectRatio: "1",
          borderRadius: "50%",
          background: "#fff",
          color: theme.text,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: "clamp(13px, 2.4vw, 22px)",
          boxShadow: "0 1px 4px rgba(0,0,0,.25)",
        }}
      >
        {day}
      </div>

      {locked && (
        <span style={{ position: "absolute", right: "2%", bottom: "2%", fontSize: 14 }}>🔒</span>
      )}

      {opened && (
        <span
          style={{
            position: "absolute",
            right: 0,
            top: "22%",
            width: "26%",
            aspectRatio: "1",
            borderRadius: "50%",
            background: theme.done,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            fontWeight: 700,
            boxShadow: "0 1px 3px rgba(0,0,0,.3)",
          }}
        >
          ✓
        </span>
      )}
    </div>
  );
}
