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
          content="Full Stack Developer from Bangladesh specializing in MERN stack, Next.js, and AI integration. Available for remote work worldwide. Real client projects. 100% Job Success on Upwork."
        />
        <meta
          name="keywords"
          content="MERN stack developer, Next.js developer, Full Stack developer Bangladesh, Remote developer, React developer, Node.js developer, AI integration, Hasan Rifat"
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
