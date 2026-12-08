// src/vscode/data.ts
// Data + helpers for the updated VS Code-style portfolio UI.
import { personalProjectsData, suppotingprojectsData, technologiesData } from "../portfolio-data";

export const PATHS = {
  r: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M10 13l-2 2 2 2M14 13l2 2-2 2",
  h: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  p: "M3 6h6l2 2h10v11H3zM14 12l4 3-2 .5-1 2z",
  s: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4",
  t: "M4 13h7v7H4zM13 13h7v7h-7zM4 4h7v7H4zM15 4l5 5",
  g: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9c0 6-12 3-12 6",
  u: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  m: "M3 5h18v14H3zM3 7l9 7 9-7",
  d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6",
  c: "M4 5h16v14H4zM8 10l3 2-3 2M13 14h3",
  f: "M3 6h6l2 2h10v11H3z",
  j: "M8 4c-2 0-3 1-3 3v2c0 1.500-.8 2.500-2 3 1.200.5 2 1.500 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.500.8 2.500 2 3-1.200.5-2 1.500-2 3v2c0 2-1 3-3 3",
  gear: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 1-2.1-.27l-.13-.13a2 2 0 0 0-2.83 0l-.31.31a2 2 0 0 0 0 2.83l.13.13a2 2 0 0 1 .27 2.1l-.09.15a2 2 0 0 1-1.74 1H2a2 2 0 0 0-2 2v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1.74 1l.09.15a2 2 0 0 1-.27 2.1l-.13.13a2 2 0 0 0 0 2.83l.31.31a2 2 0 0 0 2.83 0l.13-.13a2 2 0 0 1 2.1-.27l.15.09a2 2 0 0 1 1 1.74V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 1 2.1.27l.13.13a2 2 0 0 0 2.83 0l.31-.31a2 2 0 0 0 0-2.83l-.13-.13a2 2 0 0 1-.27-2.1l.09-.15a2 2 0 0 1 1.74-1H20a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1.74-1l-.09-.15a2 2 0 0 1 .27-2.1l.13-.13a2 2 0 0 0 0-2.83l-.31-.31a2 2 0 0 0-2.83 0l-.13.13a2 2 0 0 1-2.1.27l-.15-.09a2 2 0 0 1-1-1.74V4a2 2 0 0 0-2-2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  account: "M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 12c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z",
  chev: "M6 9l6 6 6-6",
  layoutSidebar: "M3 3h18v18H3zM9 3v18",
  layoutPanel: "M3 3h18v18H3zM3 15h18",
  search: "M11 11m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M20 20l-3.5-3.5",
};

export interface PFile {
  id: string;
  n: string;
  d: string;
  l: string;
  a: string;
  i: string;
  c: string;
}

export const FILES: PFile[] = [
  { id: "welcome", c: "#38bdf8", n: "welcome.tsx", d: "src", l: "TypeScript React", a: PATHS.h, i: PATHS.r },
  { id: "projects", c: "#a78bfa", n: "projects.tsx", d: "src", l: "TypeScript React", a: PATHS.p, i: "M3 7h8v10H3zM13 7h8v10h-8zM7 9h2M17 9h2" },
  { id: "supportive", c: "#f59e0b", n: "supportive.tsx", d: "src", l: "TypeScript React", a: PATHS.s, i: PATHS.s },
  { id: "tech", c: "#facc15", n: "tech-stack.json", d: "config", l: "JSON", a: PATHS.t, i: PATHS.j },
  { id: "github", c: "#f05033", n: "github.log", d: "config", l: "Log", a: PATHS.g, i: PATHS.g },
  { id: "about", c: "#60a5fa", n: "about.md", d: "docs", l: "Markdown", a: PATHS.u, i: PATHS.d },
  { id: "contact", c: "#4ade80", n: "contact.sh", d: "scripts", l: "Shell Script", a: PATHS.m, i: PATHS.c },
];

export const DIRS = ["src", "config", "docs", "scripts"];

