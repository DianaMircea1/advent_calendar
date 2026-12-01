export const YEAR = 2026;

export function isUnlocked(day: number, now: Date = new Date()): boolean {
  return now >= new Date(YEAR, 11, day); // luna 11 = decembrie
}

export function formatDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "short",
  });
}
