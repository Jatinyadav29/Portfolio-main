import resumePdf from "./imports/Jatin_yadav_-_Full_Stack_Web_Developer.pdf?url";

export const PROFILE = {
  name: "Jatin Yadav",
  handle: "Jatinyadav29",
  initials: "JY",
  /** cycles inside the blue selection box */
  rotatingRoles: ["Backend Developer", "Full Stack Developer", "MERN Developer"],
  staticRole: "Problem Solver",
  tagline: "Building reliable backends and full-stack apps that hold up with real users.",
  availability: "Open to internships & SDE roles",
  building: {
    label: "Currently building",
    title: "GenAI",
    detail: "Agentic engineering & CLI tools",
  },
  location: "Delhi, India",
  timeZone: "Asia/Kolkata",
  email: "jatinyadav.jatin.29@gmail.com",
  github: "https://github.com/Jatinyadav29",
  linkedin: "https://www.linkedin.com/in/jatinyadav2006/",
  resume: resumePdf,
  note: "hire me",
};

/*
 * Project media lives in `public/<Folder>/`: img1–4.jpg (web-sized; raw PNG/MOV sources live in media-src/)
 * and preview.mp4 (1280px H.264, no audio). img1 is the cover, img2–4 the gallery.
 */
const media = (folder: string): ProjectMedia => ({
  cover: `/${folder}/img1.jpg`,
  video: `/${folder}/preview.mp4`,
  images: [2, 3, 4].map((i) => `/${folder}/img${i}.jpg`),
});

export type ProjectMedia = {
  /** single framed image on the home card */
  cover: string;
  /** short demo clip on the detail page */
  video?: string;
  /** screenshots on the detail page */
  images: string[];
};

export type Status = { label: string; tone: "green" | "amber" | "red" };
const LIVE: Status = { label: "Live", tone: "green" };

export type Project = {
  slug: string;
  name: string;
  tag: string;
  status: Status;
  /** one-liner for the home page card */
  brief: string;
  summary: string;
  points: string[];
  stack: string[];
  live?: string;
  repos: { label: string; href: string }[];
  featured?: boolean;
  media: ProjectMedia;
};

