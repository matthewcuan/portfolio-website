import "@fontsource-variable/schibsted-grotesk";
import content from "../../content";
import CopyEmail from "../../shared/CopyEmail";
import Board from "./Board";
import "./puzzle.css";

const { jobs, figures, masters, bachelors, skills, credentials, links, email } = content;

function Job({ job, children }) {
  return (
    <article className="row">
      <header>
        <h3>{job.company}</h3>
        <p>{job.role}</p>
        <p className="quiet">{job.period}</p>
      </header>
      <div>
        <p className="lede">{job.summary}</p>
        {children}
        {job.points.length > 0 && <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        {job.stack.length > 0 && <p className="quiet stack">{job.stack.join(", ")}</p>}
      </div>
    </article>
  );
}

export default function Puzzle() {
  return (
    <div className="v-puzzle">
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a className="mark" href="#top">Matthew Cuan</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#study">Study</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="who">
            <h1>Matthew Cuan is a software engineer at CoStar Group.</h1>
            <p>{content.intro}</p>
            <div className="actions">
              <a className="button" href="#contact">Get in touch</a>
              <a href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
            </div>
          </div>
          <figure>
            <Board />
            <figcaption>
              For my master's I wrote an agent that solves puzzles like this one. <a href="#study">Read about it</a>
            </figcaption>
          </figure>
        </section>

        <section id="work" className="band">
          <h2>Work</h2>
          {jobs.map((job) => (
            <Job key={job.id} job={job}>
              {job.id === "lead" && (
                <dl className="figures">
                  {figures.slice(0, 3).map((f) => <div key={f.value}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
                </dl>
              )}
            </Job>
          ))}
        </section>

        <section id="study" className="band blue">
          <h2>Study</h2>
          <div className="row">
            <header>
              <h3>{masters.school}</h3>
              <p>{masters.degree}</p>
              <p>{masters.period}</p>
            </header>
            <p className="lede">{masters.summary}</p>
          </div>
          <div className="courses">
            {masters.courses.map((c) => (
              <article key={c.id}>
                <h3>{c.project}</h3>
                <p className="meta">{c.name} ({c.code}), {c.term}</p>
                <p className="result"><strong>{c.result}</strong> {c.resultLabel}</p>
                <p>{c.summary}</p>
                <p>{c.detail}</p>
                <p className="meta">{c.stack.join(", ")}</p>
              </article>
            ))}
          </div>
          <div className="row">
            <header>
              <h3>{bachelors.school}</h3>
              <p>{bachelors.degree}</p>
              <p>{bachelors.period}</p>
            </header>
            <ul>{bachelors.courses.map((c) => <li key={c}>{c}</li>)}</ul>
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
          <div className="actions">
            <CopyEmail email={email} />
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
          </div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Matthew Cuan</footer>
    </div>
  );
}
