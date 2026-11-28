export interface Project {
  id: string;
  title: string;
  number: string;
  tags: string[];
  status: string;
  description: string;
  liveUrl?: string;
  repoUrl?: string;
  isDemoOnly?: boolean;
  coverImage?: string;
  secondImage?: string;
  imageAlt?: string;
  colorTheme: {
    gradient: string;
    glow: string;
    accent: string;
    border: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: "billright",
    number: "01",
    title: "BillRight",
    tags: ["Next.js", "Tailwind CSS", "Web App"],
    status: "Live",
    description:
      "Audits utility catch up bills against statutory back billing limits so consumers can spot overcharges.",
    liveUrl: "https://billright-zeta.vercel.app/",
    repoUrl: "https://github.com/HashirABD/billright",
    coverImage: "/projects/billright/cover.png",
    secondImage: "/projects/billright/second.png",
    imageAlt: "BillRight utility catch up bills audit web app interface",
    colorTheme: {
      gradient:
        "radial-gradient(circle at 65% 45%, rgba(255, 255, 255, 0.05) 0%, rgba(20, 20, 22, 0.85) 45%, rgba(10, 10, 11, 0.98) 80%)",
      glow: "rgba(232, 176, 75, 0.08)",
      accent: "#E8B04B",
      border: "rgba(255, 255, 255, 0.12)",
    },
  },
  {
    id: "pak-pulse",
    number: "02",
    title: "Pak-Pulse",
    tags: ["Next.js", "SQLite", "News App"],
    status: "Live",
    description:
      "Delivers strictly neutral daily briefings on Pakistan politics. Read only demo.",
    liveUrl: "https://pak-pulse.vercel.app/",
    repoUrl: "https://github.com/HashirABD/pak-pulse",
    coverImage: "/projects/pakpulse/cover.png",
    secondImage: "/projects/pakpulse/second.png",
    imageAlt: "Pak-Pulse neutral daily news briefings interface",
    colorTheme: {
      gradient:
        "radial-gradient(circle at 70% 40%, rgba(255, 255, 255, 0.05) 0%, rgba(22, 22, 25, 0.85) 45%, rgba(10, 10, 11, 0.98) 80%)",
      glow: "rgba(232, 176, 75, 0.08)",
      accent: "#E8B04B",
      border: "rgba(255, 255, 255, 0.12)",
    },
  },
  {
    id: "regspectre",
    number: "03",
    title: "RegSpectre",
    tags: ["SystemVerilog", "C Firmware", "Kiro", "In Progress"],
    status: "In progress",
    description:
      "A co verification studio that catches write 1 to clear register bugs between SystemVerilog RTL and C firmware drivers. Built with Kiro for Kiroween 2026, still in progress.",
    repoUrl: "https://github.com/HashirABD/regspectre",
    colorTheme: {
      gradient:
        "radial-gradient(circle at 65% 50%, rgba(232, 176, 75, 0.09) 0%, rgba(22, 22, 24, 0.85) 45%, rgba(10, 10, 11, 0.98) 80%)",
      glow: "rgba(232, 176, 75, 0.12)",
      accent: "#E8B04B",
      border: "rgba(232, 176, 75, 0.25)",
    },
  },
  {
    id: "hospital-ai-agent",
    number: "04",
    title: "Hospital AI Agent",
    tags: ["AI Agent", "Demo"],
    status: "Demo",
    description:
      "A working AI agent demo for a hospital use case. It books doctor appointments, answers questions about hospital activities and audit reports, and tells donors how to donate.",
    liveUrl: "https://hospital-ai-agent-iota.vercel.app/",
    isDemoOnly: true,
    coverImage: "/projects/hospital/cover.png",
    secondImage: "/projects/hospital/second.png",
    imageAlt: "Hospital AI agent chat demo",
    colorTheme: {
      gradient:
        "radial-gradient(circle at 60% 45%, rgba(255, 255, 255, 0.05) 0%, rgba(20, 20, 24, 0.85) 45%, rgba(10, 10, 11, 0.98) 80%)",
      glow: "rgba(232, 176, 75, 0.08)",
      accent: "#E8B04B",
      border: "rgba(255, 255, 255, 0.12)",
    },
  },
];

export const SERVICES = [
  "Application Development",
  "Web Development",
  "Custom Software Development",
  "SaaS Development",
];

export const SKILLS = [
  "Artificial Intelligence",
  "Web Development",
  "Embedded Systems",
  "Python",
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "SystemVerilog",
  "C Firmware",
  "Silicon Verification",
  "Vercel",
  "GitHub",
];

export const WHAT_I_DO = [
  {
    title: "AI Agents and Web",
    items: [
      "AI agents",
      "Custom websites",
      "SaaS and web apps",
      "Automation workflows",
    ],
  },
  {
    title: "Embedded and Silicon",
    items: [
      "Embedded systems",
      "SystemVerilog",
      "C firmware",
      "Silicon verification",
    ],
  },
];

export const SOCIAL_LINKS = {
  email: "hashirabdullah350@gmail.com",
  whatsapp: "+92 3233732647",
  whatsappUrl: "https://wa.me/923233732647",
  linkedin: "https://www.linkedin.com/in/hashir-abdullah-ee",
  github: "https://github.com/HashirABD",
  fiverr: "https://www.fiverr.com/hashirabdull135",
  cvPath: "/Hashir-Abdullah-CV.pdf",
  photoPath: "/Hashir-Abdullah.png",
};
