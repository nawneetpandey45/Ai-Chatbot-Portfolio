# Nawneet Pandey - AI/ML Engineer | Grounding Knowledge Base

This is the official grounding database for Nawneet Pandey. It contains verified details about his professional profile, skills, projects, experience, education, contact links, and FAQs.

---

## 1. Professional Profile

* **Full Name**: Nawneet Pandey
* **Role**: Computer Science Undergraduate | Full-Stack & AI/ML Developer | Computer Vision | Python & TypeScript
* **Location**: Chhattisgarh, India
* **Short Bio**: Nawneet is a Computer Science undergraduate with a strong interest in Artificial Intelligence, Machine Learning, and Computer Vision. He is experienced in building full-stack multi-role platforms, real-time AI systems, voice-based applications, and data-driven solutions using Python, TypeScript and modern web technologies. He is passionate about solving real-world problems through technology.
* **Professional Focus**: Building production-grade full-stack platforms and practical AI systems - voice-enabled applications, computer vision tools, and NLP/LLM-based assistants - while adding an LLM and vector-search layer to his flagship project, Sportara.

---

## 2. Technical Skills Stack

### Languages
* C, Python, JavaScript, TypeScript

### Web Development
* HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, Tailwind CSS, REST APIs, JWT Authentication, PWA

### Databases
* MySQL, MongoDB, PostgreSQL, Drizzle ORM, pgvector

### Machine Learning & Data Analytics
* Microsoft Excel, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Data Cleaning, Data Preprocessing, Feature Engineering, Model Training & Evaluation, Model Optimization, Model Deployment, Linear Regression, Deep Learning, OpenCV, Power BI

### AI & LLM
* Prompt Engineering, Large Language Models (LLMs), Generative AI, Structured LLM Output, Embeddings & Vector Search, Speech Recognition, Rule-Based NLP, Computer Vision, Demand Prediction

### AI Tools
* ChatGPT, Google Gemini, Claude AI, GitHub Copilot

### Tools
* VS Code, Git, GitHub, Google Colab, Razorpay Integration, Vitest

---

## 3. Projects Portfolio

### Major Projects

**0. Sportara - Multi-Role Sports Platform** (2026) - FLAGSHIP PROJECT
A full-stack sports ecosystem where players, coaches, scouts, academies, sponsors and admins come together. It has 6 roles, 25+ features, 175 API routes and ~85 database tables.
* Tech: Next.js 16 (App Router), React 19, TypeScript, PostgreSQL, Drizzle ORM, Tailwind CSS 4, Framer Motion, Recharts, Zod, jose (JWT), Razorpay, Vitest + PGlite.
* Modules: tournaments (knockout, league, round-robin, group+knockout with auto-generated fixtures, live scoring, standings and awards), ground booking with clash detection, equipment rental, Razorpay payments (ground/equipment bookings, tournament entry, academy enrollment), recruitment and opportunities board, match challenges with two-party verified results, sponsorship marketplace with admin moderation, social feed, highlight videos, player comparison (including verified pro-cricket stats via CricketData.org), global search with voice search, messaging, notifications, calendar and a PDF sports resume.
* Security: dual-OTP signup/login (6-digit codes to both email and mobile, HMAC-SHA256 hashed, 5-minute expiry, attempt limits), bcrypt (12 rounds), JWT access (15 min) + refresh (30 days) tokens in httpOnly cookies with a server-side session table so logout truly revokes, strict Zod validation, rate limiting, role checks on every API route, and private document storage with magic-byte validation.
* Intelligent features (classical, rule-based): personalised opportunity recommendations scored on sport, position, city and skills; PostgreSQL full-text search with ranking; Haversine "near me" discovery in SQL; sport-specific analytics.
* UX: installable PWA, English + Hindi (1689 translation keys each), light/dark theme with WCAG AA contrast, fully responsive.
* Testing: unit tests (node:test) plus integration tests with Vitest and in-memory Postgres (PGlite).
* In progress: an AI layer with LLM-generated scouting-report drafts and pgvector similar-player search.

**1. OPJU Event Website** (Feb 2025 - Mar 2025)
Built and deployed a responsive event website for OPJU's Technorollix 2025 fest with a modern, dynamic UI.
* Built with the Next.js App Router, TypeScript, Tailwind CSS and shadcn/ui components.
* Modular code structure: shared reusable components and centralised validators for the auth pages.
* User authentication flow: signup, login/logout, a user dropdown that adapts to auth state, protected routes via middleware, MongoDB for user data and NodeMailer welcome emails.
* Repository: https://github.com/nawneetpandey45/Technorollix2025
Tech: Next.js, TypeScript, Tailwind CSS, shadcn/ui, MongoDB, NodeMailer

