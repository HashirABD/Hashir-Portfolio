import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hashir-abdullah-portfolio.vercel.app"),
  title: "Hashir Abdullah — AI Agents, Web Products & Silicon Verification",
  description:
    "EE undergrad at UET Lahore, graduating in 2027. Building AI agents, custom websites, and embedded systems and silicon verification projects.",
  keywords: [
    "Hashir Abdullah",
    "AI Agents",
    "Custom Web Developer",
    "Embedded Systems",
    "Silicon Verification",
    "SystemVerilog",
    "C Firmware",
    "Next.js Developer",
    "React Three Fiber",
    "UET Lahore",
    "Pakistan",
  ],
  authors: [{ name: "Hashir Abdullah", url: "https://github.com/HashirABD" }],
  creator: "Hashir Abdullah",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hashir-abdullah-portfolio.vercel.app",
    title: "Hashir Abdullah — AI Agents, Web Products & Silicon Verification",
    description:
      "EE undergrad at UET Lahore, graduating in 2027. Building AI agents, custom websites, and embedded systems and silicon verification projects.",
    siteName: "Hashir Abdullah Portfolio",
    images: [
      {
        url: "https://hashir-abdullah-portfolio.vercel.app/Hashir-Abdullah.png",
        width: 1200,
        height: 630,
        alt: "Hashir Abdullah - AI Agents, Web Products & Silicon Verification",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hashir Abdullah — AI Agents, Web Products & Silicon Verification",
    description:
      "EE undergrad at UET Lahore, graduating in 2027. Building AI agents, custom websites, and embedded systems and silicon verification projects.",
    images: ["https://hashir-abdullah-portfolio.vercel.app/Hashir-Abdullah.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${instrumentSerif.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('hashir_theme');
                if (saved === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#E8B04B]/30 selection:text-text">
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
