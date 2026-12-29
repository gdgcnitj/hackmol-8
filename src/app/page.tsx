import HomeSectionScroller from "@/components/layout/HomeSectionScroller";
import ClashLoader from "@/components/ui/ClashLoader";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Timeline from "@/components/landing/Timeline";
import Tracks from "@/components/landing/Tracks";
import Prizes from "@/components/landing/Prizes";
import Sponsors from "@/components/landing/Sponsors";
import Judges from "@/components/landing/Judges";
import Team from "@/components/landing/Team";
import FAQ from "@/components/landing/FAQ";

export default function Home() {
  return (
    <div className="flex flex-col">
      <ClashLoader />
      <HomeSectionScroller />
      <Hero />
      <About />
      <Timeline />
      <Tracks />
      <Prizes />
      <Sponsors />
      <Judges />
      <Team />
      <FAQ />
    </div>
  );
}
