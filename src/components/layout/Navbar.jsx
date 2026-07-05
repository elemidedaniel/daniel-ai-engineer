import { useState, useEffect } from 'react';

const LINKS = [
  { id: 'home',  label: 'home',  cmd: '~' },
  { id: 'about', label: 'about', cmd: '~/about' },
  { id: 'blog',  label: 'blog',  cmd: '~/blog' },
  { id: 'work',  label: 'work',  cmd: '~/work' },
];

/**
 * Navbar — a terminal command bar. Shows the current path as a
 * prompt; links are commands. Site-wide theme switch as a toggle.
 * Mobile: collapses to a full-screen command menu.
 */
export default function Navbar({ page, onNavigate, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const current = LINKS.find((l) => l.id === page) || LINKS[0];

  return (
    <>
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} aria-label="Primary">
        <button className="nav__brand" onClick={() => onNavigate('home')}>
          <span className="nav__prompt grn">elemidedaniel4@gmail.com</span>
          <span className="nav__sep">:</span>
          <span className="nav__path">{current.cmd}</span>
          <span className="nav__cursor">$</span>
        </button>

        <div className="nav__right">
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  className={`nav__link ${page === l.id ? 'nav__link--active' : ''}`}
                  onClick={() => onNavigate(l.id)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <button className="nav__theme" onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <span className="nav__theme-icon">{theme === 'dark' ? '◐' : '◑'}</span>
            <span className="nav__theme-txt">{theme === 'dark' ? 'DARK' : 'LIGHT'}</span>
          </button>

          <button className="nav__menu" onClick={() => setOpen(true)} aria-label="Open menu">
            <span>[</span>MENU<span>]</span>
          </button>
        </div>
      </nav>

      {/* mobile command menu */}
      <div className={`navmenu ${open ? 'navmenu--open' : ''}`} aria-hidden={!open}>
        <div className="navmenu__top">
          <span className="grn">elemide@daniel:~$</span>
          <button className="navmenu__close" onClick={() => setOpen(false)} aria-label="Close menu">[ esc ]</button>
        </div>
        <ul className="navmenu__list">
          {LINKS.map((l, i) => (
            <li key={l.id}>
              <button className={`navmenu__item ${page === l.id ? 'navmenu__item--active' : ''}`}
                onClick={() => { onNavigate(l.id); setOpen(false); }}>
                <span className="navmenu__idx read">0{i + 1}</span>
                <span className="disp">{l.label}</span>
                <span className="navmenu__arrow grn">→</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="navmenu__foot">
          <button className="nav__theme" onClick={onToggleTheme}>
            <span className="nav__theme-icon">{theme === 'dark' ? '◐' : '◑'}</span>
            <span>{theme === 'dark' ? 'DARK MODE' : 'LIGHT MODE'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
