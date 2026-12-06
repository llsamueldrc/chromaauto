import { CtaBand } from "@/components/shared/CtaBand";
import { Marquee } from "@/components/shared/Marquee";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Gallery />
      <PricingTeaser />
      <Testimonials />
      <CtaBand />
    </>
  );
}
