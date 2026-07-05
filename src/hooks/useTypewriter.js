import { useState, useEffect } from 'react';

/**
 * useTypewriter — types `text` out at `speed` ms/char after `delay`.
 * Reduced-motion returns the full string immediately.
 */
export default function useTypewriter(text, { speed = 45, delay = 0, start = true } = {}) {
  const [out, setOut] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !start) { setOut(text); setDone(true); return; }
    setOut(''); setDone(false);
    let i = 0;
    let t;
    const startTimer = setTimeout(function step() {
      i += 1;
      setOut(text.slice(0, i));
      if (i < text.length) t = setTimeout(step, speed);
      else setDone(true);
    }, delay);
    return () => { clearTimeout(startTimer); clearTimeout(t); };
  }, [text, speed, delay, start]);

  return { out, done };
}
