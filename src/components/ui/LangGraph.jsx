import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import './LangGraph.css';


/**
 * LangGraph: a trace inspector for an agent run.
 * START → retrieve → reason → generate → END, with a conditional
 * loop reason → retrieve. Play it, step through it, or click any span.
 * The data below is a scripted example, not a live model call.
 */

const NODES = [
  { id: 'start', label: 'START', sub: 'input', io: true },
  { id: 'retrieve', label: 'retrieve', sub: 'vector search' },
  { id: 'reason', label: 'reason', sub: 'llm · check' },
  { id: 'generate', label: 'generate', sub: 'llm · answer' },
  { id: 'end', label: 'END', sub: 'output', io: true },
];

const THRESHOLD = 0.7;
const ANSWER = 'Open Settings, choose Security, then reset two-factor sign-in for that user [1][3].';

const SCENARIOS = {
  loop: {
    tab: 'thin context',
    query: 'How do I reset a user’s two-factor sign-in?',
    steps: [
      { node: 'start', ms: 20, docs: 0, score: 0, loops: 0, log: 'question received' },
      { node: 'retrieve', ms: 180, docs: 6, score: 0, loops: 0, log: '6 chunks from the vector store' },
      { node: 'reason', ms: 420, docs: 6, score: 0.48, loops: 0, log: 'context too thin, rewrite query and loop' },
      { node: 'retrieve', ms: 160, docs: 10, score: 0.48, loops: 1, log: '4 more chunks' },
      { node: 'reason', ms: 390, docs: 10, score: 0.86, loops: 1, log: 'context passes, continue' },
      { node: 'generate', ms: 760, docs: 10, score: 0.86, loops: 1, log: 'writing answer with citations' },
      { node: 'end', ms: 15, docs: 10, score: 0.86, loops: 1, log: 'response returned' },
    ],
  },
  direct: {
    tab: 'direct hit',
    query: 'Where do I change the invoice currency?',
    answer: 'Go to Settings, open Billing and pick the currency before creating the invoice [2].',
    steps: [
      { node: 'start', ms: 20, docs: 0, score: 0, loops: 0, log: 'question received' },
      { node: 'retrieve', ms: 170, docs: 6, score: 0, loops: 0, log: '6 chunks from the vector store' },
      { node: 'reason', ms: 360, docs: 6, score: 0.91, loops: 0, log: 'context passes, continue' },
      { node: 'generate', ms: 690, docs: 6, score: 0.91, loops: 0, log: 'writing answer with citations' },
      { node: 'end', ms: 15, docs: 6, score: 0.91, loops: 0, log: 'response returned' },
    ],
  },
};

const indexOfNode = (id) => NODES.findIndex((n) => n.id === id);

