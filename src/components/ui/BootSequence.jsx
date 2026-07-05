import { useEffect, useState, useRef } from 'react';

const LINES = [
  '$ boot --system elemide.os',
  'loading kernel ................ ok',
  'mounting /frontend ............ ok',
  'mounting /ai_engineering ...... ok',
  'starting langgraph runtime .... ok',
  'establishing uplink ........... ok',
  'system ready.',
];

/** BootSequence — a terminal cold-boot. Types lines, then clears. */
export default function BootSequence({ onDone }) {
  const [lines, setLines] = useState([]);
  const [lifting, setLifting] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { const t = setTimeout(onDone, 250); return () => clearTimeout(t); }

    let i = 0;
    const timer = setInterval(() => {
      setLines((v) => [...v, LINES[i]]);
      i += 1;
      if (i >= LINES.length) clearInterval(timer);
    }, 230);

    const finish = setTimeout(() => {
      setLifting(true);
      setTimeout(() => { if (!done.current) { done.current = true; onDone(); } }, 650);
    }, 2050);

    return () => { clearInterval(timer); clearTimeout(finish); };
  }, [onDone]);

  return (
    <div className={`boot ${lifting ? 'boot--out' : ''}`} role="status" aria-label="Booting">
      <div className="boot__scr">
        {lines.map((l, i) => (
          <p key={i} className="boot__line">
            {l}{i === lines.length - 1 && <span className="caret" />}
          </p>
        ))}
      </div>
    </div>
  );
}
