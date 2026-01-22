"use client";

import { useRef, useState, useEffect, ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShamblerIcon,
  RunnerIcon,
  BruteIcon,
  SpitterIcon,
  GhoulIcon,
  LichIcon,
  MysteryIcon,
} from "@/components/icons";

interface ZombieType {
  name: string;
  description: string;
  rarity: string;
  color: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
}

const zombies: ZombieType[] = [
  {
    name: "Shambler",
    description: "Slow feet. Endless patience. The first out of the ground.",
    rarity: "Common",
    color: "#6B7280",
    Icon: ShamblerIcon,
  },
  {
    name: "Runner",
    description: "Too hungry to shamble. Too dead to tire.",
    rarity: "Common",
    color: "#4ADE80",
    Icon: RunnerIcon,
  },
  {
    name: "Brute",
    description: "Born from mass graves. Built for walls.",
    rarity: "Rare",
    color: "#3B82F6",
    Icon: BruteIcon,
  },
  {
    name: "Spitter",
    description: "The bile remembers being alive. It burns with the memory.",
    rarity: "Rare",
    color: "#A855F7",
    Icon: SpitterIcon,
  },
  {
    name: "Ghoul",
    description: "Climbs. Waits. Drops. Gone before the scream.",
    rarity: "Epic",
    color: "#EC4899",
    Icon: GhoulIcon,
  },
  {
    name: "Lich",
    description: "Once a necromancer. Now, necromancy itself.",
    rarity: "Legendary",
    color: "#F59E0B",
    Icon: LichIcon,
  },
  {
    name: "???",
    description: "Some things shouldn't exist. Grow one anyway.",
    rarity: "Mythic",
    color: "#DC2626",
    Icon: MysteryIcon,
  },
];

const rarityColors: Record<string, string> = {
  Common: "#6B7280",
  Rare: "#3B82F6",
  Epic: "#A855F7",
  Legendary: "#F59E0B",
  Mythic: "#DC2626",
};

export function ZombieCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener("scroll", checkScroll);
      return () => ref.removeEventListener("scroll", checkScroll);
    }
  }, []);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-vignette bg-grain">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A10] via-[#0B0A10] to-[#151022]" />

      {/* Subtle organic texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 30% 40%, rgba(168, 85, 247, 0.5) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 60%, rgba(74, 222, 128, 0.4) 0%, transparent 40%)
          `,
        }}
      />

      {/* Breathing ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#2D1B4E]/20 blur-3xl pointer-events-none animate-breathe-slow" />
      <div className="absolute top-1/3 -left-20 w-48 h-48 rounded-full bg-[#A855F7]/10 blur-3xl pointer-events-none animate-breathe" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/3 -right-20 w-56 h-56 rounded-full bg-[#4ADE80]/10 blur-3xl pointer-events-none animate-breathe-slow" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/20 text-[#A855F7] text-sm font-medium mb-4">
            The Risen
          </span>
          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-[#F5F5DC] tracking-wide mb-4">
            Know Your Dead
          </h2>
          <p className="text-[#F5F5DC]/60 text-lg max-w-xl mx-auto">
            Not all corpses rise equal. Learn what lurks in your fields.
          </p>
        </motion.div>

        {/* Mobile: Vertical list, Desktop: Horizontal scroll */}
        {isMobile ? (
          // Mobile vertical list
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-4 max-w-md mx-auto"
          >
            {zombies.map((zombie, index) => (
              <motion.div
                key={zombie.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-[#151022]/80 border-[#F5F5DC]/10">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${zombie.color}20` }}
                    >
                      <zombie.Icon size={32} className="text-[#F5F5DC]/80" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-[#F5F5DC]">{zombie.name}</h3>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${rarityColors[zombie.rarity]}20`,
                            color: rarityColors[zombie.rarity],
                          }}
                        >
                          {zombie.rarity}
                        </span>
                      </div>
                      <p className="text-sm text-[#F5F5DC]/60">{zombie.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          // Desktop horizontal carousel
          <div className="relative">
            {/* Scroll buttons */}
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#151022]/90 border border-[#F5F5DC]/20 flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "opacity-100 hover:bg-[#2D1B4E] hover:border-[#4ADE80]/50"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <svg className="w-5 h-5 text-[#F5F5DC]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#151022]/90 border border-[#F5F5DC]/20 flex items-center justify-center transition-all ${
                canScrollRight
                  ? "opacity-100 hover:bg-[#2D1B4E] hover:border-[#4ADE80]/50"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <svg className="w-5 h-5 text-[#F5F5DC]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0B0A10] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0B0A10] to-transparent z-10 pointer-events-none" />

            {/* Scrollable container */}
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide px-8 py-4 -mx-8 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {zombies.map((zombie, index) => (
                <motion.div
                  key={zombie.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="snap-center"
                >
                  <Card className="group w-[220px] shrink-0 bg-[#151022]/80 border-[#F5F5DC]/10 hover:border-[#4ADE80]/30 transition-all duration-300 overflow-hidden backdrop-blur-sm">
                    {/* Glow effect - enhanced */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 30%, ${zombie.color}30 0%, transparent 60%)`,
                        boxShadow: `0 15px 50px ${zombie.color}15`,
                      }}
                    />

                    <CardContent className="p-6 text-center relative">
                      {/* Icon/Avatar */}
                      <motion.div
                        className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${zombie.color}15` }}
                        whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 0.3 }}
                      >
                        <zombie.Icon size={48} className="text-[#F5F5DC]/80" />
                      </motion.div>

                      {/* Rarity badge */}
                      <span
                        className="inline-block text-xs px-3 py-1 rounded-full mb-3"
                        style={{
                          backgroundColor: `${rarityColors[zombie.rarity]}20`,
                          color: rarityColors[zombie.rarity],
                        }}
                      >
                        {zombie.rarity}
                      </span>

                      {/* Name */}
                      <h3 className="font-bold text-lg text-[#F5F5DC] mb-2 group-hover:text-[#4ADE80] transition-colors">
                        {zombie.name}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-[#F5F5DC]/60 leading-relaxed">
                        {zombie.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
