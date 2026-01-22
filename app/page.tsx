import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { GamePreview } from "@/components/sections/game-preview";
import { ZombieCarousel } from "@/components/sections/zombie-carousel";
import { WaitlistForm } from "@/components/sections/waitlist-form";
import { Recruitment } from "@/components/sections/recruitment";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Hero />
      <Features />
      <GamePreview />
      <ZombieCarousel />
      <WaitlistForm />
      <Recruitment />
      <Footer />
    </main>
  );
}
