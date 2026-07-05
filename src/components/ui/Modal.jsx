import { useEffect, useRef } from 'react';

/** Modal — a terminal window. Titlebar dots, escape/trap/scroll-lock. */
export default function Modal({ onClose, label, children, size = 'md' }) {
  const panelRef = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'Tab') {
        const f = panelRef.current?.querySelectorAll('button,[href],input,textarea,select,[tabindex]:not([tabindex="-1"])');
        if (!f || !f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    setTimeout(() => panelRef.current?.querySelector('input,button,textarea,[href]')?.focus(), 60);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`modal__win term modal__win--${size}`} ref={panelRef} role="dialog" aria-modal="true" aria-label={label}>
        <div className="term__bar">
          <button className="term__dot term__dot--r modal__x" onClick={onClose} aria-label="Close" />
          <span className="term__dot term__dot--a" />
          <span className="term__dot term__dot--g" />
          <span className="term__title">{label}</span>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
