import { lazy, Suspense, useState } from "react";
import "./preview.css";

const versions = {
  puzzle: { label: "Puzzle", Site: lazy(() => import("../versions/puzzle/Puzzle.jsx")) },
  sentence: { label: "Sentence", Site: lazy(() => import("../versions/sentence/Sentence.jsx")) },
  card: { label: "Card", Site: lazy(() => import("../versions/card/Card.jsx")) },
};

const KEY = "portfolio-preview";
const initial = () => {
  const asked = new URLSearchParams(window.location.search).get("v");
  if (versions[asked]) return asked;
  try {
    const saved = localStorage.getItem(KEY);
    if (versions[saved]) return saved;
  } catch { /* storage can be blocked */ }
  return "puzzle";
};

export default function Preview() {
  const [current, setCurrent] = useState(initial);
  const { Site } = versions[current];
  const pick = (key) => {
    try { localStorage.setItem(KEY, key); } catch { /* storage can be blocked */ }
    window.scrollTo({ top: 0, behavior: "instant" });
    setCurrent(key);
  };
  return (
    <>
      <Suspense fallback={null}><Site /></Suspense>
      <aside className="preview-bar" aria-label="Preview a design">
        {Object.entries(versions).map(([key, { label }]) => (
          <button key={key} type="button" aria-pressed={key === current} onClick={() => pick(key)}>{label}</button>
        ))}
      </aside>
    </>
  );
}