export const DIR_COLORS: Record<string, string> = {
  src: "#8bc34a",
  config: "#ffb74d",
  docs: "#42a5f5",
  scripts: "#ef5350",
};

export const START: [string, string][] = [
  ["projects", "See my projects"],
  ["supportive", "Supportive projects"],
  ["tech", "Inspect my tech stack"],
  ["github", "View my GitHub activity"],
  ["about", "Read my career log"],
  ["contact", "Run contact script"],
];

export const IC: Record<string, [string, string, string]> = {
  HTML: ["#e44d26", "#fff", "5"],
  CSS: ["#5b34a0", "#fff", "css"],
  JavaScript: ["#f7df1e", "#000", "JS"],
  TypeScript: ["#3178c6", "#fff", "TS"],
  "React.js": ["#10242b", "#61dafb", "⚛"],
  "Vue.js": ["#0f2a20", "#41b883", "V"],
  Expo: ["#1a1a1a", "#fff", "∧"],
  "React Native": ["#10242b", "#61dafb", "⚛"],
  "Shadcn UI": ["#151515", "#fff", "/"],
  "Ant Design": ["#0b1f3d", "#1677ff", "◇"],
  "Tailwind CSS": ["#0b2a33", "#38bdf8", "≈"],
  "Node.js": ["#0f2a16", "#6cc24a", "N"],
  "Express.js": ["#1a1a1a", "#ddd", "ex"],
  Laravel: ["#2a0f0f", "#ff2d20", "L"],
  PHP: ["#2d3150", "#9aa5e0", "php"],
  "Inertia.js": ["#1d1633", "#8b5cf6", "»"],
  MySQL: ["#10242b", "#4aa3c8", "My"],
  "Microsoft SQL Server (MSSQL)": ["#c0392b", "#fff", "MS"],
  Supabase: ["#0f2a1f", "#3ecf8e", "S"],
  Vite: ["#1d1633", "#a78bfa", "⚡"],
  Git: ["#2a0f0a", "#f05033", "◆"],
  GitHub: ["#e6e6e6", "#000", "●"],
  GitLab: ["#2a0f0a", "#fc6d26", "◉"],
  Docker: ["#0b2140", "#2496ed", "◧"],
  XAMPP: ["#2a1500", "#fb7a24", "X"],
  Laragon: ["#131a2a", "#5b8cff", "L"],
  Railway: ["#101010", "#fff", "R"],
  npm: ["#2a0f0a", "#cb3837", "npm"],
  Composer: ["#1a1400", "#c9a75d", "C"],
  "VS Code": ["#0b3157", "#3aa0ff", "V"],
  "Android Studio": ["#0d2a16", "#3ddc84", "A"],
  Jira: ["#0a1a33", "#2684ff", "J"],
  ClickUp: ["#160b2a", "#7b68ee", "C"],
};

const ICON_NAME: Record<string, string> = {
  "html5.png": "HTML",
  "css.png": "CSS",
  "js.png": "JavaScript",
  "ts.png": "TypeScript",
  "react-js.png": "React.js",
  "vue.svg": "Vue.js",
  "expo.png": "Expo",
  "react-native.png": "React Native",
  "shadcn.png": "Shadcn UI",
  "ant-design.png": "Ant Design",
  "tailwind-css.png": "Tailwind CSS",
  "node-js.png": "Node.js",
  "express.svg": "Express.js",
  "laravel.png": "Laravel",
  "php.png": "PHP",
  "inertia.js.png": "Inertia.js",
  "mysql.png": "MySQL",
  "mssql.png": "Microsoft SQL Server (MSSQL)",
  "supabase.svg": "Supabase",
  "vite.js.png": "Vite",
  "git.png": "Git",
  "GitHub.png": "GitHub",
  "gitlab.svg": "GitLab",
  "docker.svg": "Docker",
  "xampp.svg": "XAMPP",
  "laragon.svg": "Laragon",
  "railway.svg": "Railway",
  "npm.svg": "npm",
  "composer.svg": "Composer",
  "vscode.svg": "VS Code",
  "android-studio.png": "Android Studio",
  "jira.svg": "Jira",
  "clickup.svg": "ClickUp",
};

