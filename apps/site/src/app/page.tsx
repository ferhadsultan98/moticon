import { Hero } from "@/components/Hero";
import { IconBrowser } from "@/components/IconBrowser";
import { Showcase } from "@/components/Showcase";
import { ThreeShowcase } from "@/components/three/ThreeShowcase";
import { Features } from "@/components/Features";
import { ShipIt } from "@/components/ShipIt";
import { SupportSection } from "@/components/SupportSection";
import { AgentSection } from "@/components/AgentSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="icons" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6" aria-label="All icons">
        <IconBrowser limit={30} />
      </section>
      <ThreeShowcase />
      <Showcase />
      <Features />
      <ShipIt />
      <AgentSection />
      <SupportSection />
      <Footer />
    </>
  );
}
