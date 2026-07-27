import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LinkedInFunnel } from "@/components/LinkedInFunnel";

export const metadata: Metadata = {
  title: "Free Growth Strategy Call — Duoplex.pro",
  description:
    "Book a free 30-minute strategy call with Duoplex. Websites, AI automation, performance ads, and Amazon growth — one partner measured by your revenue.",
  robots: { index: false, follow: false },
};

export default function LinkedInPage() {
  return (
    <>
      <Navbar />
      <main className="pt-0">
        <LinkedInFunnel />
      </main>
      <Footer />
    </>
  );
}
