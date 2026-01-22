"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState, useMemo } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  SkullIcon,
  ZombieFaceIcon,
  GravestoneIcon,
  BoneIcon,
} from "@/components/icons";

// Floating particles component for ambient atmosphere
function FloatingParticles({ count = 8 }: { count?: number }) {
  const particles = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${10 + (i * 12) % 80}%`,
      delay: `${i * 1.5}s`,
      duration: `${10 + (i % 4) * 2}s`,
      size: 2 + (i % 3),
    })),
    [count]
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

// Occult decorative circles
function OccultDecoration() {
  return (
    <>
      <div
        className="occult-circle hidden md:block animate-breathe-slow"
        style={{
          width: '500px',
          height: '500px',
          top: '10%',
          right: '-200px',
        }}
      />
      <div
        className="occult-circle hidden lg:block animate-breathe-slow"
        style={{
          width: '400px',
          height: '400px',
          bottom: '20%',
          left: '-150px',
          animationDelay: '2s',
        }}
      />
    </>
  );
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.3 + i * 0.15,
      ease: "easeOut" as const,
    },
  }),
};

const zombieHandVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 1.2,
      delay: 0.8 + i * 0.2,
      ease: "easeOut" as const,
    },
  }),
};

function ZombieHand({ className, delay }: { className?: string; delay: number }) {
  return (
    <motion.div
      custom={delay}
      variants={zombieHandVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <motion.svg
        viewBox="0 0 100 200"
        className="w-full h-full fill-current text-[#1E1631] opacity-60"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.5 }}
      >
        {/* Zombie arm rising from ground */}
        <path d="M45 200 L45 120 Q40 100 35 90 L30 70 Q28 60 32 55 L35 50 Q38 45 35 40 L32 30 Q30 20 35 15 L40 10 Q45 5 50 10 L55 15 Q60 20 58 30 L55 40 Q52 45 55 50 L58 55 Q62 60 60 70 L55 90 Q50 100 55 120 L55 200 Z" />
        {/* Ground line */}
        <ellipse cx="50" cy="195" rx="30" ry="8" className="fill-[#151022]" />
      </motion.svg>
    </motion.div>
  );
}

function GlowingOrb({ className, color, delay }: { className?: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay }}
      className={className}
    >
      <motion.div
        className="rounded-full blur-3xl"
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: color,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}

export function Hero() {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-vignette bg-grain">
      {/* Atmospheric screenshot background */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/assets/screenshots/farm-overview.png"
          alt=""
          fill
          className="bg-screenshot-atmosphere-hero object-cover pixel-art bg-fade-mask-radial"
          priority={false}
          aria-hidden="true"
        />
      </div>

      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A10]/80 via-[#0B0A10]/70 to-[#151022]/90" />

      {/* Fog effects */}
      <div className="fog-layer" />
      <div className="fog-layer-2" />

      {/* Occult decorations */}
      <OccultDecoration />

      {/* Floating particles */}
      {!shouldReduceMotion && <FloatingParticles count={10} />}

      {/* Glowing orbs with breathing animation */}
      <GlowingOrb
        className="absolute w-96 h-96 -top-20 -left-20 animate-breathe-slow"
        color="rgba(45, 27, 78, 0.6)"
        delay={0.5}
      />
      <GlowingOrb
        className="absolute w-64 h-64 top-1/3 -right-10 animate-breathe"
        color="rgba(74, 222, 128, 0.15)"
        delay={0.8}
      />
      <GlowingOrb
        className="absolute w-80 h-80 bottom-0 left-1/4 animate-breathe-slow"
        color="rgba(147, 197, 253, 0.1)"
        delay={1.1}
      />

      {/* Zombie hands rising from bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none">
        <ZombieHand className="absolute bottom-0 left-[5%] w-16 h-32 md:w-20 md:h-40" delay={0} />
        <ZombieHand className="absolute bottom-0 left-[15%] w-12 h-24 md:w-16 md:h-32" delay={1} />
        <ZombieHand className="absolute bottom-0 right-[8%] w-14 h-28 md:w-18 md:h-36" delay={2} />
        <ZombieHand className="absolute bottom-0 right-[20%] w-10 h-20 md:w-14 md:h-28" delay={3} />
      </div>

      {/* Ground gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#151022] to-transparent pointer-events-none" />

      {/* Main content */}
      <div className="relative z-20 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1631]/80 border border-[#4ADE80]/20 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ADE80]"></span>
            </span>
            <span className="text-sm text-[#F5F5DC]/80 tracking-wide">Coming Soon</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="font-[family-name:var(--font-creepster)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider mb-6"
          >
            <span className="block text-[#F5F5DC]">Grow Your Horde.</span>
            <span className="block gradient-text">Conquer the Living.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="text-lg sm:text-xl md:text-2xl text-[#F5F5DC]/70 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Plant. Nurture. Unleash.
            <span className="hidden sm:inline"> A farming sim that grows things better left buried.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              className="glow-toxic animate-pulse-glow bg-[#4ADE80] hover:bg-[#3FCF70] text-[#0B0A10] font-bold text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
              onClick={() => {
                document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Join the Waitlist
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#F5F5DC]/20 text-[#F5F5DC] hover:bg-[#F5F5DC]/10 font-medium text-lg px-8 py-6 rounded-full transition-all duration-300"
              onClick={() => setTrailerOpen(true)}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              Watch Trailer
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            custom={4}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 flex items-center justify-center gap-2 text-[#F5F5DC]/50"
          >
            <div className="flex -space-x-2">
              {[SkullIcon, ZombieFaceIcon, GravestoneIcon, BoneIcon].map((Icon, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2D1B4E] to-[#4ADE80]/30 border-2 border-[#0B0A10] flex items-center justify-center"
                >
                  <Icon size={16} className="text-[#F5F5DC]/70" />
                </div>
              ))}
            </div>
            <span className="text-sm ml-2">1,000+ souls waiting in the dark</span>
          </motion.div>

          {/* Game Screenshot Preview */}
          <motion.div
            custom={5}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mt-16 relative max-w-3xl mx-auto"
          >
            {/* Glow effect */}
            <div className="absolute -inset-3 bg-gradient-to-r from-[#4ADE80]/20 via-[#2D1B4E]/30 to-[#4ADE80]/20 rounded-2xl blur-xl" />

            {/* Screenshot container with aspect ratio */}
            <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-[#F5F5DC]/10 bg-black/30">
              <Image
                src="/assets/screenshots/farm-overview.png"
                alt="Zombie Farm gameplay - manage your undead farm with zombie plots and dark buildings"
                width={800}
                height={450}
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-full object-contain pixel-art"
              />
            </div>

            {/* Caption */}
            <p className="text-center text-[#F5F5DC]/40 text-sm mt-3">
              The harvest never sleeps
            </p>
          </motion.div>
        </div>
      </div>

      {/* Trailer Dialog */}
      <Dialog open={trailerOpen} onOpenChange={setTrailerOpen}>
        <DialogContent className="sm:max-w-4xl bg-[#0B0A10] border-[#2D1B4E]">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-creepster)] text-2xl text-[#F5F5DC]">
              Zombie Farm Trailer
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-[#151022] rounded-lg flex items-center justify-center">
            {/* Placeholder for YouTube embed - replace VIDEO_ID with actual ID */}
            <div className="text-center text-[#F5F5DC]/50">
              <svg className="w-16 h-16 mx-auto mb-4 text-[#4ADE80]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              <p>Trailer coming soon...</p>
              <p className="text-sm mt-2 text-[#F5F5DC]/30">
                Replace with: &lt;iframe src=&quot;https://youtube.com/embed/VIDEO_ID&quot; /&gt;
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
