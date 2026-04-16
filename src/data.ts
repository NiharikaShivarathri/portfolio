// ========================================================================
// Portfolio data — swap values here to update the site everywhere.
// ========================================================================

export const profile = {
  name: "Niharika Shivarathri",
  initials: "NS",
  tagline: "The Feature Presentation",
  role: "Software Engineer · AI & Backend",
  location: "Madison, Wisconsin",
  school: "University of Wisconsin–Madison",
  graduation: "May 2026",
  email: "ni2004ha@gmail.com",
  phone: "+1 (608) 216-8474",
  links: {
    github: "https://github.com/NiharikaShivarathri",
    linkedin: "https://www.linkedin.com/in/niha-shiv/",
    resume: "/resume.pdf",
  },
};

// Movie-style metadata for the "Currently Showing" featured card
export const feature = {
  title: profile.name.toUpperCase(),
  subtitle: "THE FEATURE PRESENTATION",
  rating: "R" as const,
  ratingMeaning: "Recruiter Approved",
  genre: "AI · Backend · Full-Stack",
  runtime: "2020 — 2026",
  releaseYear: "2026",
  director: "Self-Taught + UW-Madison",
  language: "Python · TypeScript · Java",
  format: "IMAX / 70mm / Production",
  synopsis:
    "A CS senior at UW-Madison graduating May 2026. Three summers shipping production systems across AI, insurance, and healthcare — each one owned end-to-end. Currently building autonomous agents and real-time infrastructure.",
  criticQuotes: [
    { quote: "Ships code that thinks.", source: "— Internal reviews" },
    { quote: "Owns the full stack, top to bottom.", source: "— Past mentors" },
  ],
};

// ========================================================================
// Experience → Featured Films from My Career
// ========================================================================
export type Experience = {
  role: string;
  company: string;
  period: string;
  screen: string;
  runtime: string;
  stack: string[];
  bullets: string[];
  poster: { from: string; to: string };
};

export const experience: Experience[] = [
  {
    role: "Software Engineering Intern",
    company: "Think Eye",
    period: "May 2025 — Aug 2025",
    screen: "SCREEN 7",
    runtime: "4 months",
    stack: ["Python", "Django", "Celery", "MongoDB"],
    poster: { from: "from-red-900", to: "to-amber-900" },
    bullets: [
      "Built an AI-powered CRM in Django that predicts churn and flags at-risk clients early, cutting annual client drop-off by 800 users.",
      "Designed a Celery background ML pipeline processing 3,000+ client records overnight without freezing the UI.",
      "Built a MongoDB data layer for interaction history — cut manual spreadsheet analysis by 80%.",
      "Partnered with clinical staff across 3 feedback rounds, cutting new-staff onboarding time by 75%.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Jubilant Capital",
    period: "May 2024 — Aug 2024",
    screen: "SCREEN 4",
    runtime: "4 months",
    stack: ["React", "Flask", "JWT", "Redis"],
    poster: { from: "from-amber-900", to: "to-yellow-700" },
    bullets: [
      "Engineered an end-to-end claims processing pipeline (React + Flask) — claim resolution dropped from 5 days to under 2, doubling daily throughput.",
      "Architected a stateless JWT auth layer across 6 user tiers, handling 50% extra traffic with no session storage overhead.",
      "Optimized Flask endpoints with query batching and response caching — peak server load dropped 40%.",
    ],
  },
  {
    role: "Backend Engineering Intern",
    company: "Sunrise Hospitals",
    period: "May 2023 — Sep 2023",
    screen: "SCREEN 2",
    runtime: "5 months",
    stack: ["Spring Boot", "Angular", "Redis"],
    poster: { from: "from-red-950", to: "to-red-700" },
    bullets: [
      "Architected a hospital workflow system in Spring Boot + Angular — coordination time dropped from 4 hours to 45 minutes per shift.",
      "Implemented a modular event-driven architecture decoupling admissions, billing, and notifications.",
      "Designed a Redis caching layer for patient record lookups — retrieval time fell from 10 minutes to under 30 seconds.",
    ],
  },
];

// ========================================================================
// Projects → Featured Films (Movie Posters)
// ========================================================================
export type Project = {
  name: string;
  synopsis: string;
  date: string;
  year: string;
  runtime: string;
  rating: string;
  genre: string;
  stack: string[];
  accent: { from: string; via: string; to: string };
  tagline: string;
  trailer?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    name: "NexusAI",
    tagline: "Every source. Every citation. In five minutes.",
    synopsis:
      "An autonomous research agent that crawls, cross-references, and cites web sources at scale. Multi-stage Gemini 2.5 Flash pipeline with automatic Groq failover and credibility scoring. Condenses hours of reading into a structured report.",
    date: "Jan 2026",
    year: "2026",
    runtime: "50+ concurrent sessions",
    rating: "PG-13",
    genre: "AI · Agents · Research",
    stack: ["Python", "FastAPI", "Gemini 2.5", "Groq", "MongoDB"],
    accent: { from: "from-red-700", via: "via-rose-600", to: "to-amber-500" },
    trailer: "#",
    code: "https://github.com/NiharikaShivarathri",
  },
  {
    name: "Terrain",
    tagline: "When every second matters, the map has to be faster.",
    synopsis:
      "Real-time disaster response platform for first responders. Streams USGS seismic data over WebSockets with sub-500ms map updates. Dijkstra-based evacuation routing with edge-weight recalculation across multi-hazard zones.",
    date: "Nov 2025",
    year: "2025",
    runtime: "sub-500ms updates",
    rating: "PG",
    genre: "Thriller · Real-time · GIS",
    stack: ["Next.js", "Leaflet.js", "WebSockets", "PostgreSQL"],
    accent: { from: "from-amber-600", via: "via-yellow-500", to: "to-red-600" },
    trailer: "#",
    code: "https://github.com/NiharikaShivarathri",
  },
];

// ========================================================================
// Skills → Production Credits
// ========================================================================
export const skills: Array<{ category: string; subtitle: string; items: string[] }> = [
  {
    category: "Languages",
    subtitle: "Screenplay & Dialogue",
    items: ["Python", "TypeScript", "JavaScript", "C / C++", "Java", "SQL"],
  },
  {
    category: "Frontend",
    subtitle: "Cinematography",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Angular"],
  },
  {
    category: "Backend",
    subtitle: "Direction",
    items: ["FastAPI", "Flask", "Django", "Spring Boot", "Node.js", "GraphQL"],
  },
  {
    category: "Data",
    subtitle: "Score & Sound",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    category: "Cloud / DevOps",
    subtitle: "Production & Distribution",
    items: ["AWS", "Docker", "Kubernetes", "Azure", "CI/CD", "Linux", "Git"],
  },
];

export const marqueeTokens = [
  "NOW SHOWING",
  "FEATURE PRESENTATION",
  "SOLD OUT",
  "PREMIERE",
  "ENCORE",
  "STARRING N. SHIVARATHRI",
  "RATED RECRUITER-APPROVED",
  "DOLBY CODE-BASE",
  "FROM THE DIRECTOR OF REAL-TIME SYSTEMS",
];

export const screens = [
  { id: "home", label: "Lobby", number: "00" },
  { id: "now-showing", label: "Currently Showing", number: "01" },
  { id: "featured-films", label: "Featured Projects", number: "02" },
  { id: "screening", label: "Now Screening", number: "03" },
  { id: "credits", label: "Production Credits", number: "04" },
  { id: "press-kit", label: "Press Kit", number: "05" },
  { id: "box-office", label: "Box Office", number: "06" },
] as const;
