export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  startMonth: string;
  endMonth: string;
  ongoing: boolean;
  bullets: string[];
}

export const experienceData: Experience[] = [
  {
    id: "1",
    period: "2025-2026",
    company: "Amibba Systems Pvt. Ltd.",
    role: "AI/ML Intern",
    startMonth: "Dec 2025",
    endMonth: "Mar 2026",
    ongoing: false,
    bullets: [
      "Worked on AI/ML projects involving data preprocessing, model training, and evaluation.",
      "Contributed to real-world deployment of machine learning models.",
      "Collaborated with the team on data cleaning, feature engineering, and model optimization."
    ]
  },
  {
    id: "2",
    period: "Present",
    company: "Freelance",
    role: "Web & AI Developer",
    startMonth: "2024",
    endMonth: "Present",
    ongoing: true,
    bullets: [
      "Built responsive websites and intelligent AI assistants for clients.",
      "Helped clients enhance their digital presence and automate user interactions.",
      "Delivered end-to-end web and AI solutions, from design to deployment.",
      "Built a full-stack digital marketing website for Aura Creations (React, Tailwind CSS, Node.js)."
    ]
  }
];
