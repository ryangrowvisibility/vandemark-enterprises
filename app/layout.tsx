import type { Metadata } from "next";
import { Hanken_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Hanken_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Vandemark Enterprises — Sacramento Painting & Wallcovering Since 1974",
  description:
    "Fifty years of interior, exterior and wall-covering work in Sacramento. Ethel Ann Vandemark & Keith Robert Dyer. CSLB licensed, BuildZoom score 95 (top 22% of California contractors).",
  openGraph: {
    title: "Vandemark Enterprises — 50 Years in Sacramento",
    description:
      "Paint. Paper. Fifty years on Harlin Drive. BuildZoom 95, top 22% of California licensed contractors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
