import React from "react";
import { createRoot } from "react-dom/client";
import "./shared/base.css";

// Production ships one design. Preview builds (VITE_PREVIEW=1) add a switcher
// so the alternatives can be compared.
const load = import.meta.env.VITE_PREVIEW
  ? () => import("./preview/Preview.jsx")
  : () => import("./versions/puzzle/Puzzle.jsx");

load().then(({ default: Site }) => {
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <Site />
    </React.StrictMode>
  );
});
