import { useState } from "react";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import content from "../../content";
import CopyEmail from "../../shared/CopyEmail";
import "./sentence.css";

const { jobs, masters, bachelors, skills, credentials, links, email } = content;

// Each phrase opens into a longer version of itself, in place. Phrases are
// spans, not buttons, because a real button can't wrap across lines.
const story = [
  "I'm Matthew Cuan, a software engineer at ",
  ["costar", "CoStar Group", ", the company behind LoopNet, Apartments.com and Homes.com"],
  ". Before that, at 90meter, I led ",
  ["cards", "smart card software", " running on more than 1.5 million endpoints, with three engineers and a release candidate every week"],
  ". I'm also finishing a ",
  ["masters", "master's in computer science", " with a focus on artificial intelligence"],
  " at Georgia Tech, where I built ",
  ["agent", "an agent that solves puzzles", " by reading a few examples and inferring the rule, with no neural network. It got 45 of 48 hidden tests right"],
  ". My first degree was in ",
  ["biology", "biology", ", at UC Berkeley, where I also took data structures and software engineering"],
  ".",
];
const keys = story.filter(Array.isArray).map(([k]) => k);

export default function Sentence() {
  const [open, setOpen] = useState(() => new Set());
  const all = open.size === keys.length;
  const toggle = (k) => setOpen((prev) => {
    const next = new Set(prev);
    if (!next.delete(k)) next.add(k);
    return next;
  });

  return (
    <div className="v-sentence">
      <a className="skip" href="#cv">Skip to CV</a>
      <header>
        <nav aria-label="Main">
          <a href="#cv">CV</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${email}`}>Email</a>
        </nav>
      </header>

      <main>
        <section className="story">
          <h1 className="sr">Matthew Cuan, software engineer</h1>
          <p>
            {story.map((part) => {
              if (!Array.isArray(part)) return part;
              const [key, phrase, more] = part;
              const isOpen = open.has(key);
              return (
                <span key={key}>
                  <span
                    role="button" tabIndex={0} className="phrase" aria-expanded={isOpen}
                    onClick={() => toggle(key)}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      toggle(key);
                    }}
                  >
                    {phrase}
                  </span>
                  {isOpen && <span className="more">{more}</span>}
                </span>
              );
            })}
          </p>
          <button type="button" className="all" onClick={() => setOpen(new Set(all ? [] : keys))}>
            {all ? "Shorter version" : "Tell me more"}
          </button>
        </section>

        <section id="cv" className="cv">
          <h2>Work</h2>
          <div>
            {jobs.map((job) => (
              <article key={job.id}>
                <h3>{job.role}, {job.company}</h3>
                <p className="when">{job.period}</p>
                <p>{job.summary}</p>
                {job.points.length > 0 && <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                {job.stack.length > 0 && <p className="when">{job.stack.join(", ")}</p>}
              </article>
            ))}
          </div>

          <h2>Study</h2>
          <div>
            <article>
              <h3>{masters.degree}, Georgia Tech</h3>
              <p className="when">{masters.period}</p>
              <p>{masters.summary}</p>
            </article>
            {masters.courses.map((c) => (
              <article key={c.id} className="sub">
                <h3>{c.project}</h3>
                <p className="when">{c.name} ({c.code}), {c.term}</p>
                <p>{c.summary} {c.detail}</p>
                <p><mark>{c.result}{c.id === "ml4t" ? ": " : " "}{c.resultLabel}</mark></p>
                <p className="when">{c.stack.join(", ")}</p>
              </article>
            ))}
            <article>
              <h3>{bachelors.degree}, UC Berkeley</h3>
              <p className="when">{bachelors.period}</p>
              <ul className="points">{bachelors.courses.map((c) => <li key={c}>{c}</li>)}</ul>
            </article>
          </div>

          <h2>Skills</h2>
          <dl>
            {Object.entries({ ...skills, Credentials: credentials }).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v.join(", ")}</dd></div>
            ))}
          </dl>

          <h2>Contact</h2>
          <div className="contact">
            <p><a href={`mailto:${email}`}>{email}</a></p>
            <p className="links">
              <CopyEmail email={email} />
              <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
            </p>
          </div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Matthew Cuan</footer>
    </div>
  );
}
