import Hero from "@/components/Hero";
import SegmentsCards from "@/components/SegmentsCards";
import Industries from "@/components/Industries";
import PartnerCTA from "@/components/PartnerCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SegmentsCards />
      <Industries />
      <PartnerCTA
        title={
          <>
            Partner in thought. <span className="hl">Expert in execution.</span>
          </>
        }
        copy="If you are a global manufacturer looking for an India distribution partner, or a domestic brand looking for quality ingredients, we would like to hear from you."
      />
    </>
  );
}
