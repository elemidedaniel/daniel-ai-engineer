import { useState } from 'react';
import Reveal from '../components/ui/Reveal.jsx';
import './AboutPage.css';

const EMAIL = 'elemidedaniel4@gmail.com';

const PROFILE = [
  ['name', 'Elemide Daniel'],
  ['roles', 'developer, ai evaluator'],
  ['based', 'Lagos, Nigeria'],
  ['zone', 'WAT · UTC+1'],
  ['also', 'technical illustrator'],
  ['status', 'open to work'],
];

const DOES = [
  {
    n: '01', t: 'Build', cmd: './build',
    d: 'Web apps with AI features: FastAPI backends, React interfaces, retrieval pipelines that cite their sources.',
    proof: 'TenderIQ, Rubriq, PayFlow',
  },
  {
    n: '02', t: 'Evaluate', cmd: './evaluate',
    d: 'Check model output and code against rubrics and requirements, then write up what is wrong and how to reproduce it.',
    proof: '500+ visual outputs, 80+ code submissions',
  },
  {
    n: '03', t: 'Illustrate', cmd: './draw',
    d: 'Turn written instructions into step-by-step technical drawings with correct proportions and perspective.',
    proof: '30 automotive assembly illustrations',
  },
];

const FILTERS = [
  ['all', 'all'],
  ['eng', 'engineering'],
  ['eval', 'evaluation + qa'],
  ['art', 'illustration'],
];

/* Newest start date first. Some project-based roles ran at the same time. */
const EXPERIENCE = [
  {
    id: 'kevco', kind: 'eng', when: 'May 2026 – Sep 2026',
    role: 'AI Product Engineer', org: 'Kevco', mode: 'United Kingdom · Remote',
    points: [
      'Developed an AI tender intelligence platform in Python and FastAPI to extract requirements, deadlines, compliance criteria and potential risks, supporting bid/no-bid decisions.',
      'Implemented a RAG pipeline with document chunking, embeddings, ChromaDB and the Groq API, returning answers with page citations.',
      'Built REST API endpoints for document upload, search and question answering.',
    ],
    tags: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'Groq'],
  },
  {
    id: 'telus', kind: 'eval', when: 'May 2026 – Jul 2026',
    role: 'QA Engineer', org: 'TELUS', mode: 'Remote',
    points: [
      'Executed test cases, checked outputs against requirements and logged defects with clear steps to reproduce.',
      'Classified issues by type and severity and retested fixes before sign-off.',
      'Reported quality findings and edge cases, and raised unclear requirements for clarification.',
    ],
    tags: ['Test execution', 'Defect reporting', 'Retesting'],
  },
  {
    id: 'turing', kind: 'eng', also: 'eval', when: 'Mar 2026 – May 2026',
    role: 'Software Engineer — Documentation & AI Evaluation', org: 'Turing', mode: 'Remote, project-based',
    points: [
      'Evaluated 80+ AI-generated code submissions, identifying bugs, functional issues and implementation errors.',
      'Debugged and corrected code, documenting issues, fixes and implementation details.',
    ],
    tags: ['Code review', 'Debugging', 'Documentation'],
  },
  {
    id: 'mindrift-2', kind: 'eval', when: 'Feb 2026 – Apr 2026',
    role: 'Image QA & Visual Evaluation Specialist', org: 'Mindrift', mode: 'Remote, project-based',
    points: [
      'Reviewed visual outputs against written prompts and reference images for instruction adherence, image quality and visual consistency.',
    ],
    tags: ['Visual QA', 'Prompt adherence'],
  },
  {
    id: 'mindrift-1', kind: 'eval', when: 'Aug 2025 – Nov 2025',
    role: 'AI Evaluation Specialist — Annotation & Image QA', org: 'Mindrift', mode: 'Remote, project-based',
    points: [
      'Reviewed 500+ visual outputs and annotated image, video and text data to project guidelines, with a 97% QA score.',
      'Scored images against prompts and references for lighting, shadows, edges, proportions and texture, with a correction note for each defect.',
      'Compared original and edited images in Photoshop to confirm the requested changes were made and nothing else moved.',
    ],
    tags: ['Annotation', 'Rubrics', 'Photoshop'],
  },
    {
    id: 'upwork', kind: 'art', when: 'Sep 2026 – Nov 2026',
    role: 'Technical Illustrator', org: 'Upwork · Freelance', mode: 'Remote, project-based',
    points: [
      'Delivered 30 step-by-step technical illustrations of automotive wheel installation and component assembly, showing positioning, alignment and fitting at each stage.',
      'Turned written technical instructions into accurate drawings, applied client feedback and met agreed deadlines.',
    ],
    tags: ['Technical illustration', 'Perspective'],
  },
];

