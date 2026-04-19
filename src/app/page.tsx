import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SegmentsCards from "@/components/SegmentsCards";
import Values from "@/components/Values";
import Compendium from "@/components/Compendium";
import PartnerCTA from "@/components/PartnerCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <SegmentsCards />
      <Values />
      <Compendium />
      <PartnerCTA />
    </>
  );
}
