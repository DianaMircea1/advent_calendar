import { theme } from "../styles/theme";

export default function Header() {
  return (
    <header style={{ textAlign: "center", marginBottom: 24 }}>
      <h1 style={{ margin: 0, fontSize: 32 }}>🎄 Networking Advent 2026</h1>
      <p style={{ color: theme.muted, marginTop: 8 }}>
        Un proiect de networking pe zi, 1–24 decembrie
      </p>
    </header>
  );
}