const STACK = {
  AI: ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'LangGraph', 'RAG', 'Prompt Engineering', 'AI Agents', 'Context Engineering', 'Semantic Search', 'ChromaDB', 'Vector Databases'],
  'Testing & Evaluation': ['pytest', 'Playwright', 'Vitest', 'API testing', 'Rubric-based evaluation', 'Data annotation', 'Defect reporting'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'Redux', 'HTML', 'CSS', 'responsive design', 'accessibility', 'design systems', 'UI polish'],
  Backend: ['FastAPI', 'REST APIs', 'JSON', 'Pydantic', 'SQLAlchemy'],
  Languages: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  Data: ['NumPy', 'Pandas', 'PostgreSQL', 'SQLite', 'MongoDB'],
  DevOps: ['Docker', 'Git', 'GitHub', 'AWS', 'Vercel'],
  Design: ['Adobe Photoshop', 'Adobe Illustrator', 'Technical illustration'],
  Tools: ['VS Code', 'Postman', 'Cursor', 'GitHub Copilot', 'Figma'],
};

const PATH = [
  { when: '2019 – 2024', t: 'Bachelor of Science', d: 'University of Ilorin.' },
  { when: '2023', t: 'Started building software', d: 'JavaScript and React first, then steadily deeper into how web apps work.' },
  { when: '2024', t: 'Started freelancing', d: 'Working as a freelance illustrator.' },
  { when: '2025', t: 'Moved into AI', d: 'Began evaluating model output and building applications on top of LLMs.' },
  { when: '2025 – 2026', t: 'NYSC', d: 'National Youth Service Corps.' },
];

const PRINCIPLES = [
  ['verify', 'A confident answer is not a correct one. I check model output against the source.'],
  ['reproduce', 'A bug report should let someone else see the bug without asking me anything.'],
  ['explain', 'If I cannot say plainly why something works, I am not finished with it.'],
];

function Heading({ cmd, children }) {
  return (
    <Reveal>
      <p className="label prompt">{cmd}</p>
      <h2 className="disp d-lg ab__h2">{children}</h2>
    </Reveal>
  );
}