function techNames(paths: string[]): string[] {
  return paths.map((p) => {
    const file = p.split("/").pop() || "";
    return ICON_NAME[file] ?? file.replace(/\.[^.]+$/, "");
  });
}

export interface ProjectView {
  name: string;
  subtitle: string;
  cover: string;
  gallery: string[];
  tags: string[];
  desc: string;
  link: string;
  github: string;
  tiktok: string;
  live: boolean;
}

function isPlaceholder(src: string): boolean {
  return /backup\.png$/.test(src) || /soon\.jpg$/.test(src);
}

function fromPersonal(): ProjectView[] {
  return personalProjectsData.map((p) => {
    const gallery = p.subimage.length ? p.subimage.map((s) => s.src) : [p.image];
    const cover =
      (isPlaceholder(p.image) || !gallery.includes(p.image)) && p.subimage[0]
        ? p.subimage[0].src
        : p.image;
    return {
      name: p.name,
      subtitle: p.subtitle || "",
      cover,
      gallery,
      tags: techNames(p.techimage),
      desc: p.description,
      link: p.link || "",
      github: p.github || "",
      tiktok: p.tiktok || "",
      live: Boolean(p.link),
    };
  });
}

function fromSupportive(): ProjectView[] {
  return suppotingprojectsData.map((p) => {
    const gallery = p.subimage.length ? p.subimage.map((s) => s.src) : [p.image];
    const cover =
      (isPlaceholder(p.image) || !gallery.includes(p.image)) && p.subimage[0]
        ? p.subimage[0].src
        : p.image;
    return {
      name: p.name,
      subtitle: p.subtitle || "",
      cover,
      gallery,
      tags: techNames(p.techimage),
      desc: p.description,
      link: p.link || "",
      github: "",
      tiktok: "",
      live: Boolean(p.link),
    };
  });
}

export const MAIN_PROJECTS: ProjectView[] = fromPersonal();
export const SUP_PROJECTS: ProjectView[] = fromSupportive();

