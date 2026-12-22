import { useRef, useState } from "react";

function Chip() {
  return (
    <svg className="chip" viewBox="0 0 120 96" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e2a3" /><stop offset="1" stopColor="#cf9f3d" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="118" height="94" rx="15" fill="url(#gold)" />
      <path
        d="M1 33h37M1 63h37M82 33h37M82 63h37M38 1v18q0 6 6 10M82 1v18q0 6-6 10M38 95V77q0-6 6-10M82 95V77q0-6-6-10"
        fill="none" stroke="#6b4a10" strokeWidth="2"
      />
      <rect x="38" y="27" width="44" height="42" rx="11" fill="none" stroke="#6b4a10" strokeWidth="2" />
    </svg>
  );
}

function Fields({ items }) {
  return <dl>{Object.entries(items).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

export default function SmartCard({ card }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef(null);
  const tilt = (e) => {
    if (e.pointerType !== "mouse") return;
    const b = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - .5) * 14}deg`);
    ref.current.style.setProperty("--rx", `${((e.clientY - b.top) / b.height - .5) * -14}deg`);
  };
  const rest = () => {
    ref.current.style.setProperty("--ry", "0deg");
    ref.current.style.setProperty("--rx", "0deg");
  };
  return (
    <div className="stage">
      <div className="tilt" ref={ref} onPointerMove={tilt} onPointerLeave={rest}>
        <div className="card" data-flipped={flipped || undefined} onClick={() => setFlipped((f) => !f)}>
          <div className="face front" aria-hidden={flipped}>
            {/* Three cells borrowed from the puzzle grid further down. */}
            <svg className="cells" viewBox="0 0 3 3" aria-hidden="true">
              <path fill="var(--yellow)" d="M1 0h1v1H1zM2 1h1v1H2z" /><path fill="var(--red)" d="M2 0h1v1H2z" />
            </svg>
            <Chip />
            <p className="holder">{card.first}<br />{card.last}</p>
            <Fields items={card.front} />
          </div>
          <div className="face back" aria-hidden={!flipped}>
            <div className="stripe" />
            <Fields items={card.back} />
          </div>
        </div>
      </div>
      <button type="button" className="text flip" aria-pressed={flipped} onClick={() => setFlipped((f) => !f)}>Flip the card</button>
    </div>
  );
}
