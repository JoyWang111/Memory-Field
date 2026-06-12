import HeroSection from "@/components/home/HeroSection";
import FeaturedSeries from "@/components/home/FeaturedSeries";
import InspirationFragments from "@/components/home/InspirationFragments";
import GuestbookTeaser from "@/components/home/GuestbookTeaser";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSeries />
      <InspirationFragments />
      <GuestbookTeaser />
    </>
  );
}
