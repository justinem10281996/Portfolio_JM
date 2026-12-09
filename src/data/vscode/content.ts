// Editable portfolio content. Change these values to reuse the VS Code UI
// for a different person without touching component code.

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ExperienceItem {
  date: string;
  place: string[];
  role: string;
  tag?: string;
  bullets: string[];
}

export interface EducationItem {
  title: string;
  sub: string;
}

export const PROFILE = {
  name: "Justine M. Hilario",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer",
  location: "Malolos City, Bulacan, PH",
  avatar: "/assets/justinem/IMG_0224.jpg",
  background: "/assets/justinem/background.jpg",
  codeImport: { keyword: "Developer", source: "@bulacan/ph" },
  greeting: "// Hello, World! I\u2019m",
  lead: "Full Stack Developer with 3+ years of hands-on experience in building and maintaining scalable web applications using React, TypeScript, Laravel, and MySQL. Experienced in end-to-end system development, collaborating with teams and delivering internal and client-facing business systems. Focused on clean code, performance and continuous learning.",
  stats: [
    { value: 3, suffix: "+", label: "Years of experience" },
    { value: 5, suffix: "", label: "Companies & contracts" },
    { value: 3, suffix: "", label: "Countries served" },
  ] as StatItem[],
};

export const TERMINAL = {
  welcome: "Welcome to Justine M. Hilario\u2019s portfolio terminal.",
  hint: 'Type "help" to see commands, or "ls" to list files.',
};

export const CONTACT = {
  email: "JustineMHilario@gmail.com",
  phone: "+63 964 998 8401",
  phoneHref: "tel:+639649988401",
  location: "Malolos City, Bulacan, PH",
  script: "#!/usr/bin/env bash",
  intro: "# Let\u2019s build something together.",
  heading: "Have a project in mind?",
};

export const ABOUT = {
  quote:
    "Full Stack Developer from Bulacan, Philippines, building internal and client-facing business systems end to end.",
  paragraph:
    "I\u2019ve worked with teams across the Philippines, Papua New Guinea, and Australia, shipping HR, inventory, POS, and document management systems. I care about clean code, performance, and always learning something new.",
  location: "Malolos City, Bulacan, PH",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    date: "Jan 2026 \u2014 Jun 2026",
    place: ["Remote"],
    role: "Contract Web Developer",
    tag: "LATEST",
    bullets: [
      "Developed DocuManage, an internal Document Management System, using React.",
      "Built GadgetPro, an Inventory POS / Store Management System, using React and Laravel.",
      "Designed inventory modules for stock monitoring, materials handling, and sales reporting.",
    ],
  },
  {
    date: "Apr 2025 \u2014 Jan 2026",
    place: ["Bangalow Proprietary Limited Company", "Philippines, Papua New Guinea, Australia"],
    role: "Junior Programmer",
    bullets: [
      "Contributed to the development and maintenance of internal and client-facing web applications.",
      "Assisted in implementing features, fixing bugs, and enhancing system performance.",
      "Collaborated with senior developers to meet project requirements and deadlines.",
      "Participated in code reviews and followed best practices for maintainable code.",
    ],
  },
  {
    date: "Sep 2024 \u2014 Mar 2025",
    place: ["Remote"],
    role: "Contract Web Developer",
    bullets: [
      "Developed an HR Management System from scratch for internal business operations.",
      "Designed and implemented modules including employee records, attendance tracking, and HR workflows.",
      "Built full-stack features using modern web technologies.",
    ],
  },
  {
    date: "Jun 2023 \u2014 Dec 2023",
    place: ["Lloyd Laboratories, Inc.", "Malolos City, Bulacan"],
    role: "Junior Programmer",
    bullets: [
      "Built and maintained internal web applications for business operations.",
      "Enhanced system features and resolved technical issues efficiently.",
      "Worked closely with the development team to meet project milestones.",
      "Applied coding best practices to ensure maintainable and reliable code.",
    ],
  },
  {
    date: "Nov 2021 \u2014 Jan 2023",
    place: ["GP Next Solution, Inc.", "Quezon City"],
    role: "Software Engineer",
    bullets: [
      "Designed, developed, and maintained web applications for external clients.",
      "Built reusable and efficient front-end and back-end components.",
      "Collaborated with cross-functional teams on UI, backend logic, and database design.",
      "Ensured system reliability, performance, and code quality.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: "BS in Information System",
    sub: "Bulacan Polytechnic College \u00b7 2017 \u2014 2021",
  },
  {
    title: "Computer Hardware Servicing NC II",
    sub: "Bulacan Polytechnic College \u00b7 2014 \u2014 2016",
  },
];
