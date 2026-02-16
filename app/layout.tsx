import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeScript Mastery - Complete Guide for React, Next.js & Node.js Developers",
  description: "Master TypeScript quickly with practical examples. Learn everything you need for React, Next.js, and Node.js development.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">{children}</body>
    </html>
  );
}
