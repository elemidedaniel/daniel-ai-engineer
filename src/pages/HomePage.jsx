import DataRain from '../components/ui/DataRain.jsx';
import LangGraph from '../components/ui/LangGraph.jsx';
import ContactSection from '../components/ui/ContactSection.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import useTypewriter from '../hooks/useTypewriter.js';

export default function HomePage({ onNavigate }) {
  const role = useTypewriter('frontend + ai engineer', { speed: 55, delay: 700 });

  return (
    <div className="home">
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero__rain"><DataRain density={0.45} /></div>
        <div className="shell hero__inner">
          <p className="hero__eyebrow read">
            <span className="grn">$</span> whoami
          </p>

          <h1 className="hero__name disp d-mega">
            <span className="hero__name-line">ELEMIDE</span>
            <span className="hero__name-line hero__name-line--2">DANIEL<span className="hero__block" /></span>
          </h1>

          <p className="hero__role">
            <span className="grn">&gt;</span> {role.out}
            {!role.done && <span className="caret" />}
          </p>

          <p className="hero__blurb">
            I build interfaces for intelligent systems — production React on the
            front, LangGraph agents and model-serving on the back. I treat AI as
            inspectable machinery, not magic.
          </p>

          <div className="hero__cta">
            <button className="btn btn--solid" onClick={() => onNavigate('work')}>view work ↗</button>
            <button className="btn btn--ghost" onClick={() => onNavigate('about')}>./about</button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat"><span className="disp hero__stat-n">15+</span><span className="read">stack tools</span></div>
            <div className="hero__stat"><span className="disp hero__stat-n">30+</span><span className="read">shipped builds</span></div>
            <div className="hero__stat"><span className="disp hero__stat-n grn">∞</span><span className="read">commits & counting</span></div>
          </div>
        </div>
        <div className="hero__scroll read">scroll ↓</div>
      </section>

      {/* ---------- LANGGRAPH SIGNATURE ---------- */}
      <section className="section shell lgwrap">
        <Reveal>
          <p className="label prompt">signature system</p>
          <h2 className="disp d-lg lgwrap__title">
            how a request<br/>moves through <span className="grn">the graph.</span>
          </h2>
          <p className="lgwrap__sub">
            Not a diagram — a running one. This is the shape of the agent
            workflows I build: retrieval, reasoning, generation, and the
            conditional loops that make them reliable.
          </p>
        </Reveal>
        <Reveal delay={120}><LangGraph /></Reveal>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section className="section shell caps">
        <Reveal><p className="label prompt">core modules</p></Reveal>
        <div className="caps__list">
          {[
            { n: '01', t: 'Frontend Systems', d: 'Scalable React architectures. Responsive, accessible, fast — because the last mile is the product.', tags: ['React', 'Zustand', 'TanStack', 'TypeScript'] },
            { n: '02', t: 'AI Engineering', d: 'LangGraph agents, RAG pipelines, vision inference. Wired into real products with observable state.', tags: ['PyTorch', 'LangChain', 'RAG', 'OpenCV'] },
            { n: '03', t: 'Backend & APIs', d: 'Typed FastAPI services with auth, migrations, and the boring reliability that keeps systems up.', tags: ['FastAPI', 'PostgreSQL', 'Docker', 'JWT'] },
          ].map((c, i) => (
            <Reveal as="article" key={c.n} className="caprow" delay={i * 80}>
              <span className="caprow__n disp">{c.n}</span>
              <div className="caprow__main">
                <h3 className="caprow__t disp">{c.t}</h3>
                <p className="caprow__d">{c.d}</p>
                <div className="caprow__tags">{c.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
