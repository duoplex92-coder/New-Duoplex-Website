import type { Metadata } from "next";
import { GlobalScrollAnimations } from "@/components/GlobalScrollAnimations";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Duoplex — Digitalize, Automate & Grow Your Business",
  description:
    "Duoplex builds high-converting websites, automates your business workflows, and grows your sales with performance marketing and full-service Amazon management.",
  icons: {
    icon: "/images/black-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans", geist.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <GlobalScrollAnimations />
      </body>
    </html>
  );
}
