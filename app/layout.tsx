import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import AdvancedCursor from "@/components/advanced-cursor";
import MatrixBG from "@/components/matrix-bg";
import MountainBG from "@/components/mountain-bg";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CampusPulse - College Events & Hackathons",
  description:
    "Discover and register for the latest college events, hackathons, tech fests, cultural programs, and sports activities.",
  keywords: ["college events", "hackathons", "tech fest", "sports"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={inter.className}
        style={{
          cursor: "none",
          backgroundColor: "#020617",
          colorScheme: "dark",
        }}
      >
        {/* ⛰️ Mountains */}
        <MountainBG />

        {/* 🔢 Floating Matrix Characters */}
        <MatrixBG />

        {/* 🌐 Site Content */}
        <div style={{ position: "relative", zIndex: 10 }}>
          {children}
        </div>

        {/* 🖱️ Futuristic Cursor */}
        <AdvancedCursor />

        <Analytics />
      </body>
    </html>
  );
}
