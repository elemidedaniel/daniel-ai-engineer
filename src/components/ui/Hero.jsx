import { useEffect, useState } from 'react';
import DataRain from './DataRain.jsx';
import useTypewriter from '../../hooks/useTypewriter.js';
import './Hero.css';

const ROLE = 'full-stack developer + ai evaluator';

const PROJECTS = [
  { name: 'rubriq', note: 'scores AI answers against a rubric', href: 'https://github.com/elemidedaniel/rubriq' },
  { name: 'sqleval', note: 'grades AI-written SQL by running it', href: 'https://github.com/elemidedaniel/sqleval' },
  { name: 'payflow', note: 'cash-flow app for small businesses', href: 'https://github.com/elemidedaniel/payflow' },
  { name: 'sheetwise', note: 'questions and answers on spreadsheets', href: 'https://github.com/elemidedaniel/SheetWise' },
];

const STACK = [
  ['lang', 'Python, TypeScript, JavaScript, SQL'],
  ['front', 'React, Next.js, Tailwind CSS'],
  ['back', 'FastAPI, SQLAlchemy, REST APIs'],
  ['ai', 'LLM evaluation, RAG'],
  ['test', 'pytest, Playwright'],
];

const LINKS = [
  ['email', 'elemidedaniel4@gmail.com', 'mailto:elemidedaniel4@gmail.com'],
  ['github', 'github.com/elemidedaniel', 'https://github.com/elemidedaniel'],
  ['linkedin', 'in/danielelemide', 'https://www.linkedin.com/in/danielelemide'],
];

function Rows({ rows }) {
  return (
    <dl className="hx__rows">
      {rows.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

const COMMANDS = [
  {
    cmd: 'whoami',
    out: (
      <Rows rows={[
        ['name', 'Daniel Elemide'],
        ['builds', 'web apps with AI features'],
        ['checks', 'model output: rubrics, tests, code review'],
        ['also', 'technical illustration'],
      ]} />
    ),
  },
  {
    cmd: 'ls projects',
    out: (
      <ul className="hx__list">
        {PROJECTS.map((p) => (
          <li key={p.name}>
            <a href={p.href} {...external(p.href)}>{p.name}/</a>
            <span>{p.note}</span>
          </li>
        ))}
      </ul>
    ),
  },
  { cmd: 'cat stack', out: <Rows rows={STACK} /> },
  {
    cmd: 'contact',
    out: <Rows rows={LINKS.map(([key, text, href]) => [key, <a href={href} {...external(href)}>{text}</a>])} />,
  },
];

const lagosTime = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' }).format(new Date());

export default function Hero({ onNavigate }) {
  const role = useTypewriter(ROLE, { speed: 45, delay: 500 });
  const [active, setActive] = useState(0);
  const [time, setTime] = useState(lagosTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(lagosTime()), 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hx">
      <div className="hx__rain"><DataRain density={0.35} /></div>

      <div className="shell hx__inner">
        <div className="hx__intro">
          <p className="hx__eyebrow"><span className="grn">$</span> ./introduce --me</p>

          <h1 className="hx__name disp">
            <span>ELEMIDE</span>{' '}
            <span className="hx__name-accent">DANIEL<i className="hx__block" aria-hidden="true" /></span>
          </h1>

          <p className="hx__role">
            <span className="grn" aria-hidden="true">&gt; </span>
            <span className="hx__sr">{ROLE}</span>
            <span aria-hidden="true">{role.out}{!role.done && <span className="caret" />}</span>
          </p>

          <p className="hx__blurb">
            I build web apps with AI features in Python and React, then test
            whether their output can be trusted.
          </p>

          <div className="hx__cta">
            <button type="button" className="btn btn--solid" onClick={() => onNavigate('work')}>view work ↗</button>
            <button type="button" className="btn btn--ghost" onClick={() => onNavigate('about')}>./about</button>
          </div>
        </div>

        <div className="hx__shell term">
          <div className="term__bar">
            <span className="term__dot term__dot--r" />
            <span className="term__dot term__dot--a" />
            <span className="term__dot term__dot--g" />
            <span className="term__title">daniel@portfolio: ~</span>
          </div>

          <div className="hx__cmds" role="group" aria-label="Run a command">
            {COMMANDS.map((c, i) => (
              <button type="button" key={c.cmd} aria-pressed={active === i}
                className={`hx__cmd${active === i ? ' is-on' : ''}`} onClick={() => setActive(i)}>
                {c.cmd}
              </button>
            ))}
          </div>

          {/* every output shares one grid cell, so the window never jumps in height */}
          <div className="hx__screen" aria-live="polite">
            {COMMANDS.map((c, i) => (
              <div key={c.cmd} className={`hx__out${active === i ? ' is-on' : ''}`}>
                <p className="hx__line"><span className="grn">$</span> {c.cmd}</p>
                {c.out}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="shell hx__status">
        <span><i className="hx__dot" aria-hidden="true" /> open to remote roles</span>
        <span>Lagos, Nigeria</span>
        <span>WAT · UTC+1 · {time}</span>
        <span className="hx__scroll" aria-hidden="true">scroll ↓</span>
      </div>
    </section>
  );
}