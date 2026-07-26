import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HeroStats } from "@/components/HeroStats";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { ProofMatrix } from "@/components/ProofMatrix";
import { Testimonials } from "@/components/Testimonials";
import { FinalChoice } from "@/components/FinalChoice";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HeroStats />
        <Services />
        <Work />
        <Process />
        <ProofMatrix />
        <Testimonials />
        <FinalChoice />
      </main>
      <Footer />
    </>
  );
}
