import { useRef, useState } from "react";
import "@fontsource-variable/archivo/wdth.css";
import content from "../../content";
import CopyEmail from "../../shared/CopyEmail";
import "./card.css";

const { jobs, figures, masters, bachelors, skills, credentials, links, email } = content;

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

function SmartCard() {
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
            <Chip />
            <p className="holder">Matthew<br />Cuan</p>
            <dl>
              <div><dt>Role</dt><dd>{content.role}</dd></div>
              <div><dt>Employer</dt><dd>{content.employer}</dd></div>
              <div><dt>Studying</dt><dd>Georgia Tech M.S.</dd></div>
            </dl>
          </div>
          <div className="face back" aria-hidden={!flipped}>
            <div className="stripe" />
            <dl>
              <div><dt>Credentials</dt><dd>{credentials.join(", ")}</dd></div>
              <div><dt>Languages</dt><dd>{skills.Languages.join(", ")}</dd></div>
              <div><dt>If found, return to</dt><dd>{email}</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <button type="button" className="flip" aria-pressed={flipped} onClick={() => setFlipped((f) => !f)}>Flip the card</button>
    </div>
  );
}

export default function Card() {
  return (
    <div className="v-card">
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a href="#top">Matthew Cuan</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#study">Study</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" id="top">
          <SmartCard />
          <div>
            <h1>Software engineer with a background in security and smart cards.</h1>
            <p>{content.intro}</p>
          </div>
        </section>

        <section id="work" className="band">
          <h2>Work</h2>
          <dl className="figures">
            {figures.map((f) => <div key={f.value}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          {jobs.map((job, i) => (
            <details key={job.id} open={i < 2}>
              <summary>
                <h3>{job.company}</h3><span>{job.role}</span><span>{job.period}</span>
              </summary>
              <div className="body">
                <p className="lede">{job.summary}</p>
                {job.points.length > 0 && <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                {job.stack.length > 0 && <p className="quiet">{job.stack.join(", ")}</p>}
              </div>
            </details>
          ))}
        </section>

        <section id="study" className="band dark">
          <h2>Study</h2>
          <div className="degree">
            <h3>{masters.degree}, Georgia Tech</h3>
            <p className="lede">{masters.summary} {masters.period}.</p>
          </div>
          <div className="courses">
            {masters.courses.map((c) => (
              <article key={c.id}>
                <p className="big">{c.result}</p>
                <p>{c.resultLabel}</p>
                <h3>{c.project}</h3>
                <p>{c.summary}</p>
                <p>{c.detail}</p>
                <p className="quiet">{c.name} ({c.code}), {c.term}. {c.stack.join(", ")}.</p>
              </article>
            ))}
          </div>
          <div className="degree">
            <h3>{bachelors.degree}, UC Berkeley</h3>
            <div><p>{bachelors.period}</p><ul>{bachelors.courses.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
        </section>

        <section id="skills" className="band">
          <h2>Skills and credentials</h2>
          <dl className="skills">
            {Object.entries({ ...skills, Credentials: credentials }).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v.join(", ")}</dd></div>
            ))}
          </dl>
        </section>

        <section id="contact" className="band">
          <h2>Contact</h2>
          <p className="mail"><a href={`mailto:${email}`}>{email}</a></p>
          <p className="links">
            <CopyEmail email={email} />
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
          </p>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Matthew Cuan</footer>
    </div>
  );
}
