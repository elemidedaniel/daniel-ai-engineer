import { projects } from '../data/projects.js';
import Reveal from '../components/ui/Reveal.jsx';

export default function WorkPage() {
  return (
    <div className="work">
      <header className="section shell work__hero">
        <Reveal><p className="label prompt">ls ~/work --sort recent</p></Reveal>
        <Reveal as="h1" className="disp d-xl" delay={60}>BUILDS<span className="grn">/</span></Reveal>
        <Reveal as="p" className="work__lede" delay={130}>
          Shipped things, most recent first. Each one is a system — read the
          source or watch it run.
        </Reveal>
      </header>

      <section className="shell work__list">
        {projects.map((proj, i) => (
          <Reveal key={proj.id} className={`build ${i % 2 ? 'build--flip' : ''}`}>
            <div className="build__media term">
              <div className="term__bar">
                <span className="term__dot term__dot--r" /><span className="term__dot term__dot--a" /><span className="term__dot term__dot--g" />
                <span className="term__title">{proj.id}.preview</span>
              </div>
              {proj.image ? (
                <img src={proj.image} alt={proj.title} />
              ) : (
                <div className="build__ph">
                  <span className="read grn">$ open {proj.id}</span>
                  <span className="disp build__ph-t">{proj.title}</span>
                  <span className="read">// drop screenshot →</span>
                </div>
              )}
              <span className="build__scan" aria-hidden />
            </div>

            <div className="build__info">
              <span className="read build__idx">unit {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              <h2 className="build__t disp">{proj.title}</h2>
              <p className="build__d">{proj.desc}</p>
              <div className="build__stack">{proj.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              <div className="build__cta">
                <a className="btn btn--ghost" href={proj.github} target="_blank" rel="noreferrer">
                  <GitIcon /> source
                </a>
                <a className="btn btn--solid" href={proj.demo} target="_blank" rel="noreferrer">live demo ↗</a>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}

function GitIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.05 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.92-2.34 4.79-4.57 5.04.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"/>
    </svg>
  );
}
