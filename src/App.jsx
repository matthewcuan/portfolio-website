import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/archivo/wdth.css";
import Board from "./Board";
import content from "./content";
import CopyEmail from "./CopyEmail";
import SmartCard from "./SmartCard";

const { jobs, masters, projects, bachelors, skills, links, email } = content;
const { arc, trading } = projects;

function Job({ job }) {
  return (
    <article className="row">
      <header>
        <h3>{job.company}</h3>
        {job.roles.map((r) => <p key={r}>{r}</p>)}
        {job.period && <p className="quiet">{job.period}</p>}
      </header>
      <div>
        <p className="lede">{job.summary}</p>
        <dl className="figures">
          {job.figures.map((f) => <div key={f.value}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
        <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="quiet stack">{job.stack.join(", ")}</p>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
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
            <h1>{content.headline}</h1>
            <p>{content.intro}</p>
            <div className="actions">
              <a className="button" href="#contact">Get in touch</a>
              <a href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
            </div>
          </div>
          <SmartCard card={content.card} />
        </section>

        <section id="work" className="band">
          <h2>Work</h2>
          {jobs.map((job) => <Job key={job.company} job={job} />)}
        </section>

        <section id="study" className="band blue">
          <h2>Study</h2>
          <header className="school">
            <h3>{masters.school}</h3>
            <p>{masters.degree}</p>
            <p>{masters.period}</p>
          </header>
          <article className="arc">
            <div>
              <h4>{arc.name}</h4>
              <p className="meta">{arc.course}</p>
              <p className="result"><strong>{arc.result}</strong> {arc.resultLabel}</p>
              <p>{arc.summary}</p>
              <p className="prompt">{arc.prompt}</p>
            </div>
            <Board />
          </article>
          <article className="trading">
            <div>
              <h4>{trading.name}</h4>
              <p className="meta">{trading.course}</p>
            </div>
            <p>{trading.summary}</p>
          </article>
          <header className="school">
            <h3>{bachelors.school}</h3>
            <p>{bachelors.degree}</p>
            <p>{bachelors.period}</p>
          </header>
          <p className="after">{bachelors.summary}</p>
        </section>

        <section id="skills" className="band">
          <h2>Skills</h2>
          <dl className="skills">
            {Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(", ")}</dd></div>)}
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
    </>
  );
}