export const TECH_GROUPS: [string, string[]][] = [
  ["frontend", ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Vue.js", "Expo", "React Native"]],
  ["ui_library", ["Shadcn UI", "Ant Design", "Tailwind CSS"]],
  ["backend", ["Node.js", "Express.js", "Laravel", "PHP", "Inertia.js"]],
  ["database", ["MySQL", "Microsoft SQL Server (MSSQL)"]],
  ["version_control", ["Git", "GitHub", "GitLab"]],
  ["environment_deployment", ["Docker", "XAMPP", "Laragon", "Railway"]],
  ["build_tools", ["npm", "Composer", "Vite"]],
  ["dev_tools", ["Visual Studio Code (VS Code)", "Android Studio", "Jira", "ClickUp"]],
];

export const TECH_ICON: Record<string, string> = Object.fromEntries(
  technologiesData.map((t) => [t.name, t.image])
);

export const URLS: Record<string, string> = {
  HTML: "https://developer.mozilla.org/docs/Web/HTML",
  CSS: "https://developer.mozilla.org/docs/Web/CSS",
  JavaScript: "https://developer.mozilla.org/docs/Web/JavaScript",
  TypeScript: "https://www.typescriptlang.org",
  "React.js": "https://react.dev",
  "Vue.js": "https://vuejs.org",
  Expo: "https://expo.dev",
  "React Native": "https://reactnative.dev",
  "Shadcn UI": "https://ui.shadcn.com",
  "Ant Design": "https://ant.design",
  "Tailwind CSS": "https://tailwindcss.com",
  "Node.js": "https://nodejs.org",
  "Express.js": "https://expressjs.com",
  Laravel: "https://laravel.com",
  PHP: "https://www.php.net",
  "Inertia.js": "https://inertiajs.com",
  MySQL: "https://www.mysql.com",
  "Microsoft SQL Server (MSSQL)": "https://www.microsoft.com/sql-server",
  Supabase: "https://supabase.com",
  Git: "https://git-scm.com",
  GitHub: "https://github.com",
  GitLab: "https://gitlab.com",
  Docker: "https://www.docker.com",
  XAMPP: "https://www.apachefriends.org",
  Laragon: "https://laragon.org",
  Railway: "https://railway.app",
  npm: "https://www.npmjs.com",
  Composer: "https://getcomposer.org",
  Vite: "https://vitejs.dev",
  "Visual Studio Code (VS Code)": "https://code.visualstudio.com",
  "Android Studio": "https://developer.android.com/studio",
  Jira: "https://www.atlassian.com/software/jira",
  ClickUp: "https://clickup.com",
};

export const GITHUB = {
  contributions: 10,
  activeDays: 7,
  longestStreak: 1,
  currentStreak: 0,
  publicRepos: 2,
  busiest: "Apr 2026",
  cells: {
    "21,2": 1, "31,1": 1, "30,3": 1, "27,5": 1,
    "36,4": 1, "41,4": 1, "47,2": 1,
  } as Record<string, number>,
  months: [
    ["Dec", 0], ["Jan", 5], ["Feb", 9], ["Mar", 14], ["Apr", 19], ["May", 24],
    ["Jun", 29], ["Jul", 34], ["Aug", 38], ["Sep", 43], ["Oct", 48],
    ["Nov", 53], ["Dec", 58],
  ] as [string, number][],
  repos: [
    {
      name: "pawnhero-task-app",
      desc: "Task management app for organizing, assigning, and tracking team tasks at PawnHero.",
    },
    {
      name: "Portfolio_JM",
      desc: "Personal portfolio showcasing projects, skills, and career history. React, TypeScript, Tailwind CSS and shadcn/ui.",
    },
  ],
};

const asset = (p: string) => `${process.env.PUBLIC_URL}/${p}`;

export const ABOUT_IMAGES: string[] = [
  asset("assets/justinem/IMG_0150.jpg"),
  asset("assets/justinem/IMG_0212.jpg"),
  asset("assets/justinem/IMG_0224.jpg"),
];

export const SOCIALS = {
  email: "mailto:JustineMHilario@gmail.com",
  github: "https://github.com/justinem10281996",
  tiktok: "https://www.tiktok.com/@justinem1996",
  linkedin: "https://www.linkedin.com/in/justine-m-hilario-432431359",
  facebook: "https://www.facebook.com/JustineM1996",
  indeed: "https://profile.indeed.com/p/justineh-4y483th",
  old: "https://justinem10281996.github.io/Portfolio_JM/",
  resume: asset("resume/Justine_Hilario_Resume.pdf"),
};

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

const SL: [string, string, string][] = [
  [
    "email",
    SOCIALS.email,
    "M3 5h18v14H3zM3 7l9 7 9-7",
  ],
  [
    "github",
    SOCIALS.github,
    "M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  ],
  [
    "tiktok",
    SOCIALS.tiktok,
    "M16 5c.5 2.2 2 3.7 4 4v3c-1.5 0-3-.5-4-1.3V15a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v3.1a2 2 0 1 0 1.5 1.9V3h2.5z",
  ],
  [
    "linkedin",
    SOCIALS.linkedin,
    "M6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM4 9h4v12H4zM10 9h3.8v1.8c.5-1 2-2 3.7-2 3 0 4.5 1.8 4.5 5.2V21h-4v-6.2c0-1.5-.7-2.4-2-2.4s-2 .9-2 2.4V21h-4z",
  ],
  [
    "facebook",
    SOCIALS.facebook,
    "M13.5 21v-8h2.7l.4-3h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10H8v3h2.6v8z",
  ],
  [
    "indeed",
    SOCIALS.indeed,
    "M4 8h16v11H4zM9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 12h16",
  ],
  [
    "portfolio",
    SOCIALS.old,
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20",
  ],
];

export const SOCIAL_LINKS: SocialLink[] = SL.map(([label, href, icon]) => ({
  label,
  href,
  icon,
}));


export const KEYS = [
  "bg", "bg2", "card", "line", "tx", "hi", "tx2", "mut", "dim", "acc",
  "accfg", "foot", "footfg", "out", "orb", "orbl",
] as const;

const DK = "dark themes";
const LT = "light themes";

export const THEMES: [string, string, string[]][] = [
  ["Dark Modern", DK, ["#1f1f1f", "#181818", "#1f1f1f", "#2b2b2b", "#cccccc", "#ffffff", "#9d9d9d", "#868686", "#5a5a5a", "#0078d4", "#ffffff", "#181818", "#cccccc", "#0e0e0e", "#d0d0d0", "#7a7a7a"]],
  ["Dark+ (default dark)", DK, ["#1e1e1e", "#252526", "#252526", "#3c3c3c", "#d4d4d4", "#ffffff", "#bbbbbb", "#858585", "#5a5a5a", "#007acc", "#ffffff", "#007acc", "#ffffff", "#141414", "#cfcfcf", "#808080"]],
  ["One Dark Pro", DK, ["#282c34", "#21252b", "#2c313a", "#3e4451", "#abb2bf", "#e6e6e6", "#9da5b4", "#7f848e", "#4b5263", "#61afef", "#282c34", "#21252b", "#9da5b4", "#1b1f23", "#abb2bf", "#5c6370"]],
  ["GitHub Dark Default", DK, ["#0d1117", "#010409", "#161b22", "#30363d", "#e6edf3", "#ffffff", "#8d96a0", "#7d8590", "#484f58", "#2f81f7", "#ffffff", "#010409", "#e6edf3", "#010409", "#b1bac4", "#6e7681"]],
  ["Monokai", DK, ["#272822", "#1e1f1c", "#2d2e27", "#3e3d32", "#f8f8f2", "#ffffff", "#cfcfc2", "#75715e", "#5a5848", "#a6e22e", "#272822", "#1e1f1c", "#f8f8f2", "#1a1a16", "#a6e22e", "#75715e"]],
  ["Dracula", DK, ["#282a36", "#21222c", "#343746", "#44475a", "#f8f8f2", "#ffffff", "#cfcfe1", "#6272a4", "#4d5169", "#bd93f9", "#282a36", "#191a21", "#f8f8f2", "#191a21", "#bd93f9", "#6272a4"]],
  ["Night Owl", DK, ["#011627", "#01111d", "#0b2942", "#1d3b53", "#d6deeb", "#ffffff", "#a9b6c8", "#7e97ac", "#3b5566", "#82aaff", "#011627", "#01111d", "#d6deeb", "#010b14", "#c792ea", "#7e97ac"]],
  ["Solarized Dark", DK, ["#002b36", "#00212b", "#073642", "#0e4755", "#93a1a1", "#eee8d5", "#839496", "#657b83", "#3d5a63", "#2aa198", "#002b36", "#00212b", "#93a1a1", "#001a21", "#2aa198", "#586e75"]],
  ["Light Modern", LT, ["#ffffff", "#f8f8f8", "#ffffff", "#e5e5e5", "#3b3b3b", "#1f1f1f", "#616161", "#6e6e6e", "#a8a8a8", "#005fb8", "#ffffff", "#f8f8f8", "#3b3b3b", "#ececec", "#616161", "#8a8a8a"]],
  ["Light+ (default light)", LT, ["#ffffff", "#f3f3f3", "#ffffff", "#e5e5e5", "#333333", "#000000", "#616161", "#6e6e6e", "#b0b0b0", "#007acc", "#ffffff", "#007acc", "#ffffff", "#dddddd", "#666666", "#999999"]],
  ["Solarized Light", LT, ["#fdf6e3", "#eee8d5", "#f5efdc", "#e4ddc8", "#586e75", "#073642", "#657b83", "#93a1a1", "#c9c2ac", "#268bd2", "#fdf6e3", "#eee8d5", "#586e75", "#e9e2cb", "#268bd2", "#93a1a1"]],
];

export const ICON_THEMES: [string, string][] = [
  ["Colored (Material)", "file icon themes"],
  ["Minimal (Monochrome)", "file icon themes"],
];
