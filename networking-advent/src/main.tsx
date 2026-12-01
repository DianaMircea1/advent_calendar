import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { theme } from "./styles/theme";

Object.assign(document.documentElement.style, {
  background: theme.bg,
  colorScheme: "light",
});

Object.assign(document.body.style, {
  margin: "0",
  background: theme.bg,
  color: theme.text,
  fontFamily: theme.font,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