export default function AboutPage({ onNavigate }) {
  const [filter, setFilter] = useState('all');
  const shown = EXPERIENCE.filter((e) => filter === 'all' || e.kind === filter || e.also === filter);

  return (
    <div className="about ab">
      <header className="section shell ab__hero">
        <div className="ab__intro">
          <Reveal><p className="label prompt">cat about.md</p></Reveal>
          <Reveal as="h1" className="disp ab__title" delay={60}>
            I make machines<br/>that <span className="serif grn">think</span> — and<br/>interfaces that <span className="serif grn">feel</span>.
          </Reveal>
          <Reveal as="p" className="ab__lede" delay={130}>
            I&apos;m Elemide Daniel, a software engineer working across frontend development, AI application engineering, and AI evaluation. I build practical applications powered by AI, and evaluate AI systems for accuracy, reliability, and instruction adherence. I care about the details that make technology genuinely useful: intuitive interfaces, dependable functionality, and AI outputs people can trust.
          </Reveal>
          <Reveal className="ab__cta" delay={190}>
            <button type="button" className="btn btn--solid" onClick={() => onNavigate('work')}>view work ↗</button>
            <a className="btn btn--ghost" href={`mailto:${EMAIL}`}>email me</a>
            <a className="btn btn--ghost" href="https://github.com/elemidedaniel" target="_blank" rel="noreferrer">github</a>
          </Reveal>
        </div>

        <Reveal className="ab__profile term" delay={160}>
          <div className="term__bar">
            <span className="term__dot term__dot--r" /><span className="term__dot term__dot--a" /><span className="term__dot term__dot--g" />
            <span className="term__title">profile.json</span>
          </div>
          <div className="ab__json">
            <span aria-hidden="true">{'{'}</span>
            <dl>
              {PROFILE.map(([k, v]) => (
                <div key={k}>
                  <dt>&quot;{k}&quot;:</dt>
                  <dd className={k === 'status' ? 'grn' : undefined}>&quot;{v}&quot;</dd>
                </div>
              ))}
            </dl>
            <span aria-hidden="true">{'}'}</span>
          </div>
        </Reveal>
      </header>

      <section className="shell ab__block">
        <Heading cmd="ls ~/services">what I do.</Heading>
        <div className="ab__does">
          {DOES.map((c, i) => (
            <Reveal as="article" key={c.n} className="ab__card term" delay={i * 80}>
              <div className="term__bar">
                <span className="term__dot term__dot--g" />
                <span className="term__title">{c.cmd}</span>
                <span className="ab__num">{c.n}</span>
              </div>
              <div className="ab__card-body">
                <h3 className="disp">{c.t}</h3>
                <p>{c.d}</p>
                <p className="ab__proof"><span className="grn">→</span> {c.proof}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell ab__block">
        <Heading cmd="git log --experience">experience.</Heading>
        <div className="ab__filters" role="group" aria-label="Filter experience">
          {FILTERS.map(([key, text]) => (
            <button type="button" key={key} aria-pressed={filter === key}
              className={`ab__filter${filter === key ? ' is-on' : ''}`} onClick={() => setFilter(key)}>
              {text}
            </button>
          ))}
        </div>
        <p className="ab__note" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'role' : 'roles'} · some project work ran in parallel
        </p>
        <ol className="ab__log">
          {shown.map((e) => (
            <li key={e.id} className="ab__entry">
              <p className="ab__when">{e.when}</p>
              <div className="ab__role term">
                <h3 className="disp">{e.role}</h3>
                <p className="ab__org"><span className="grn">@ {e.org}</span> · {e.mode}</p>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="ab__tags">{e.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell ab__block">
        <Heading cmd="ls ~/stack">the toolbox.</Heading>
        <div className="ab__stack">
          {Object.entries(STACK).map(([group, items], i) => (
            <Reveal key={group} className="ab__group" delay={(i % 3) * 60}>
              <h3><span className="grn">{group}/</span><span className="ab__count">{items.length}</span></h3>
              <div className="ab__tags">{items.map((it) => <span key={it} className="chip">{it}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell ab__block ab__split">
        <div>
          <Heading cmd="history">the path.</Heading>
          <ol className="ab__path">
            {PATH.map((p) => (
              <Reveal as="li" key={p.t}>
                <span className="ab__when">{p.when}</span>
                <div><h3 className="disp">{p.t}</h3><p>{p.d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <Heading cmd="cat principles.txt">how I work.</Heading>
          <ul className="ab__rules">
            {PRINCIPLES.map(([k, v]) => (
              <Reveal as="li" key={k} className="term">
                <span className="grn">$ {k}</span>
                <p>{v}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell ab__block">
        <Reveal className="ab__end term">
          <p className="label prompt">./connect</p>
          <h2 className="disp d-lg">have a role in mind?</h2>
          <div className="ab__cta">
            <a className="btn btn--solid" href={`mailto:${EMAIL}`}>email me</a>
            <a className="btn btn--ghost" href="https://www.linkedin.com/in/danielelemide" target="_blank" rel="noreferrer">linkedin</a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}