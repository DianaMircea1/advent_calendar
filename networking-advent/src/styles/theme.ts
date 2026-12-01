export const theme = {
  bg: "#ffffff",
  panel: "#f1f5f9",
  border: "#e2e8f0",
  text: "#0f172a",
  muted: "#64748b",
  accent: "#dc2626",
  done: "#16a34a",
  locked: "#94a3b8",
  danger: "#dc2626",
  wire: "#166534",
  radius: 12,
  font: "system-ui, -apple-system, Segoe UI, sans-serif",
} as const;

// culori pentru cadouri: cutie, capac, panglică (se alternează în funcție de zi)
export const giftPalettes = [
  { box: "#dc2626", lid: "#b91c1c", ribbon: "#fde047" },
  { box: "#16a34a", lid: "#15803d", ribbon: "#fecaca" },
  { box: "#2563eb", lid: "#1d4ed8", ribbon: "#fde047" },
  { box: "#9333ea", lid: "#7e22ce", ribbon: "#fbcfe8" },
  { box: "#f59e0b", lid: "#d97706", ribbon: "#dc2626" },
  { box: "#0d9488", lid: "#0f766e", ribbon: "#fef08a" },
] as const;

// culorile becurilor de brad
export const lightColors = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#f97316"] as const;
