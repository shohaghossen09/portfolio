import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/portfolio/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alexandre Moreau — Creative Developer & Designer",
  description:
    "Crafting digital experiences at the intersection of design and technology. Portfolio of Alexandre Moreau — UI/UX Designer, Creative Developer, based in Zurich, Switzerland.",
  keywords: [
    "Creative Developer",
    "UI/UX Designer",
    "Portfolio",
    "Web Design",
    "React",
    "Next.js",
    "Zurich",
    "Switzerland",
    "Minimalist Design",
  ],
  authors: [{ name: "Alexandre Moreau" }],
  openGraph: {
    title: "Alexandre Moreau — Creative Developer & Designer",
    description:
      "Crafting premium digital experiences at the intersection of design and technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