export default function LangGraph() {
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const reduce = useReducedMotion();

  const [mode, setMode] = useState('loop');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  const scenario = SCENARIOS[mode];
  const { steps } = scenario;
  const last = steps.length - 1;
  const current = steps[step];
  const previous = step > 0 ? steps[step - 1] : null;
  const answer = scenario.answer || ANSWER;
  const total = steps.reduce((sum, s) => sum + s.ms, 0);
  const elapsed = steps.slice(0, step + 1).reduce((sum, s) => sum + s.ms, 0);
  const autoplay = playing && inView && !reduce;

  useEffect(() => {
    if (!autoplay) return undefined;
    const wait = step === last ? 3200 : current.node === 'generate' ? 2200 : 1300;
    const timer = setTimeout(() => setStep(step === last ? 0 : step + 1), wait);
    return () => clearTimeout(timer);
  }, [autoplay, step, last, current.node]);

  const jump = (i) => {
    setPlaying(false);
    setStep(Math.min(last, Math.max(0, i)));
  };

  const choose = (key) => {
    setMode(key);
    setStep(0);
    setPlaying(true);
  };

  // which connector carries the packet, and in which direction
  const from = previous ? indexOfNode(previous.node) : -1;
  const to = indexOfNode(current.node);
  const edge = from < 0 ? -1 : Math.min(from, to);
  const backwards = from > to;

  return (
    <div className="tr term" ref={rootRef}>
      <div className="term__bar tr__bar">
        <span className="term__dot term__dot--r" />
        <span className="term__dot term__dot--a" />
        <span className="term__dot term__dot--g" />
        <span className="term__title">agent_trace · simulated run</span>
        <div className="tr__tabs" role="group" aria-label="Example run">
          {Object.entries(SCENARIOS).map(([key, s]) => (
            <button type="button" key={key} className={`tr__tab${mode === key ? ' is-on' : ''}`}
              aria-pressed={mode === key} onClick={() => choose(key)}>
              {s.tab}
            </button>
          ))}
        </div>
      </div>

      <p className="tr__query"><span className="grn">&gt;</span> {scenario.query}</p>

      {/* graph */}
      <ol className="tr__graph" aria-label="Agent graph: start, retrieve, reason, generate, end. Reason can loop back to retrieve.">
        {NODES.map((n, i) => {
          const active = current.node === n.id;
          const visited = steps.slice(0, step + 1).some((s) => s.node === n.id);
          return (
            <li key={n.id} className="tr__cell">
              <div className={`tr__node${n.io ? ' is-io' : ''}${active ? ' is-on' : ''}${visited ? ' is-done' : ''}`}
                aria-current={active ? 'step' : undefined}>
                {active && (
                  <motion.span layoutId="tr-ring" className="tr__ring"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 28 }} />
                )}
                <span className="tr__name">{n.label}</span>
                <span className="tr__sub">{n.sub}</span>
              </div>
              {i < NODES.length - 1 && (
                <span className={`tr__edge${edge === i ? (backwards ? ' is-back' : ' is-live') : ''}`} aria-hidden="true">
                  {edge === i && !reduce && (
                    <motion.span key={`${mode}-${step}`} className="tr__packet"
                      initial={{ '--p': backwards ? '100%' : '0%' }}
                      animate={{ '--p': backwards ? '0%' : '100%' }}
                      transition={{ duration: 0.7, ease: 'easeInOut' }} />
                  )}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="tr__body">
        {/* timeline */}
        <div className="tr__pane">
          <p className="label">trace</p>
          <ul className="tr__spans">
            {steps.map((s, i) => {
              const offset = steps.slice(0, i).reduce((sum, x) => sum + x.ms, 0);
              return (
                <li key={`${mode}-${i}`}>
                  <button type="button" onClick={() => jump(i)}
                    className={`tr__span${i === step ? ' is-on' : ''}${i > step ? ' is-next' : ''}`}
                    aria-label={`Step ${i + 1}: ${s.node}, ${s.ms} milliseconds`}>
                    <span className="tr__span-name">{s.node}</span>
                    <span className="tr__track">
                      <motion.span className={`tr__fill${s.node === 'retrieve' && s.loops > 0 ? ' is-loop' : ''}`}
                        style={{ left: `${(offset / total) * 100}%` }}
                        initial={false}
                        animate={{ width: i <= step ? `${Math.max((s.ms / total) * 100, 1.2)}%` : '0%' }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: 'easeOut' }} />
                    </span>
                    <span className="tr__ms">{s.ms}ms</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* state inspector */}
        <div className="tr__pane">
          <p className="label">state</p>
          <dl className="tr__stats">
            <div><dt>chunks</dt><dd>{current.docs}</dd></div>
            <div><dt>loops</dt><dd className={current.loops ? 'is-amber' : ''}>{current.loops}</dd></div>
            <div><dt>elapsed</dt><dd>{(elapsed / 1000).toFixed(2)}s</dd></div>
          </dl>

          <div className="tr__score">
            <span>context score</span>
            <span>{current.score ? current.score.toFixed(2) : '—'} / pass {THRESHOLD.toFixed(2)}</span>
          </div>
          <div className="tr__meter" aria-hidden="true">
            <motion.span className={`tr__level${current.score && current.score < THRESHOLD ? ' is-low' : ''}`}
              initial={false} animate={{ width: `${current.score * 100}%` }}
              transition={{ duration: reduce ? 0 : 0.6, ease: 'easeOut' }} />
            <span className="tr__mark" style={{ left: `${THRESHOLD * 100}%` }} />
          </div>

          <div className="tr__out">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={`${mode}-${step}`}
                initial={{ opacity: 0, y: reduce ? 0 : 6 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
                <span className="grn">$</span> {current.log}
              </motion.p>
            </AnimatePresence>
            {(current.node === 'generate' || current.node === 'end') && (
              <p className="tr__answer">
                {answer.split(' ').map((word, i) => (
                  <motion.span key={`${mode}-${i}`}
                    initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: reduce ? 0 : i * 0.06 }}>
                    {word}{' '}
                  </motion.span>
                ))}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* transport */}
      <div className="tr__controls">
        <button type="button" className="tr__btn" onClick={() => jump(step - 1)} disabled={step === 0} aria-label="Previous step">‹</button>
        {!reduce && (
          <button type="button" className="tr__btn tr__btn--play" onClick={() => setPlaying(!playing)}>
            {playing ? 'pause' : 'play'}
          </button>
        )}
        <button type="button" className="tr__btn" onClick={() => jump(step + 1)} disabled={step === last} aria-label="Next step">›</button>
        <input type="range" className="tr__scrub" min="0" max={last} value={step}
          onChange={(e) => jump(Number(e.target.value))} aria-label="Scrub through the run" />
        <span className="tr__count">{step + 1}/{steps.length}</span>
      </div>
    </div>
  );
}