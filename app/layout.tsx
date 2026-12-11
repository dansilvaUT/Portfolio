import { JSX } from "react";
import type { Metadata } from "next";
import { Nunito, Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components";
import { Toaster } from "@/components/ui/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dan Silva",
  description: "Dan Silva's personal portfolio",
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
      <body className="min-h-full flex flex-col bg-black">
        <Toaster>
          <Navbar />
          <main>{children}</main>
        </Toaster>
      </body>
    </html>
  );
}
