import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteChrome } from "@/components/site-chrome";
import { JsonLd } from "@/components/JsonLd";
import { INTRO_HEAD_SCRIPT } from "@/lib/intro";

// Self-hosted (Latin subset) so builds never depend on reaching Google Fonts.
const inter = localFont({ src: "./fonts/inter-latin.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const interTight = localFont({ src: "./fonts/inter-tight-latin.woff2", weight: "200 700", variable: "--font-inter-tight", display: "swap" });
const anton = localFont({ src: "./fonts/anton-latin.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "400 500", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fadidev-studio.vercel.app"),
  title: {
    default: "Abdul Fadiga | UI/UX-Focused Full-Stack Developer",
    template: "%s | Abdul Fadiga",
  },
  description:
    "Abdul Fadiga is a UI/UX-focused full-stack developer and product engineer building scalable, user-centered web products. Lead at SEED and GDG On Campus.",
  keywords: [
    "Abdul Fadiga",
    "FadidevStudio",
    "Abdul Fadiga Developer",
    "UI/UX Engineer",
    "DevOps Engineer",
    "Full-Stack Developer Cameroon",
    "Product-focused web developer",
    "Frontend Engineering",
    "React Developer",
    "Next.js Developer",
    "TypeScript Expert",
    "Web Developer Lead SEED",
    "GDG On Campus Bamenda",
    "Modern web applications",
    "SaaS design and development",
  ],
  authors: [{ name: "Abdul Fadiga" }],
  creator: "Abdul Fadiga",
  publisher: "FadidevStudio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Abdul Fadiga | UI/UX-Focused Full-Stack Developer",
    description: "UI/UX-focused full-stack developer building scalable, user-centered web products.",
    url: "https://fadidev-studio.vercel.app",
    siteName: "FadidevStudio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Fadiga | UI/UX-Focused Full-Stack Developer",
    description: "UI/UX-focused full-stack developer building scalable, user-centered web products.",
    creator: "@fadidev",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#14372B",
  colorScheme: "light",
};

import { LenisProvider } from "@/components/lenis-provider";
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${interTight.variable} ${jetbrains.variable} ${anton.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
        <noscript>
          <style>{"[data-intro]{display:none}"}</style>
        </noscript>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://fadidev-studio.vercel.app/#person",
                name: "Abdul Fadiga",
                url: "https://fadidev-studio.vercel.app",
                jobTitle: "Full-Stack & DevOps Engineer",
                image: "https://fadidev-studio.vercel.app/profile.jpg",
                sameAs: [
                  "https://github.com/fadigatardzenyuy",
                  "https://www.linkedin.com/in/abdul-fadiga-775a5a284/",
                ],
                worksFor: [
                  { "@type": "Organization", name: "SEED" },
                  { "@type": "Organization", name: "GDG On Campus Bamenda" },
                ],
              },
              {
                "@type": "WebSite",
                "@id": "https://fadidev-studio.vercel.app/#website",
                url: "https://fadidev-studio.vercel.app",
                name: "Abdul Fadiga | UI/UX-Focused Full-Stack Developer",
                description:
                  "Abdul Fadiga is a UI/UX-focused full-stack developer and product engineer building scalable, user-centered web products.",
                publisher: { "@id": "https://fadidev-studio.vercel.app/#person" },
                inLanguage: "en-US",
              },
            ],
          }}
        />
      </head>
      <body className="font-sans bg-paper text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LenisProvider>
            <SiteChrome>{children}</SiteChrome>
            <Analytics />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
