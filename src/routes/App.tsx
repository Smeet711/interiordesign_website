import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Reels } from "@/components/Reels";
import { Portfolio } from "@/components/Portfolio";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Reviews } from "@/components/Reviews";
import { DMContact } from "@/components/DMContact";
import { LocationSection } from "@/components/LocationSection";
import { InstagramFeed } from "@/components/InstagramFeed";
import { StickyContactBar } from "@/components/StickyContactBar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function App() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Reels />
        <Portfolio />
        <BeforeAfter />
        <Reviews />
        <DMContact />
        <LocationSection />
        <InstagramFeed />
      </main>
      <Footer />
      <StickyContactBar />
    </div>
  );
}