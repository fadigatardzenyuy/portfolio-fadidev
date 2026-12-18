import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteChrome } from "@/components/site-chrome";
import { JsonLd } from "@/components/JsonLd";
import { INTRO_HEAD_SCRIPT } from "@/lib/intro";
import { PERSON_JSON_LD, siteMetadata } from "@/lib/seo";

// Self-hosted (Latin subset) so builds never depend on reaching Google Fonts.
const inter = localFont({ src: "./fonts/inter-latin.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const interTight = localFont({ src: "./fonts/inter-tight-latin.woff2", weight: "200 700", variable: "--font-inter-tight", display: "swap" });
const anton = localFont({ src: "./fonts/anton-latin.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "400 500", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#14372B",
  colorScheme: "light",
};

import { LenisProvider } from "@/components/lenis-provider";
import { Analytics } from "@vercel/analytics/react";
import { Tracker } from "@/components/analytics/tracker";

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
        <JsonLd data={PERSON_JSON_LD} />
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
            <Tracker />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
