import { useState } from 'react';
import { posts } from '../data/posts.js';
import Reveal from '../components/ui/Reveal.jsx';
import PostModal from '../components/ui/PostModal.jsx';

export default function BlogPage() {
  const [active, setActive] = useState(null);
  return (
    <div className="blog">
      <header className="section shell blog__hero">
        <Reveal><p className="label prompt">ls ~/logs</p></Reveal>
        <Reveal as="h1" className="disp d-xl" delay={60}>THE LOG<span className="grn">_</span></Reveal>
        <Reveal as="p" className="blog__lede" delay={130}>
          Field notes from building AI products and the interfaces around them.
          Written the way I'd explain it to another engineer at 2am.
        </Reveal>
      </header>

      <section className="shell blog__list">
        {posts.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <button className="logrow" onClick={() => setActive(p)} aria-label={`Open ${p.title}`}>
              <span className="logrow__no disp">{p.idx}</span>
              <div className="logrow__main">
                <div className="logrow__top">
                  <span className="read">{p.date}</span>
                  <span className="read">{p.read}</span>
                </div>
                <h2 className="logrow__t disp">{p.title}</h2>
                <p className="logrow__e">{p.excerpt}</p>
                <div className="logrow__tags">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
              <span className="logrow__go grn">cat →</span>
            </button>
          </Reveal>
        ))}
      </section>

      {active && <PostModal post={active} onClose={() => setActive(null)} />}
    </div>
  );
}
