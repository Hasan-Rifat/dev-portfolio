"use client";
import Curser from "@/components/shared/Curser";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Nav from "@/components/shared/Nav";
import { useEffect } from "react";
import Head from "next/head";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Hasan Rifat — Full Stack MERN &amp; Next.js Developer</title>
        <meta
          name="description"
          content="Hasan Rifat — Full Stack MERN & Next.js Developer from Bangladesh. Available for remote work worldwide. Specialized in AI integration, SaaS platforms, and business web applications."
        />
      </head>
      <body>
        <ThemeProvider defaultTheme="dark" attribute="class">
          <Curser />
          <Nav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
