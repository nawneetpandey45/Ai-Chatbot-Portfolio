export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: string[];
  color: string;
}

export const skillsData: SkillCategory[] = [
  {
    title: "Languages",
    description: "Core programming languages used for problem solving and system building.",
    icon: "Code",
    skills: ["C", "Python", "JavaScript", "TypeScript"],
    color: "bg-indigo-50 border-indigo-100 text-indigo-700"
  },
  {
    title: "Web Development",
    description: "Building responsive, secure, full-stack web applications and APIs.",
    icon: "Server",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS", "shadcn/ui", "REST APIs", "JWT Authentication", "PWA"],
    color: "bg-sky-50 border-sky-100 text-sky-700"
  },
  {
    title: "Databases",
    description: "Designing schemas and managing relational, document and vector data.",
    icon: "Database",
    skills: ["PostgreSQL", "Drizzle ORM", "MySQL", "MongoDB", "pgvector"],
    color: "bg-amber-50 border-amber-100 text-amber-700"
  },
  {
    title: "Machine Learning & Data Analytics",
    description: "Cleaning, analyzing, modeling, and visualizing data to generate insights.",
    icon: "Brain",
    skills: ["Microsoft Excel", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Data Cleaning", "Data Preprocessing", "Feature Engineering", "Model Training & Evaluation", "Model Optimization", "Model Deployment", "Linear Regression", "Deep Learning", "OpenCV", "Power BI"],
    color: "bg-violet-50 border-violet-100 text-violet-700"
  },
  {
    title: "AI & LLM",
    description: "Working with modern AI systems, language models, and perception tasks.",
    icon: "Workflow",
    skills: ["Prompt Engineering", "Large Language Models (LLMs)", "Generative AI", "Structured LLM Output", "Embeddings & Vector Search", "Speech Recognition", "Rule-Based NLP", "Computer Vision", "Demand Prediction"],
    color: "bg-emerald-50 border-emerald-100 text-emerald-700"
  },
  {
    title: "Tools & AI Assistants",
    description: "Development tools and AI assistants used daily for building and shipping projects.",
    icon: "Tool",
    skills: ["VS Code", "Git", "GitHub", "Google Colab", "Razorpay Integration", "Vitest", "ChatGPT", "Google Gemini", "Claude AI", "GitHub Copilot"],
    color: "bg-rose-50 border-rose-100 text-rose-700"
  }
];