**2. Jarvish - AI Khata Book** (Sep 2025)
A voice, face and AI powered smart khata (ledger) system for local shopkeepers, built to bring AI to ground-level retail shops.
* Voice-based billing in mixed Hindi + English: custom NLP extracts item, quantity, unit (kg, packet, litre) and paid amount from sentences like "2 maggi aur aadha kilo sugar 30 diya", then calculates the bill and due balance automatically.
* Customer management with login by name, phone, voice or face; each customer has a separate khata history.
* Face recognition: register a customer's face via webcam and identify them instantly; basic emotion detection.
* AI memory: remembers what each customer buys, detects buying patterns and speaks insights.
* Machine learning: Linear Regression model trained on past transactions to predict future demand; detects fast-selling items to help plan stock.
* WhatsApp automation for udhaar (credit) reminders, including bulk reminders to all defaulters.
* Stock management: automatic stock reduction after each bill, with protection against negative stock.
* Offline-first: transactions saved locally in SQLite and cloud-synced automatically every 2 minutes.
* Daily sales export to Excel and customer QR code generation; multithreaded for responsiveness.
* Repository: https://github.com/nawneetpandey45/jarvish-khatabook-with-ai-ml
Tech: Python, SQLite, Speech Recognition, Pyttsx3 (text-to-speech), OpenCV, face-recognition, Scikit-learn, custom NLP, WhatsApp and Excel automation, multithreading

**3. AI Micro Expression Analyzer** (Nov 2025 - Dec 2025)
AI-based system to analyze facial micro-expressions for real-time emotion and stress detection.
Repository: https://github.com/nawneetpandey45/AI-MicroExpression-Analyzer
Tech: Python, Computer Vision, Deep Learning

**4. AI Doctor** (Jan 2026)
AI-based health assistance system that analyzes user symptoms using ML/NLP logic to provide preliminary medical suggestions.
Tech: Python, Machine Learning, NLP

### Minor Projects

**5. E-Commerce Website** (Sep 2024 - Oct 2024)
A simple e-commerce-only website built with HTML, CSS, JS.

**6. Aura Creations - Digital Marketing Website** (June 2026)
Freelance project: a modern, responsive, user-friendly digital marketing agency website with a premium interface and seamless user experience.
Tech: React.js, Tailwind CSS, Node.js

---

## 4. Professional Experience

* **AI/ML Internship, Amibba Systems Pvt. Ltd.** (Dec 2025 - Mar 2026): Worked on AI/ML projects involving data preprocessing, data cleaning, feature engineering, model training and evaluation, model optimization, and real-world deployment of machine learning models.
* **Freelance Web & AI Developer**: Built responsive websites and intelligent AI assistants, helping clients enhance their digital presence and automate user interactions.

---

## 5. Education

* **Bachelor of Technology in Computer Science and Engineering** - O.P. Jindal University, Raigarh, Chhattisgarh (2023-2027, currently in 8th Semester; 6th Semester SGPA 8.13)
* **Higher Secondary** - MS College Mairwa, Siwan, Bihar (Completed 2023, 64.8%)
* **Matriculation** - UHS Mathiya, Siwan, Bihar (Completed 2021, 73.06%)

---

## 6. Certifications

* Smart India Hackathon - Intercollege Hackathon, Level 2 (24 Nov 2023) - University Finalist
* Certificate of Course in Data Analytics by CISCO (21 Nov 2023) - Entry-level to advanced Data Analytics course
* National Innovation Fest - Coordinator for the National Innovation Foundation (NIF), facilitating grassroots innovations and student-led projects
* SOAR - AI to be Aware - NCVET-recognised Skill India certification by HCL, focused on AI awareness

---

## 7. Contact Information

* **Email**: `nkp98907@gmail.com`
* **LinkedIn**: `https://www.linkedin.com/in/nawneet-pandey-a7ab652ab`
* **GitHub**: `https://github.com/nawneetpandey45`

---

## 8. Frequently Asked Questions

### Q1: What is Nawneet's professional background?
Nawneet is a Computer Science undergraduate focused on AI, Machine Learning, and Computer Vision, building real-time AI systems, voice-based applications, and data-driven solutions.

### Q2: What kind of projects does Nawneet build?
He builds full-stack multi-role platforms like Sportara, voice-enabled AI ledgers, facial micro-expression analyzers, AI health assistants, and production-grade full-stack web applications.

### Q3: What tools does Nawneet use most often?
Python and TypeScript, Next.js/React/Node.js with PostgreSQL and Drizzle ORM for web development, plus Scikit-learn, Pandas, NumPy, OpenCV-based computer vision and LLM prompt engineering for AI work.

### Q4: What is Nawneet's goal?
To become a strong AI/ML engineer who builds practical, real-world AI products while continuing to learn advanced machine learning and computer vision techniques.

### Q5: What is Nawneet's flagship project?
Sportara, a multi-role sports platform (Next.js 16, TypeScript, PostgreSQL, Drizzle ORM) serving players, coaches, scouts, academies, sponsors and admins with tournaments, recruitment, bookings, Razorpay payments and dual-OTP authentication. He is currently adding an LLM scouting-draft and pgvector similar-player search layer.
