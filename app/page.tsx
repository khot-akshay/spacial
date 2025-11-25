import { CountdownSection } from "@/components/CountdownSection";
import { Footer } from "@/components/Footer";
import { FunFactsSection } from "@/components/FunFactsSection";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { LoveLetterSection } from "@/components/LoveLetterSection";
import { Navbar } from "@/components/Navbar";
import { SurpriseMoment } from "@/components/SurpriseMoment";
import { TimelineSection } from "@/components/TimelineSection";
import { AnniversaryCelebration } from "@/components/AnniversaryCelebration";
import { AutoPlaySong } from "@/components/AutoPlaySong";

export default function Home() {
  return (
    <main className="relative">
      <AutoPlaySong />
      <Navbar />
      <HeroSection />
      <AnniversaryCelebration />

      {/* <CountdownSection /> */}
      {/* <TimelineSection /> */}
      <GallerySection />
      <LoveLetterSection />
      {/* <FunFactsSection /> */}
      {/* <SurpriseMoment /> */}
      <Footer />
    </main>
  );
}


