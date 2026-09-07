import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { CoreServices } from "@/components/CoreServices";
import { FinalChoice } from "@/components/FinalChoice";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "360° Digital Solutions — Duoplex.pro",
  description:
    "Website design and development, UI/UX, AI voice agents, workflow automation, AI search optimization, e-commerce, and Amazon growth — every digital service your business needs under one partner.",
  alternates: { canonical: "/core-services" },
  openGraph: {
    type: "website",
    url: "/core-services",
    title: "360° Digital Solutions — Duoplex",
    description:
      "Website design and development, UI/UX, AI voice agents, workflow automation, AI search optimization, e-commerce, and Amazon growth — under one partner.",
  },
};

export default function CoreServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <CoreServices />
        <FinalChoice />
      </main>
      <Footer />
    </>
  );
}
