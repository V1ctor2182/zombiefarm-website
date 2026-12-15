"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RibbonButton } from "@/components/ui/ribbon-button";
import { RitualCircleIcon, CandleIcon, SkullIcon } from "@/components/icons";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: 0.2 + i * 0.12,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

// Decorative candle with enhanced glow
function DecorativeCandle({ className, delay = 0, size = 48 }: { className?: string; delay?: number; size?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay }}
    >
      <div className={shouldReduceMotion ? "" : "animate-candle"}>
        <CandleIcon size={size} className="text-gold-accent" />
      </div>
      {/* Multi-layered candle glow */}
      <div
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full blur-2xl"
        style={{ background: "rgba(255, 147, 53, 0.7)" }}
      />
      <div
        className="absolute -top-4 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full blur-xl"
        style={{ background: "rgba(255, 200, 100, 0.8)" }}
      />
    </motion.div>
  );
}

// Skull decoration with subtle animation
function SkullDecoration({ side, className = "" }: { side: "left" | "right"; className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, x: side === "left" ? -60 : 60, rotate: side === "left" ? -15 : 15 }}
      animate={{ opacity: 0.25, x: 0, rotate: side === "left" ? -5 : 5 }}
      transition={{ duration: 1.2, delay: 1 }}
    >
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [-3, 3, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <SkullIcon size={80} className="text-paper-cream drop-shadow-2xl" />
      </motion.div>
    </motion.div>
  );
}

