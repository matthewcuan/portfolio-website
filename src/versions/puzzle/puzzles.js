// Small original puzzles in the style of ARC. 0 is an empty cell.
// `solve` is the hidden rule: every output on the page is derived from it.

const map = (g, fn) => g.map((row, r) => row.map((v, c) => fn(v, r, c)));

function fall(grid) {
  const n = grid.length;
  const out = map(grid, () => 0);
  for (let c = 0; c < n; c++) {
    const col = grid.map((row) => row[c]).filter(Boolean);
    col.forEach((v, i) => { out[n - col.length + i][c] = v; });
  }
  return out;
}

const mirror = (grid) => map(grid, (v, r, c) => v || grid[r][grid.length - 1 - c]);

// Any empty cell that can't reach the edge gets filled.
function fill(grid) {
  const n = grid.length;
  const open = new Set();
  const visit = (r, c) => {
    const key = r * n + c;
    if (r < 0 || c < 0 || r >= n || c >= n || grid[r][c] || open.has(key)) return;
    open.add(key);
    visit(r + 1, c); visit(r - 1, c); visit(r, c + 1); visit(r, c - 1);
  };
  for (let i = 0; i < n; i++) { visit(0, i); visit(n - 1, i); visit(i, 0); visit(i, n - 1); }
  return map(grid, (v, r, c) => v || (open.has(r * n + c) ? 0 : 3));
}

const g = (text) => text.trim().split(/\s+/).map((row) => [...row].map(Number));

const puzzles = [
  {
    rule: "Everything falls.",
    solve: fall,
    examples: [g("01000 00020 00000 00000 00000"), g("30010 00000 02000 00000 00000")],
    test: g("10020 00300 00000 01000 00000"),
  },
  {
    rule: "The left side is mirrored.",
    solve: mirror,
    examples: [g("10000 01000 01000 01000 10000"), g("02000 22000 00300 22000 02000")],
    test: g("01000 11000 20300 02000 00300"),
  },
  {
    rule: "Closed shapes get filled in.",
    solve: fill,
    examples: [g("11100 10100 11100 00000 00000"), g("00000 02222 02002 02222 00000")],
    test: g("11110 10010 11110 02220 02020"),
  },
];

export const same = (a, b) => a.every((row, r) => row.every((v, c) => v === b[r][c]));
export default puzzles;
