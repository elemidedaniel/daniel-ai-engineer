import { useEffect, useRef, useState } from 'react';

/**
 * LangGraph — the signature. An animated agent workflow.
 * START → retrieve → reason → generate → END, with a conditional
 * loop reason→retrieve. A packet travels the active path; nodes
 * light as it passes; a side console logs each step.
 */

const NODES = {
  start:    { x: 130, y: 90,  label: 'START',    kind: 'io' },
  retrieve: { x: 130, y: 210, label: 'retrieve', kind: 'op', sub: 'vector search' },
  reason:   { x: 130, y: 330, label: 'reason',   kind: 'op', sub: 'llm · plan' },
  generate: { x: 130, y: 450, label: 'generate', kind: 'op', sub: 'llm · answer' },
  end:      { x: 130, y: 570, label: 'END',      kind: 'io' },
};

// primary path + one conditional back-edge
const EDGES = [
  ['start', 'retrieve'],
  ['retrieve', 'reason'],
  ['reason', 'generate'],
  ['generate', 'end'],
];

const STEPS = [
  { node: 'start',    log: 'invoke → run graph' },
  { node: 'retrieve', log: 'retrieve → 6 docs from vector store' },
  { node: 'reason',   log: 'reason → insufficient context, loop' },
  { node: 'retrieve', log: 'retrieve → 4 more docs' },
  { node: 'reason',   log: 'reason → context OK, proceed' },
  { node: 'generate', log: 'generate → streaming answer…' },
  { node: 'end',      log: 'END → response returned ✓' },
];

export default function LangGraph() {
  const [active, setActive] = useState('start');
  const [logs, setLogs] = useState([]);
  const [running, setRunning] = useState(true);
  const stepRef = useRef(0);
  const reduce = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduce) {
      setActive('end');
      setLogs(STEPS.map((s) => s.log));
      return;
    }
    if (!running) return;
    let alive = true;

    function tick() {
      if (!alive) return;
      const i = stepRef.current % STEPS.length;
      const step = STEPS[i];
      setActive(step.node);
      setLogs((prev) => {
        const next = [...prev, step.log];
        return next.slice(-7);
      });
      stepRef.current = i + 1;
      const delay = step.node === 'end' ? 1600 : 1100;
      timer = setTimeout(tick, delay);
    }
    let timer = setTimeout(tick, 500);
    return () => { alive = false; clearTimeout(timer); };
  }, [running, reduce]);

  const nodeState = (id) => (active === id ? 'on' : 'off');

  return (
    <div className="lg">
      {/* graph */}
      <div className="lg__graph term">
        <div className="term__bar">
          <span className="term__dot term__dot--r" />
          <span className="term__dot term__dot--a" />
          <span className="term__dot term__dot--g" />
          <span className="term__title">agent_graph.py — LangGraph runtime</span>
        </div>

        <svg viewBox="0 0 260 640" className="lg__svg" role="img"
             aria-label="Animated LangGraph agent workflow: start, retrieve, reason, generate, end">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L6,4 L0,8" fill="none" stroke="var(--ink-dim)" strokeWidth="1" />
            </marker>
            <filter id="glow"><feGaussianBlur stdDeviation="2.4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* edges */}
          {EDGES.map(([a, b], i) => {
            const A = NODES[a], B = NODES[b];
            const on = active === b || active === a;
            return (
              <g key={i}>
                <line x1={A.x} y1={A.y + 26} x2={B.x} y2={B.y - 26}
                  stroke={on ? 'var(--grn)' : 'var(--line-2)'} strokeWidth="1.5"
                  markerEnd="url(#arrow)"
                  style={{ transition: 'stroke 0.4s', filter: on ? 'url(#glow)' : 'none' }} />
                {on && !reduce && (
                  <circle r="3.5" fill="var(--grn)" filter="url(#glow)">
                    <animateMotion dur="0.9s" repeatCount="indefinite"
                      path={`M${A.x},${A.y + 26} L${B.x},${B.y - 26}`} />
                  </circle>
                )}
              </g>
            );
          })}

          {/* conditional loop edge reason -> retrieve (curved) */}
          <path d="M 168 330 C 235 300, 235 240, 168 210" fill="none"
            stroke={active === 'retrieve' ? 'var(--amber)' : 'var(--line-2)'} strokeWidth="1.2"
            strokeDasharray="3 3" markerEnd="url(#arrow)"
            style={{ transition: 'stroke 0.4s' }} />
          <text x="245" y="272" fontSize="8" fill="var(--ink-faint)"
            fontFamily="var(--f-mono)" textAnchor="middle"
            transform="rotate(90 245 272)">loop?</text>

          {/* nodes */}
          {Object.entries(NODES).map(([id, n]) => {
            const st = nodeState(id);
            const isIO = n.kind === 'io';
            return (
              <g key={id} className={`lg__node lg__node--${st}`}
                 style={{ transformBox: 'fill-box' }}>
                <rect x={n.x - 62} y={n.y - 26} width="124" height="52"
                  rx={isIO ? 26 : 6}
                  fill={st === 'on' ? 'var(--bg-2)' : 'var(--bg-1)'}
                  stroke={st === 'on' ? 'var(--grn)' : 'var(--line-2)'}
                  strokeWidth={st === 'on' ? 2 : 1}
                  style={{ transition: 'all 0.35s', filter: st === 'on' ? 'url(#glow)' : 'none' }} />
                <text x={n.x} y={n.sub ? n.y - 3 : n.y + 4} textAnchor="middle"
                  fontFamily="var(--f-mono)" fontSize="12" fontWeight="600"
                  fill={st === 'on' ? 'var(--grn)' : 'var(--ink)'}
                  style={{ transition: 'fill 0.35s' }}>{n.label}</text>
                {n.sub && (
                  <text x={n.x} y={n.y + 12} textAnchor="middle"
                    fontFamily="var(--f-mono)" fontSize="8"
                    fill="var(--ink-faint)">{n.sub}</text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* side console */}
      <div className="lg__side">
        <div className="lg__console term">
          <div className="term__bar">
            <span className="term__dot term__dot--g" />
            <span className="term__title">stream.log</span>
            <button className="lg__replay" onClick={() => { stepRef.current = 0; setLogs([]); setRunning(false); setTimeout(() => setRunning(true), 60); }}>
              ↻ replay
            </button>
          </div>
          <div className="lg__logs">
            {logs.map((l, i) => (
              <p key={i} className="lg__log" style={{ opacity: 0.4 + (i / logs.length) * 0.6 }}>
                <span className="grn">$</span> {l}
              </p>
            ))}
            {!reduce && <p className="lg__log lg__log--live"><span className="grn">$</span> <span className="caret" /></p>}
          </div>
        </div>

        <div className="lg__note">
          <p className="label">// WHAT YOU'RE WATCHING</p>
          <p className="lg__note-txt">
            A live agent graph. The request flows through
            <span className="grn"> retrieve → reason → generate</span>, loops back when
            context is thin, and returns once the answer holds. This is how I wire
            AI systems — as inspectable state machines, not black boxes.
          </p>
        </div>
      </div>
    </div>
  );
}
