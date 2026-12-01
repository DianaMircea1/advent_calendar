import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

// 6 coloane pe ecran mare (matrice 6x4), 4 coloane pe telefon (matrice 4x6)
export function useColumns(): number {
  return useSyncExternalStore(
    subscribe,
    () => (window.innerWidth < 560 ? 4 : 6),
    () => 6
  );
}
