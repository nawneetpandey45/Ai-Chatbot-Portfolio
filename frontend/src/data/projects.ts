export interface Project {
  id: string;
  category: string;
  title: string;
  thumbnail: string;
  fallbackThumbnail?: string;
  description: string;
  technologies: string[];
  links: { label: string; url: string }[];
  screenshots: string[];
  fallbackScreenshots?: string[];
}

const githubProfile = "https://github.com/nawneetpandey45";

export const projectsData: Project[] = [
  {
    id: "7",
    category: "Full-Stack Platform · Featured",
    title: "Sportara - Multi-Role Sports Platform",
    thumbnail: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=900&auto=format&fit=crop",
    description: "A production-grade sports ecosystem for 6 roles (player, coach, scout, academy, sponsor, admin) with 25+ features, 175 API routes and ~85 database tables. Covers tournaments with auto-fixtures and live scoring, recruitment, ground and equipment booking, Razorpay payments, sponsorship marketplace, player analytics with PDF sports resume, and dual-OTP (email + SMS) authentication with JWT sessions and role-based access. Bilingual (English/Hindi), installable as a PWA. In progress: AI layer with LLM scouting-report drafts and pgvector similar-player search.",
    technologies: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "Razorpay", "JWT", "PWA", "Vitest"],
    links: [
      { label: "GitHub", url: githubProfile }
    ],
    screenshots: []
  },
  {
    id: "1",
    category: "Full-Stack Web",
    title: "OPJU Event Website",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=900&auto=format&fit=crop",
    description: "A responsive event website built and deployed for OPJU's Technorollix 2025 fest, featuring a modern, dynamic UI to showcase event details and schedules. Built on the Next.js App Router with TypeScript, Tailwind CSS and shadcn/ui components, with a modular structure (shared components, validators) and a user authentication flow (signup, login/logout, protected routes via middleware, MongoDB, NodeMailer welcome emails).",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "MongoDB", "NodeMailer"],
    links: [
      { label: "GitHub", url: "https://github.com/nawneetpandey45/Technorollix2025" }
    ],
    screenshots: []
  },
  {
    id: "2",
    category: "AI / Voice Tech",
    title: "Jarvish - AI Khata Book",
    thumbnail: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=900&auto=format&fit=crop",
    description: "A voice, face and AI powered smart khata (ledger) system for local shopkeepers. Billing works with natural Hindi + English voice commands (e.g. \"2 maggi aur aadha kilo sugar 30 diya\"), customers are identified by face recognition, and dues (udhaar) are calculated automatically. An ML model (Linear Regression on past transactions) predicts future demand, an AI memory learns each customer's buying patterns, and WhatsApp reminders go out to defaulters. Offline-first with SQLite and automatic cloud sync every 2 minutes, plus stock management, daily Excel export and customer QR codes.",
    technologies: ["Python", "Speech Recognition", "OpenCV", "Face Recognition", "Scikit-learn", "SQLite", "NLP"],
    links: [
      { label: "GitHub", url: "https://github.com/nawneetpandey45/jarvish-khatabook-with-ai-ml" }
    ],
    screenshots: []
  },
  {
    id: "3",
    category: "Computer Vision",
    title: "AI Micro Expression Analyzer",
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=900&auto=format&fit=crop",
    description: "An AI-based system that analyzes facial micro-expressions for real-time emotion and stress detection using computer vision and deep learning.",
    technologies: ["Python", "Computer Vision", "Deep Learning"],
    links: [
      { label: "GitHub", url: "https://github.com/nawneetpandey45/AI-MicroExpression-Analyzer" }
    ],
    screenshots: []
  },
  {
    id: "4",
    category: "AI / Healthcare",
    title: "AI Doctor",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=900&auto=format&fit=crop",
    description: "An AI-based health assistance system that analyzes user symptoms using ML/NLP logic to provide preliminary medical suggestions.",
    technologies: ["Python", "Machine Learning", "NLP"],
    links: [
      { label: "GitHub", url: githubProfile }
    ],
    screenshots: []
  },
  {
    id: "5",
    category: "Web Application",
    title: "E-Commerce Website",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=900&auto=format&fit=crop",
    description: "A simple, clean e-commerce website built from scratch to demonstrate core front-end fundamentals and product browsing flows.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "GitHub", url: githubProfile }
    ],
    screenshots: []
  },
  {
    id: "6",
    category: "Web Application",
    title: "Aura Creations - Digital Marketing Website",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    description: "A modern, responsive digital marketing agency website delivered as a freelance project, with a premium interface, smooth user experience and a Node.js backend.",
    technologies: ["React.js", "Tailwind CSS", "Node.js"],
    links: [
      { label: "GitHub", url: githubProfile }
    ],
    screenshots: []
  }
];
