import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Industries from "@/components/Industries";
import SegmentsCards from "@/components/SegmentsCards";
import Values from "@/components/Values";
import PartnerCTA from "@/components/PartnerCTA";
import StatBand from "@/components/StatBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Industries />
      <SegmentsCards />
      <StatBand />
      <Values />
      <PartnerCTA />
    </>
  );
}
