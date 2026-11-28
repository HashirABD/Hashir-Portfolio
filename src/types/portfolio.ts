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
  imageWidth?: number;
  imageHeight?: number;
  secondWidth?: number;
  secondHeight?: number;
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
      "Checks utility catch up bills against legal limits so people can spot overcharges.",
    liveUrl: "https://billright-zeta.vercel.app/",
    repoUrl: "https://github.com/HashirABD/billright",
    coverImage: "/projects/billright/cover.png",
    secondImage: "/projects/billright/second.png",
    imageAlt: "BillRight utility catch up bills audit web app interface",
    imageWidth: 1873,
    imageHeight: 783,
    secondWidth: 1888,
    secondHeight: 693,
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
      "Daily neutral briefings on Pakistan politics from three news sources. Read only demo.",
    liveUrl: "https://pak-pulse.vercel.app/",
    repoUrl: "https://github.com/HashirABD/pak-pulse",
    coverImage: "/projects/pakpulse/cover.png",
    secondImage: "/projects/pakpulse/second.png",
    imageAlt: "Pak-Pulse neutral daily news briefings interface",
    imageWidth: 1920,
    imageHeight: 848,
    secondWidth: 1920,
    secondHeight: 854,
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
    tags: ["SystemVerilog", "C Firmware", "Silicon Verification"],
    status: "In progress",
    description:
      "Finds register bugs between SystemVerilog hardware and C firmware. In progress.",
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
      "A chat assistant for a hospital that answers questions and guides patients and donors.",
    liveUrl: "https://hospital-ai-agent-iota.vercel.app/",
    isDemoOnly: true,
    coverImage: "/projects/hospital/cover.png",
    secondImage: "/projects/hospital/second.png",
    imageAlt: "Hospital AI agent chat demo",
    imageWidth: 1920,
    imageHeight: 854,
    secondWidth: 1920,
    secondHeight: 857,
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
