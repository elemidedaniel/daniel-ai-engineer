import medicare from "../images/medicare.png";
import reachio from "../images/reachio.png";
import signallens from "../images/signallens.png";
import thex from "../images/thex.png";
import applyai from "../images/applyai.png";
import assitant from "../images/ai-assitant.jpg";
import sqleval from "../images/sqleval.png";


export const projects = [
  {
  id: "p01",
  title: "SQLEval",
  desc: "A production-ready AI evaluation platform for benchmarking Text-to-SQL models. It executes LLM-generated SQL against real databases, evaluates correctness, tracks latency and cost, analyzes failure modes, and visualizes results through an interactive dashboard for side-by-side model comparison.",
  stack: ["React", "FastAPI", "Python", "SQLite", "LLMs"],
  github: "https://github.com/elemidedaniel/sqleval",
  demo: "https://sqleval.vercel.app/",
  image: sqleval,
},
  {
    id: "p02",
    title: "ApplyAI",
    desc: "An AI-powered resume optimization platform that analyzes job descriptions and helps tailor resumes for ATS compatibility. Built with modern AI workflows, prompt engineering, and a responsive frontend.",
    stack: ["React", "Next.js", "Python", "LLMs", "OpenAI API"],
    github: "https://github.com/elemidedaniel/ApplyAi",
    demo: "https://apply-ai-rouge-six.vercel.app/",
    image: applyai,
  },
    {
    id: "p03",
    title: "Reachio",
    desc: "Built and optimized a business platform with responsive interfaces, API integrations, and structured data workflows to improve user experience and application performance.",
    stack: ["React", "Next.js", "TypeScript", "REST API"],
    github: "https://github.com/elemidedaniel/reachio-client",
    demo: "https://reachio-client.vercel.app/",
    image: reachio,
  },
    {
    id: "p04",
    title: "Medicare",
    desc: "Developed a modern healthcare platform focused on accessibility, responsive design, and intuitive user experience while integrating scalable frontend architecture and reusable components.",
    stack: ["Next.js", "React", "Tailwind CSS", "Frontend"],
    github: "https://github.com/elemidedaniel/medicare",
    demo: "https://medicare-two-chi.vercel.app/",
    image: medicare,
  },
  {
    id: "p05",
    title: "AI Doc Assistant",
    desc: "Built an intelligent document assistant using Retrieval-Augmented Generation (RAG), semantic search, embeddings, and vector databases to answer questions from uploaded documents with contextual accuracy.",
    stack: ["Python", "FastAPI", "LangChain", "RAG", "ChromaDB"],
    github: "https://github.com/elemidedaniel/ai-doc-assistant",
    image: assitant,
  },

  {
    id: "p06",
    title: "SignalLens",
    desc: "Developed an AI-driven analytics platform that processes structured data, generates actionable insights, and presents results through interactive dashboards and visualizations.",
    stack: ["Python", "AI", "Data Analysis", "React"],
    github: "https://github.com/elemidedaniel/signallens",
    demo: "https://signallens-virid.vercel.app/dashboard",
    image: signallens,
  },
{
  id: "p07",
  title: "TheX",
  desc: "Built a modern React component library featuring reusable, accessible, and animated UI components. Designed with TypeScript, motion-first interactions, responsive design, and comprehensive documentation to help developers build beautiful interfaces faster.",
  stack: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "UI Library"
  ],
  github: "https://github.com/elemidedaniel/thex",
  demo: "https://thex-three.vercel.app/",
  image: thex,
},
];