import {
  siTypescript,
  siJavascript,
  siReact,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMongoose,
  siRedis,
  siRedux,
  siTailwindcss,
  siGsap,
  siJsonwebtokens,
  siPostman,
  siGit,
  siGithub,
  siGithubactions,
  siDocker,
  siVercel,
  siRender,
  siFigma,
  siVite,
  siOpenjdk,
  siClaude,
  siGooglegemini,
  siLangchain,
  type SimpleIcon,
} from "simple-icons";

export type Tech = { name: string; icon?: SimpleIcon; glyph?: string; bg?: string };

export const STACK: Tech[] = [
  { name: "TypeScript", icon: siTypescript },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Express", icon: siExpress },
  { name: "MongoDB", icon: siMongodb, bg: "#2f8a3c" },
  { name: "Redis", icon: siRedis },
  { name: "React", icon: siReact, bg: "#0b7ea3" },
  { name: "Redux", icon: siRedux },
  { name: "JavaScript", icon: siJavascript },
  { name: "Tailwind CSS", icon: siTailwindcss, bg: "#0e8fb5" },
  { name: "JWT", icon: siJsonwebtokens },
  { name: "Docker", icon: siDocker },
  { name: "GitHub Actions", icon: siGithubactions },
  { name: "Postman", icon: siPostman },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
  { name: "Vercel", icon: siVercel },
  { name: "Render", icon: siRender },
  { name: "Vite", icon: siVite },
  { name: "GSAP", icon: siGsap, bg: "#0ba84a" },
  { name: "Mongoose", icon: siMongoose },
  { name: "Figma", icon: siFigma, bg: "#a259ff" },
  { name: "Java (DSA)", icon: siOpenjdk, bg: "#c2410c" },
];

export const AI_TOOLS: Tech[] = [
  { name: "Claude", icon: siClaude },
  { name: "Gemini / Antigravity", icon: siGooglegemini, bg: "#4f6ef7" },
  { name: "LangChain · LangGraph", icon: siLangchain, bg: "#1c3c3c" },
  { name: "MCP servers", glyph: "MCP", bg: "#3b3b3b" },
];

const ALIASES: Record<string, string> = { Tailwind: "Tailwind CSS", "Java": "Java (DSA)" };
const ALL = [...STACK, ...AI_TOOLS];

/** Look a tech up by display name (project stacks use short names). */
export function findTech(name: string): Tech {
  const n = ALIASES[name] ?? name;
  return ALL.find((t) => t.name === n) ?? { name, glyph: name.slice(0, 3) };
}