export const PROJECTS: Project[] = [
  {
    slug: "nexus",
    media: media("Nexus"),
    name: "Nexus",
    brief: "Booking platform for a real gaming café. I lead the backend.",
    tag: "Full Stack · Backend Lead",
    status: { label: "Live · in use", tone: "green" },
    summary:
      "Booking & management platform built for a real gaming café — I own the backend, data layer and deployment.",
    points: [
      "Migrated the whole codebase from JavaScript to TypeScript for type-safe APIs and models.",
      "Redis caching on hot read paths to cut repeat database round-trips.",
      "MongoDB aggregation pipelines for booking and usage analytics; schema design + indexes cut API response times by up to 40%.",
      "JWT + bcrypt auth with role-based access control, real-time chat, and a CI/CD pipeline for automated deploys.",
      "Next up: a WhatsApp booking agent so customers can book without opening the site.",
    ],
    stack: ["TypeScript", "Node.js", "Express", "MongoDB", "Redis", "React", "JWT"],
    live: "https://nexus-frontend-lyart.vercel.app/",
    repos: [
      { label: "Backend", href: "https://github.com/Jatin29yadav/Nexus" },
      { label: "Frontend", href: "https://github.com/Jatinyadav29/nexus-frontend" },
    ],
  },
  {
    slug: "foodhub",
    media: media("FoodHub"),
    name: "FoodHub",
    brief: "Food ordering across 8 Indian cities on MongoDB aggregations.",
    tag: "Full Stack · Data at scale",
    status: LIVE,
    summary:
      "Food ordering platform across 8 Indian cities, with thousands of seeded restaurants, menus and orders. Built to show off MongoDB aggregation pipelines at real data scale.",
    points: [
      "MongoDB aggregation pipelines do the heavy lifting: city-wise kitchen counts, cuisine filters and a live \"Heavy Hitters\" leaderboard ranked straight from the orders collection.",
      "Redis caching (Upstash) on hot read paths like restaurant lists and best-sellers, to cut repeat aggregation runs and database round-trips.",
      "Large seeded dataset (multi-GB locally, trimmed for Atlas free tier) with 537+ kitchens in Bhopal alone, used to stress-test schema design and indexes.",
      "Full order flow: pick a kitchen (with a veg-only toggle), one kitchen per bag, then track from placed → cooking → delivered and rate the order.",
      "Deployed on a zero-cost stack: React frontend on Vercel, Express API on Render, MongoDB Atlas and Upstash Redis.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "Vercel", "Render"],
    repos: [],
  },
  {
    slug: "tradez",
    media: media("Tradez"),
    name: "TradeZ",
    brief: "Trading analytics dashboard for scalpers and prop-firm traders.",
    tag: "Frontend · Dashboard",
    status: LIVE,
    summary:
      "Dark-themed trading analytics dashboard for scalpers and prop-firm traders.",
    points: [
      "Interactive equity curves, P&L heatmaps and a global command palette.",
      "Redux state with a mock backend that simulates live market conditions.",
      "GSAP motion tuned for dense data views.",
    ],
    stack: ["React", "Redux", "GSAP", "Tailwind"],
    live: "https://trade-z-frontend.vercel.app/",
    repos: [{ label: "Code", href: "https://github.com/Jatinyadav29/TradeZ-frontend" }],
  },
  {
    slug: "vastra-by-inayat",
    media: media("Vastrabyinayat"),
    name: "Vastra by Inayat",
    brief: "Clothing storefront with code-split routes and typed cart.",
    tag: "Frontend · Storefront",
    status: LIVE,
    summary:
      "Clothing storefront with client-side routing, lazy-loaded pages and cart validation.",
    points: ["Code-split routes with React Router and Vite.", "Typed cart logic in TypeScript."],
    stack: ["React", "TypeScript", "Vite"],
    live: "https://vastrabyinayat-topaz.vercel.app/",
    repos: [{ label: "Code", href: "https://github.com/Jatinyadav29/vastrabyinayat" }],
  },
];

export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);

export type Experience = {
  role: string;
  org: string;
  period: string;
  detail: string;
  points: string[];
  kind: "work" | "education";
};

export const EXPERIENCE: Experience[] = [
  {
    role: "UI/UX Developer Intern",
    org: "Umang Travels",
    period: "2026 — Present",
    detail: "Designing and building the web interface for a travel business.",
    points: [
      "Design page layouts and user flows, then build them as responsive React UI.",
      "Keep the interface consistent and easy to use across mobile and desktop.",
    ],
    kind: "work",
  },
  {
    role: "BCA",
    org: "Guru Gobind Singh Indraprastha University",
    period: "2023 — 2026",
    detail: "Bachelor of Computer Applications, Delhi. Preparing for NIMCET → MCA.",
    points: [],
    kind: "education",
  },
];

export const LEARNING = ["RAG", "LangGraph", "MCP servers", "Docker", "AWS", "System Design", "DSA"];

/** Bottom dock + footer "Explore" links. ids are section ids on the home page. */
export const NAV = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "activity", label: "Activity" },
  { id: "contact", label: "Contact" },
] as const;
export type NavId = (typeof NAV)[number]["id"];

export const QUOTE = {
  text: "Learn to build. Learn to sell. If you can do both, you will be unstoppable.",
  author: "Naval Ravikant",
};

export const FOOTER = {
  label: "Have a project or role in mind?",
  cta: "Let's talk",
  blurb: "Looking for internships and junior backend / full-stack roles. Email is the fastest way to reach me.",
  rights: "All rights reserved.",
  signoff: "Designed & built with intention.",
};

export const gmailCompose = (to: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`;
