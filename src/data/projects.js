import rubriq from "../images/Rubriq.webp";
import sqleval from "../images/sqleval.png";
import applyai from "../images/Applyai.webp";
import reachio from "../images/reachio.png";
import clausewise from "../images/Clausewise.png";
import sheetwise from "../images/Sheetwise.png";
import payflow from "../images/Payflow.png";


export const projects = [
  {
    id: "p01",
    title: "Rubriq",
    desc: "Scores an AI answer against a rubric. An LLM judge gives each criterion a score, a short reason and quotes; code checks that each quote is really in the answer and handles rules such as word limits. A person can override any score.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Groq API", "LLM Evals"],
    github: "https://github.com/elemidedaniel/rubriq",
    demo: "https://rubriq-blue.vercel.app/",
    image: rubriq,
  },
  {
    id: "p02",
    title: "SQLEval",
    desc: "An evaluation harness for Text-to-SQL. It runs model-generated SQL against a database, compares the results with the expected answer, sorts every failure into a named category, and tracks accuracy, cost and latency across models and prompt versions.",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "SQLite", "LLM Evals"],
    github: "https://github.com/elemidedaniel/sqleval",
    demo: "https://sqleval.vercel.app/",
    image: sqleval,
  },
  {
    id: "p03",
    title: "PayFlow",
    desc: "Cash-flow management for small businesses, with offline transaction entry that avoids duplicates, Paystack payments, and AI-assisted reminders that need approval before anything is done.",
    stack: ["Python", "FastAPI", "JavaScript", "SQLAlchemy", "Paystack", "Groq API"],
    github: "https://github.com/elemidedaniel/payflow",
    demo: "https://payflow-one-beryl.vercel.app/",
    image: payflow,
  },
  {
    id: "p04",
    title: "ClauseWise",
    desc: "An AI contract review tool that pulls out clauses with an LLM and checks each quoted clause against the document's text, so you can see that the wording really is there.",
    stack: ["Python", "FastAPI", "LLMs", "Groq API"],
    github: "https://github.com/elemidedaniel/clausewise",
    demo: "https://clausewise-iota.vercel.app/",
    image: clausewise,
  },
  {
    id: "p05",
    title: "SheetWise",
    desc: "Ask questions about a spreadsheet in plain English. The LLM turns each question into a structured operation, Pandas does the calculation, and the numbers in the explanation are checked against the result.",
    stack: ["Python", "FastAPI", "React", "Pandas", "PostgreSQL", "Supabase"],
    github: "https://github.com/elemidedaniel/SheetWise",
    demo: "https://sheetwise-bice.vercel.app/",
    image: sheetwise,
  },
  {
    id: "p06",
    title: "Reachio",
    desc: "Built and optimized a business platform with responsive interfaces, API integrations, and structured data workflows to improve user experience and application performance.",
    stack: ["React", "Next.js", "TypeScript", "REST API"],
    github: "https://github.com/elemidedaniel/reachio-client",
    demo: "https://reachio-client.vercel.app/",
    image: reachio,
  },
  {
    id: "p07",
    title: "ApplyAI",
    desc: "An AI job application assistant used by 50+ people in two months. It scores a resume against a job description, finds missing keywords, tailors the resume, drafts cover letters and prepares interview questions.",
    stack: ["React", "Vite", "JavaScript", "Groq API", "Vercel"],
    github: "https://github.com/elemidedaniel/ApplyAi",
    demo: "https://apply-ai-rouge-six.vercel.app/",
    image: applyai,
  },
];