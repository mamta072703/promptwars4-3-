// main.tsx: Entry point file for the React client-side application. Bootstraps the main React application tree within the root DOM node under StrictMode.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
