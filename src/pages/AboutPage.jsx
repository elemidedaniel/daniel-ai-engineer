import Reveal from '../components/ui/Reveal.jsx';
import Githubstats from '../components/ui/Githubstats.jsx';

const STACK = {
  Languages: ['Python', 'JavaScript', 'TypeScript', 'SQL'],

  Frontend: [
    'React',
    'Next.js',
    'Tailwind CSS',
    'Redux',
    'HTML',
    'CSS',
    'responsive design', 
    'accessibility', 
    'design systems', 
    'UI polish'
  ],

  Backend: [
    'FastAPI',
    'REST APIs',
    'JSON',
    'Pydantic',
  ],

  AI: [
    'OpenAI',
    'Claude',
    'Gemini',
    'LangChain',
    'RAG',
    'Prompt Engineering',
    'AI Agents',
    'Context Engineering',
    'Semantic Search',
    'ChromaDB',
    'Vector Databases',
  ],

  Data: [
    'NumPy',
    'Pandas',
    'PostgreSQL',
  ],

  DevOps: [
    'Docker',
    'Git',
    'GitHub',
    'AWS',
    'Vercel',
  ],

  Tools: [
    'VS Code',
    'Postman',
    'Cursor',
    'GitHub Copilot',
    'Figma',
  ],
};

const TIMELINE = [
  {
    yr: 'Now',
    t: 'Frontend + AI Engineer',
    d: 'Building AI-powered products with LLMs, RAG, agentic workflows, and modern frontend experiences that make complex systems feel simple.'
  },
  {
    yr: '2025',
    t: 'AI Product Development',
    d: 'Shifted from frontend into AI engineering—building production-ready AI applications, experimenting with retrieval systems, prompt engineering, and intelligent workflows.'
  },
  {
    yr: '2024',
    t: 'Frontend Developer',
    d: 'Designed and shipped responsive React and Next.js applications, focusing on performance, scalability, and user experience across real-world products.'
  },
  {
    yr: '2023',
    t: 'Learning & Building',
    d: 'Started my software engineering journey, mastering JavaScript, React, and modern web development while consistently building projects and sharpening my engineering fundamentals.'
  },
];

export default function AboutPage() {
  return (
    <div className="about">
      <header className="section shell about__hero">
        <Reveal><p className="label prompt">cat about.md</p></Reveal>
        <Reveal as="h1" className="disp d-xl about__title" delay={60}>
          I make machines<br/>that <span className="serif grn">think</span> — and<br/>interfaces that <span className="serif grn">feel</span>.
        </Reveal>
        <Reveal as="p" className="about__lede" delay={140}>
          I'm Elemide Daniel, a frontend + AI engineer. I care about the seam
          where models meet people: the streaming UI, the sub-second response,
          the moment raw capability becomes something a person can actually use.
        </Reveal>
      </header>

      <section className="section shell about__body">
        <Reveal className="about__spec term">
          <div className="term__bar">
            <span className="term__dot term__dot--g" /><span className="term__title">profile.json</span>
          </div>
          <div className="about__spec-body">
            <p><span className="read">focus</span> <span className="grn">AI · Frontend</span></p>
            <p><span className="read">core</span> Python · React · PyTorch</p>
            <p><span className="read">handle</span> @elemidedaniel</p>
            <p><span className="read">state</span> <span className="grn">● open to work</span></p>
          </div>
        </Reveal>

        <ol className="tl">
          {TIMELINE.map((e, i) => (
            <Reveal as="li" key={i} className="tl__row" delay={i * 80}>
              <span className="tl__yr disp grn">{e.yr}</span>
              <div className="tl__c">
                <h3 className="tl__t disp">{e.t}</h3>
                <p className="tl__d">{e.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section shell pg">
        <Reveal><p className="label prompt">ls ~/stack</p>
          <h2 className="disp d-lg pg__title">the toolbox.</h2></Reveal>
        <div className="pg__grid">
          {Object.entries(STACK).map(([g, items], gi) => (
            <Reveal key={g} className="pg__group" delay={gi * 50}>
              <p className="pg__gtitle label grn">{g}</p>
              <div className="pg__tags">{items.map((it) => <span key={it} className="chip">{it}</span>)}</div>
            </Reveal>
          ))}
        </div>
        <Githubstats />
      </section>
      
    </div>
  );
}
