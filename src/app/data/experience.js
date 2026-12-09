export const experienceList = [
  {
    when: "May 2026 - Present",
    current: true,
    company: "GetSolar",
    logo: "/images/schools/getsolar.svg",
    logoBackground: "#3657DA",
    role: "AI Engineer",
    location: "Singapore · Onsite",
    description: "A solar energy company developing AI-powered tools to streamline customer interactions and internal operations.",
    // Each highlight has a short bold lead-in plus the detail.
    bullets: [
      {
        lead: "RAG knowledge engine",
        text: "Contributed to the ideation and architecture of a customer-facing AI platform's core RAG knowledge engine, building knowledge ingestion, reranking, and quality-control layers; benchmarked chunking and retrieval strategies using Recall@K, MRR, and rank-distribution metrics to inform design trade-offs.",
      },
      {
        lead: "Agent evaluation",
        text: "Evaluated agent workflows using eval results to tune prompts and improve tool use, response quality, and guardrails.",
      },
      {
        lead: "Security agent",
        text: "Built a scheduled security agent to scan codebases, dependencies, and cloud infrastructure for vulnerabilities using OSV and web search, generating reports to identify and address security risks before they can be exploited.",
      },
      {
        lead: "Teamwork & testing",
        text: "Collaborated with cross-functional teams to translate business requirements into AI agent capabilities and built test coverage across agent logic, tools, prompts, and workflows to improve production reliability.",
      },
    ],
    skills: ["Python", "LLMs", "RAG", "pgvector", "PostgreSQL", "Redis", "LangGraph/LangChain", "Docker", "GCP", "FastAPI"],
  },
];
