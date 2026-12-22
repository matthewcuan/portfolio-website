import { useEffect, useRef, useState } from "react";
import puzzles, { same } from "./puzzles";

const COLORS = ["empty", "blue", "red", "yellow"];

function Grid({ grid, label }) {
  return (
    <div className="grid" role="img" aria-label={label}>
      {grid.flat().map((v, i) => <i key={i} data-c={v} />)}
    </div>
  );
}

const describe = (grid) =>
  grid.map((row, r) => `row ${r + 1}: ${row.map((v) => COLORS[v]).join(", ")}`).join("; ");

export default function Board() {
  const [index, setIndex] = useState(0);
  const puzzle = puzzles[index];
  const [grid, setGrid] = useState(puzzle.test);
  const [color, setColor] = useState(1);
  const [shown, setShown] = useState(false);
  const [focus, setFocus] = useState([0, 0]);
  const painting = useRef(null);
  const pointer = useRef("mouse");
  const cells = useRef(null);
  const answer = puzzle.solve(puzzle.test);
  const solved = same(grid, answer);
  const n = grid.length;

  const load = (next) => {
    setIndex(next);
    setGrid(puzzles[next].test);
    setShown(false);
    setFocus([0, 0]);
  };

  useEffect(() => {
    const stop = () => { painting.current = null; };
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, []);

  const paint = (r, c, v) => {
    if (solved) return;
    setGrid((g) => g.map((row, y) => (y === r ? row.map((old, x) => (x === c ? v : old)) : row)));
  };
  // Painting a cell with the color it already has clears it.
  const toggled = (r, c) => (grid[r][c] === color ? 0 : color);

  const cellAt = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    return el?.dataset?.cell && cells.current.contains(el) ? el.dataset.cell.split(",").map(Number) : null;
  };

  const onKey = (e) => {
    const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = focus.map((v, i) => Math.min(n - 1, Math.max(0, v + move[i])));
    setFocus(next);
    cells.current.querySelector(`[data-cell="${next}"]`).focus();
  };

  let status = "Work out the rule from the two examples, then paint the answer.";
  if (solved) status = shown ? `The rule: ${puzzle.rule}` : `Solved. ${puzzle.rule}`;

  return (
    <div className="board" role="group" aria-label="Playable pattern puzzle">
      <div className="examples">
        {puzzle.examples.map((ex, i) => {
          const out = puzzle.solve(ex);
          return (
            <div className="pair" key={`${index}-${i}`}>
              <Grid grid={ex} label={`Example ${i + 1} before. ${describe(ex)}`} />
              <Arrow />
              <Grid grid={out} label={`Example ${i + 1} after. ${describe(out)}`} />
            </div>
          );
        })}
      </div>

      <div
        className="grid play" ref={cells} data-solved={solved || undefined}
        role="group" aria-label="Your answer. Use the arrow keys to move and Enter to paint."
        onKeyDown={onKey}
        onPointerMove={(e) => {
          if (painting.current === null) return;
          const cell = cellAt(e);
          if (cell && grid[cell[0]][cell[1]] !== painting.current) paint(cell[0], cell[1], painting.current);
        }}
      >
        {grid.map((row, r) => row.map((v, c) => (
          <button
            key={`${r},${c}`} type="button" data-cell={`${r},${c}`} data-c={v}
            style={{ "--d": r + c }}
            tabIndex={focus[0] === r && focus[1] === c ? 0 : -1}
            aria-label={`Row ${r + 1}, column ${c + 1}, ${COLORS[v]}`}
            onPointerDown={(e) => {
              pointer.current = e.pointerType;
              // Touch paints on tap instead, so the page still scrolls from here.
              if (e.button || e.pointerType !== "mouse") return;
              painting.current = toggled(r, c);
              setFocus([r, c]);
              paint(r, c, painting.current);
            }}
            onClick={(e) => {
              if (e.detail === 0 || pointer.current !== "mouse") paint(r, c, toggled(r, c));
            }}
          />
        )))}
      </div>

      <div className="tools">
        <div className="swatches" role="group" aria-label="Paint color">
          {COLORS.map((name, i) => (
            <button key={name} type="button" data-c={i} aria-pressed={i === color} onClick={() => setColor(i)}>
              <span className="sr">{i ? name : "eraser"}</span>
            </button>
          ))}
        </div>
        {!solved && (
          <button type="button" className="text" onClick={() => { setGrid(answer); setShown(true); }}>Show answer</button>
        )}
        {solved && (
          <button type="button" className="text" onClick={() => load((index + 1) % puzzles.length)}>Next puzzle</button>
        )}
      </div>
      <p className="status" aria-live="polite">{status}</p>
    </div>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
