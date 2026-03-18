import type { Metadata } from "next";
import { Geist, Geist_Mono, Arimo, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SAASA B2E — Candidate Portal",
  description: "AI-powered job portal for candidates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${arimo.variable} ${inter.variable} antialiased`}
      >
        <div className="h-screen flex flex-col overflow-hidden">
          {/* Fixed-height header — never scrolls */}
          <Header />
          {/* Scrollable content area */}
          <div className="flex-1 overflow-y-auto min-h-0">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
