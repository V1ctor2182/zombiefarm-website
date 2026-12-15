import { Navbar } from "@/components/navigation/navbar";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { GamePreview } from "@/components/sections/game-preview";
import { ZombieCarousel } from "@/components/sections/zombie-carousel";
import { WaitlistForm } from "@/components/sections/waitlist-form";
import { Recruitment } from "@/components/sections/recruitment";
import { Footer } from "@/components/sections/footer";
import { DrippingSeparator } from "@/components/decorations/drip-separator";

export default function Home() {
  return (
    <>
      {/* Sticky Navigation */}
      <Navbar />

      <main className="min-h-screen overflow-hidden">
        {/* Hero Section */}
        <Hero />

        {/* Dripping separator - crimson blood drip with eyes */}
        <DrippingSeparator variant="crimson" showEyes />

        {/* Features Section */}
        <section id="features">
          <Features />
        </section>

        {/* Dripping separator - charcoal/shadow */}
        <DrippingSeparator variant="charcoal" />

        {/* Game Preview Section */}
        <GamePreview />

        {/* Dripping separator - shadow purple with eyes */}
        <DrippingSeparator variant="shadow" showEyes />

        {/* Zombie Carousel Section */}
        <section id="zombies">
          <ZombieCarousel />
        </section>

        {/* Dripping separator - crimson */}
        <DrippingSeparator variant="crimson" />

        {/* Waitlist Form Section */}
        <WaitlistForm />

        {/* Dripping separator - charcoal */}
        <DrippingSeparator variant="charcoal" />

        {/* Recruitment Section */}
        <section id="recruitment">
          <Recruitment />
        </section>

        {/* Final dripping separator before footer - crimson with eyes */}
        <DrippingSeparator variant="crimson" showEyes />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
