import type { JSX } from "react";
import type { Metadata } from "next";
import { Nunito, Geist } from "next/font/google";

import "./globals.css";
import { Navbar } from "./components";
import { Toaster } from "@/components/ui/toast";
import { AnimatedBackground } from "./components";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dan Silva | Software Engineer",
    template: "%s | Dan Silva",
  },
  description:
    "Dan Silva's personal portfolio. Software engineer specializing in front-end development, React, TypeScript, and modern web applications.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">): JSX.Element {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${geistSans.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>

      <body className="relative isolate flex min-h-dvh flex-col bg-black text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:p-4 focus:text-black"
        >
          Skip to main content
        </a>

        <AnimatedBackground />

        <Toaster>
          <Navbar />

          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
        </Toaster>
      </body>
    </html>
  );
}