// Ornate corner decoration
function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const positionClasses = {
    tl: "top-0 left-0",
    tr: "top-0 right-0 rotate-90",
    bl: "bottom-0 left-0 -rotate-90",
    br: "bottom-0 right-0 rotate-180",
  };

  return (
    <div className={`absolute w-16 h-16 ${positionClasses[position]}`}>
      <svg viewBox="0 0 64 64" className="w-full h-full text-gold-accent/40">
        <path
          d="M0 0 L64 0 L64 8 L8 8 L8 64 L0 64 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="8" cy="8" r="4" fill="currentColor" />
        <path
          d="M16 0 L16 16 L0 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export function Hero() {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Listen for trailer open events from navbar
  useEffect(() => {
    const handleOpenTrailer = () => setTrailerOpen(true);
    window.addEventListener("open-trailer", handleOpenTrailer);
    return () => window.removeEventListener("open-trailer", handleOpenTrailer);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Deep charcoal base */}
      <div className="absolute inset-0 bg-charcoal-dark" />

      {/* Full-bleed game art background - MORE PROMINENT */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/screenshots/farm-overview.png"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-40 pixel-art scale-110"
          style={{
            filter: "brightness(0.7) contrast(1.1) saturate(0.9)",
          }}
        />
        {/* Color overlay for mood */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(15,15,15,0.4) 0%, rgba(45,27,78,0.3) 50%, rgba(15,15,15,0.6) 100%)",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      {/* Ritual circle - larger, more prominent */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[1]"
        initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
        animate={{ opacity: 0.2, scale: 1, rotate: 0 }}
        transition={{ duration: 2, delay: 0.3 }}
      >
        <div className={shouldReduceMotion ? "" : "animate-ritual"}>
          <RitualCircleIcon size={700} className="text-crimson" />
        </div>
      </motion.div>

      {/* Secondary ritual circle - counter rotation */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[1]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 2, delay: 0.6 }}
      >
        <motion.div
          animate={shouldReduceMotion ? {} : { rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        >
          <RitualCircleIcon size={500} className="text-cyan-ice" />
        </motion.div>
      </motion.div>

      {/* Dramatic vignette */}
      <div className="absolute inset-0 vignette-dramatic pointer-events-none z-[2]" />

      {/* Heavy grain texture overlay */}
      <div className="absolute inset-0 texture-grain-heavy pointer-events-none z-[3]" />

      {/* Decorative candles - arranged symmetrically */}
      <DecorativeCandle className="bottom-24 left-8 md:left-20 lg:left-32" delay={1.2} size={56} />
      <DecorativeCandle className="bottom-24 right-8 md:right-20 lg:right-32" delay={1.4} size={56} />
      <DecorativeCandle className="top-32 left-12 md:left-28 hidden lg:block" delay={1.6} size={44} />
      <DecorativeCandle className="top-32 right-12 md:right-28 hidden lg:block" delay={1.8} size={44} />

      {/* Skull decorations - symmetrical */}
      <SkullDecoration side="left" className="top-1/3 left-4 md:left-8 lg:left-16 hidden md:block" />
      <SkullDecoration side="right" className="top-1/3 right-4 md:right-8 lg:right-16 hidden md:block" />

      {/* Main content with decorative frame */}
      <div className="relative z-10 container mx-auto px-4 py-20 pt-28">
        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Decorative frame border */}
          <div className="absolute inset-0 -m-4 md:-m-8 frame-ornate rounded-lg pointer-events-none" />

          {/* Corner ornaments */}
          <div className="absolute -top-4 -left-4 md:-top-8 md:-left-8">
            <CornerOrnament position="tl" />
          </div>
          <div className="absolute -top-4 -right-4 md:-top-8 md:-right-8">
            <CornerOrnament position="tr" />
          </div>
          <div className="absolute -bottom-4 -left-4 md:-bottom-8 md:-left-8">
            <CornerOrnament position="bl" />
          </div>
          <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8">
            <CornerOrnament position="br" />
          </div>

          {/* Content */}
          <div className="text-center py-8 md:py-12 px-4">
            {/* Status badge */}
            <motion.div
              custom={0}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal/90 border border-crimson/40 mb-8 shadow-deep"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crimson opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-crimson"></span>
              </span>
              <span className="text-sm text-paper-cream/90 tracking-widest uppercase font-bold">
                Coming Soon
              </span>
            </motion.div>

            {/* MASSIVE TITLE with poster typography */}
            <motion.h1
              custom={1}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="title-poster text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider mb-8 text-paper-cream"
            >
              Zombie Farm
            </motion.h1>

            {/* Angled tagline boxes */}
            <motion.div
              custom={2}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10"
            >
              <div
                className="texture-paper-stained px-6 py-3 shadow-deep transform -rotate-2"
                style={{ clipPath: "polygon(0 10%, 100% 0%, 100% 90%, 0% 100%)" }}
              >
                <span className="text-charcoal-dark font-bold text-lg tracking-wide">Grow Your Horde</span>
              </div>

              <span className="text-crimson text-4xl font-bold hidden sm:block" style={{ textShadow: "0 0 20px rgba(196, 30, 58, 0.6)" }}>✦</span>

              <div
                className="texture-paper-stained px-6 py-3 shadow-deep transform rotate-2"
                style={{ clipPath: "polygon(0 0%, 100% 10%, 100% 100%, 0% 90%)" }}
              >
                <span className="text-charcoal-dark font-bold text-lg tracking-wide">Conquer the Living</span>
              </div>
            </motion.div>

            {/* Subheadline with gothic styling */}
            <motion.p
              custom={3}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="text-xl sm:text-2xl text-paper-cream/80 mb-12 max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              Plant. Nurture. Unleash.
              <br />
              <span className="text-paper-cream/60 text-lg sm:text-xl">
                A farming sim that grows things better left buried.
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={4}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <RibbonButton
                size="lg"
                variant="crimson"
                glowing
                onClick={() => {
                  document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Join the Horde
              </RibbonButton>

              <RibbonButton
                size="lg"
                variant="charcoal"
                glowing={false}
                onClick={() => setTrailerOpen(true)}
              >
                <svg className="w-5 h-5 mr-2 inline" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                Watch Trailer
              </RibbonButton>
            </motion.div>

            {/* Social proof */}
            <motion.div
              custom={5}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="mt-10 text-paper-cream/60 text-sm tracking-wide"
            >
              <span className="text-cyan-ice font-bold text-base" style={{ textShadow: "0 0 10px rgba(0, 212, 255, 0.5)" }}>1,000+</span>
              {" "}souls already waiting in the dark
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-[4]"
        style={{
          background: "linear-gradient(to top, #0f0f0f 0%, #0f0f0f 20%, transparent 100%)",
        }}
      />

      {/* Trailer Dialog */}
      <Dialog open={trailerOpen} onOpenChange={setTrailerOpen}>
        <DialogContent className="sm:max-w-4xl bg-charcoal border-2 border-crimson/40 shadow-deep">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-creepster)] text-3xl text-paper-cream title-poster-sm">
              Zombie Farm Trailer
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-charcoal-dark rounded-lg flex items-center justify-center border border-gold-accent/20">
            <div className="text-center text-paper-cream/50">
              <svg className="w-20 h-20 mx-auto mb-4 text-crimson" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              <p className="text-lg" style={{ fontFamily: "var(--font-caveat)" }}>Trailer coming soon...</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
