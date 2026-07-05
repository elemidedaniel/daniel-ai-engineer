import { useEffect, useRef } from 'react';

/**
 * DataRain — a restrained matrix stream. Sparse falling glyphs,
 * low opacity, so it reads as atmosphere not noise. Pauses on
 * reduced-motion.
 */
export default function DataRain({ density = 0.5 }) {
  const ref = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, cols, drops, raf, glyphSize = 14;
    const chars = '01<>{}[]()=+*/$#01λΣΔ→←';

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(w / glyphSize);
      drops = Array(cols).fill(0).map(() => Math.random() * -h);
    }

    function grn() {
      return getComputedStyle(document.body).getPropertyValue('--grn').trim() || '#39ff88';
    }

    let frame = 0;
    function draw() {
      frame++;
      // fade trail
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--bg').trim() || '#05070a';
      ctx.globalAlpha = 0.09;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      ctx.font = `${glyphSize}px 'JetBrains Mono', monospace`;
      const color = grn();
      for (let i = 0; i < cols; i++) {
        if (Math.random() > density) continue;
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const x = i * glyphSize;
        const y = drops[i];
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.10 + Math.random() * 0.10;
        ctx.fillText(ch, x, y);
        ctx.globalAlpha = 1;
        drops[i] += glyphSize;
        if (drops[i] > h && Math.random() > 0.975) drops[i] = Math.random() * -60;
      }
      raf = requestAnimationFrame(() => setTimeout(draw, 55));
    }

    build();
    draw();
    window.addEventListener('resize', build);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', build); };
  }, [density]);

  return <canvas ref={ref} className="datarain" aria-hidden="true" style={{ width: '100%', height: '100%' }} />;
}
