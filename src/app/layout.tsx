import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";

// Fallback for non-Apple devices. Apple devices render the system font (SF Pro) first.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const description = `${profile.name} is a Lead Video Editor and Content Creator in ${profile.city}, editing branded, marketing, promotional, social, and corporate video in Premiere Pro and After Effects.`;

export const metadata: Metadata = {
  title: `${profile.name} — Professional Video Editor`,
  description,
  keywords: [
    "Sai Pramod",
    "Professional Video Editor",
    "Video Editor",
    "Lead Video Editor",
    "Hyderabad Video Editor",
    "Premiere Pro",
    "After Effects",
    "AI Video",
    "Content Creator",
  ],
  authors: [{ name: profile.name }],
  robots: "index, follow",
  openGraph: {
    title: `${profile.name} — Professional Video Editor`,
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Professional Video Editor`,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-footnote focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
