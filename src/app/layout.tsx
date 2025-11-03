"use client";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import ToasterProvider from "@/components/ToasterProvider";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <html lang="en" className="dark">
      <body className={`${inter.className}`}>
        <div className="flex min-h-screen bg-black overflow-hidden">
          <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
          <div className="flex-1 flex flex-col min-w-0">
            <TopBar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
            <main className="flex-1 p-2 sm:p-3 overflow-auto">{children}</main>
          </div>
        </div>
        <ToasterProvider />
      </body>
    </html>
  );
}
