import { useEffect, useRef, useState } from 'react';

/**
 * Reveal — decode-in on scroll, but FAIL-SAFE.
 * Content must never stay stuck invisible. Strategy:
 *  1. If reduced-motion → show immediately.
 *  2. Observe with threshold 0 (any pixel visible triggers).
 *  3. On mount, if the element is already at/above the viewport, show now.
 *  4. Fallback timer guarantees visibility even if the observer never fires.
 */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(true); return; }

    const el = ref.current;
    if (!el) { setShown(true); return; }

    // If already within (or above) the viewport on mount, reveal right away.
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.92) {
      setShown(true);
      return;
    }

    let done = false;
    const reveal = () => { if (!done) { done = true; setShown(true); io.disconnect(); clearTimeout(fallback); } };

    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) reveal(); },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);

    // Safety net: no matter what, show after 1.2s so nothing can stay blank.
    const fallback = setTimeout(reveal, 1200);

    return () => { io.disconnect(); clearTimeout(fallback); };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'reveal--in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
