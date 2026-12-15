"use client";

import { useRef, useState, useEffect, ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PolaroidFrame } from "@/components/decorations/paper-frame";
import { SmokyBackground } from "@/components/decorations/smoky-blob";
import { WaxSealIcon, SkullIcon } from "@/components/icons";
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
    color: "#c41e3a",
    Icon: MysteryIcon,
  },
];

const rarityColors: Record<string, string> = {
  Common: "#6B7280",
  Rare: "#3B82F6",
  Epic: "#A855F7",
  Legendary: "#F59E0B",
  Mythic: "#c41e3a",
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
      const scrollAmount = direction === "left" ? -280 : 280;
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
    <section className="relative py-24 md:py-32 overflow-hidden bg-charcoal-dark">
      {/* Smoky atmospheric background */}
      <SmokyBackground variant="dark" />

      {/* Decorative skull accents */}
      <div className="absolute top-20 left-8 opacity-10 hidden lg:block">
        <SkullIcon size={48} className="text-paper-cream" />
      </div>
      <div className="absolute bottom-20 right-8 opacity-10 hidden lg:block">
        <SkullIcon size={48} className="text-paper-cream" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal/80 border border-purple-500/30 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span>
            </span>
            <span className="text-sm text-paper-cream/80 tracking-wide uppercase font-semibold">
              The Risen
            </span>
          </span>

          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-paper-cream tracking-wider mb-4">
            Know Your Dead
          </h2>
          <p className="text-paper-cream/60 text-lg max-w-xl mx-auto">
            Not all corpses rise equal. Learn what lurks in your fields.
          </p>
        </motion.div>

        {/* Mobile: Vertical list, Desktop: Horizontal scroll */}
        {isMobile ? (
          // Mobile vertical list with polaroid styling
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-6 max-w-sm mx-auto"
          >
            {zombies.map((zombie, index) => (
              <motion.div
                key={zombie.name}
                initial={{ opacity: 0, y: 20, rotate: index % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -2 : 2 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <PolaroidFrame label={zombie.name} className="mx-auto">
                  <div className="relative aspect-square w-full">
                    {/* Icon container */}
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at center, ${zombie.color}30 0%, transparent 70%)`,
                      }}
                    >
                      <zombie.Icon size={80} className="text-paper-cream/80" />
                    </div>

                    {/* Wax seal rarity badge */}
                    <div className="absolute -top-2 -right-2">
                      <div className="relative">
                        <WaxSealIcon
                          size={48}
                          className="drop-shadow-lg"
                          style={{ color: rarityColors[zombie.rarity] }}
                        />
                        <span
                          className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white"
                          style={{ paddingTop: "2px" }}
                        >
                          {zombie.rarity.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                </PolaroidFrame>

                {/* Description below polaroid */}
                <p
                  className="text-center text-paper-cream/50 text-sm mt-2 px-4"
                  style={{ fontFamily: "var(--font-caveat)", fontSize: "1rem" }}
                >
                  &quot;{zombie.description}&quot;
                </p>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          // Desktop horizontal carousel with polaroid frames
          <div className="relative">
            {/* Scroll buttons - styled as paper/vintage */}
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-paper-cream border-2 border-gold-accent flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "opacity-100 hover:scale-110 hover:shadow-lg"
                  : "opacity-0 pointer-events-none"
              }`}
              style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.3)" }}
            >
              <svg className="w-5 h-5 text-charcoal-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-paper-cream border-2 border-gold-accent flex items-center justify-center transition-all ${
                canScrollRight
                  ? "opacity-100 hover:scale-110 hover:shadow-lg"
                  : "opacity-0 pointer-events-none"
              }`}
              style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.3)" }}
            >
              <svg className="w-5 h-5 text-charcoal-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-charcoal-dark to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-charcoal-dark to-transparent z-10 pointer-events-none" />

            {/* Scrollable container */}
            <div
              ref={scrollRef}
              className="flex gap-8 overflow-x-auto scrollbar-hide px-12 py-8 -mx-8 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {zombies.map((zombie, index) => (
                <motion.div
                  key={zombie.name}
                  initial={{ opacity: 0, y: 30, rotate: (index % 3 - 1) * 3 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: (index % 3 - 1) * 3,
                  }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -10,
                          rotate: 0,
                          transition: { duration: 0.3 },
                        }
                  }
                  className="snap-center shrink-0"
                >
                  <div className="relative">
                    <PolaroidFrame label={zombie.name} className="w-[200px]">
                      <div className="relative aspect-square w-full">
                        {/* Icon container with glow */}
                        <div
                          className="absolute inset-0 flex items-center justify-center"
                          style={{
                            background: `radial-gradient(circle at center, ${zombie.color}40 0%, ${zombie.color}10 50%, transparent 70%)`,
                          }}
                        >
                          <zombie.Icon size={72} className="text-paper-cream/90" />
                        </div>

                        {/* Wax seal rarity badge */}
                        <div className="absolute -top-3 -right-3 z-10">
                          <div className="relative">
                            <WaxSealIcon
                              size={44}
                              className="drop-shadow-lg"
                              style={{ color: rarityColors[zombie.rarity] }}
                            />
                            <span
                              className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white drop-shadow"
                              style={{ paddingTop: "2px" }}
                            >
                              {zombie.rarity.charAt(0)}
                            </span>
                          </div>
                        </div>

                        {/* Vintage corner decoration */}
                        <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-gold-accent/30" />
                        <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-gold-accent/30" />
                      </div>
                    </PolaroidFrame>

                    {/* Description tooltip on hover */}
                    <motion.div
                      className="absolute -bottom-2 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <p
                        className="text-paper-cream/60 text-sm px-2 mt-2"
                        style={{ fontFamily: "var(--font-caveat)", fontSize: "0.95rem" }}
                      >
                        &quot;{zombie.description}&quot;
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative string/rope above polaroids */}
            <div
              className="absolute top-0 left-12 right-12 h-1 pointer-events-none hidden xl:block"
              style={{
                background: "linear-gradient(90deg, transparent, #8B7355 10%, #8B7355 90%, transparent)",
                transform: "translateY(-20px)",
              }}
            />
          </div>
        )}

        {/* Rarity legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {Object.entries(rarityColors).map(([rarity, color]) => (
            <div
              key={rarity}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal/60 border border-paper-cream/10"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-sm text-paper-cream/60">{rarity}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
