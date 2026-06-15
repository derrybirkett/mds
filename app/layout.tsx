import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { SiteNav } from "@/app/_chrome/SiteNav";
import { SiteFooter } from "@/app/_chrome/SiteFooter";
import "./globals.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mds-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mds-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Monospace Design System",
    template: "%s — MDS",
  },
  description:
    "A calm, mobile-first, AI-native design system. Friendly, clear, and fast — built on product patterns, not component catalogs.",
  applicationName: "Monospace Design System",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1917" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <ThemeProvider>
          <SiteNav />
          <main className="mx-auto w-full max-w-[64rem] px-md pb-3xl pt-lg sm:px-lg">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
