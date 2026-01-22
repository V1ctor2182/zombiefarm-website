"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12">
        {/* Seedling/Plant icon */}
        <path
          d="M32 58 L32 35 M32 35 C32 35 20 35 20 22 C20 12 32 12 32 22 M32 35 C32 35 44 35 44 22 C44 12 32 12 32 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="32" cy="58" r="4" fill="currentColor" />
        {/* Drops */}
        <path d="M15 28 Q13 35 15 38 Q17 35 15 28" fill="#DC2626" />
        <path d="M49 30 Q47 37 49 40 Q51 37 49 30" fill="#DC2626" />
      </svg>
    ),
    title: "Sow the Restless",
    description:
      "Blood feeds the roots. Moonlight stirs the soil. Watch limbs push through the dirt—your crop is waking.",
    color: "#4ADE80",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12">
        {/* Castle/Building icon */}
        <rect x="12" y="30" width="40" height="28" fill="currentColor" opacity="0.3" />
        <rect x="12" y="30" width="10" height="28" fill="currentColor" opacity="0.5" />
        <rect x="42" y="30" width="10" height="28" fill="currentColor" opacity="0.5" />
        {/* Towers */}
        <rect x="8" y="18" width="12" height="12" fill="currentColor" />
        <rect x="44" y="18" width="12" height="12" fill="currentColor" />
        {/* Battlements */}
        <rect x="8" y="14" width="4" height="4" fill="currentColor" />
        <rect x="16" y="14" width="4" height="4" fill="currentColor" />
        <rect x="44" y="14" width="4" height="4" fill="currentColor" />
        <rect x="52" y="14" width="4" height="4" fill="currentColor" />
        {/* Door */}
        <path d="M28 58 L28 42 Q32 38 36 42 L36 58" fill="#0B0A10" />
        {/* Skull decoration */}
        <circle cx="32" cy="36" r="3" fill="#0B0A10" />
      </svg>
    ),
    title: "Raise Your Necropolis",
    description:
      "Stack crypts against the sky. Dig labs into the deep. This land bends to your design—and your dead.",
    color: "#93C5FD",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12">
        {/* Sword and zombies */}
        <path
          d="M10 54 L28 36 L32 40 L14 58 L10 54"
          fill="currentColor"
          opacity="0.8"
        />
        <rect x="28" y="10" width="4" height="30" fill="currentColor" transform="rotate(-45 30 25)" />
        <rect x="22" y="16" width="16" height="4" fill="currentColor" transform="rotate(-45 30 18)" />
        {/* Zombie silhouettes */}
        <circle cx="48" cy="20" r="6" fill="currentColor" opacity="0.4" />
        <rect x="45" y="26" width="6" height="14" fill="currentColor" opacity="0.4" />
        <circle cx="54" cy="32" r="5" fill="currentColor" opacity="0.3" />
        <rect x="51" y="37" width="6" height="12" fill="currentColor" opacity="0.3" />
      </svg>
    ),
    title: "March on the Living",
    description:
      "Walls crumble. Torches fall. Your horde doesn't negotiate—it arrives.",
    color: "#DC2626",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" className="w-12 h-12">
        {/* DNA/Mutation helix */}
        <path
          d="M20 10 Q32 20 44 10 M20 22 Q32 32 44 22 M20 34 Q32 44 44 34 M20 46 Q32 56 44 46"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Connecting lines */}
        <line x1="24" y1="14" x2="40" y2="14" stroke="currentColor" strokeWidth="2" />
        <line x1="24" y1="26" x2="40" y2="26" stroke="currentColor" strokeWidth="2" />
        <line x1="24" y1="38" x2="40" y2="38" stroke="currentColor" strokeWidth="2" />
        <line x1="24" y1="50" x2="40" y2="50" stroke="currentColor" strokeWidth="2" />
        {/* Glow dots */}
        <circle cx="32" cy="14" r="3" fill="#4ADE80" />
        <circle cx="32" cy="38" r="3" fill="#4ADE80" />
      </svg>
    ),
    title: "Twist the Flesh",
    description:
      "Stitch. Splice. See what survives. The lab doesn't create monsters—it reveals them.",
    color: "#A855F7",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  },
};

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden bg-vignette bg-grain">
      {/* Atmospheric combat screenshot background with parallax */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ y: shouldReduceMotion ? 0 : backgroundY }}
      >
        <Image
          src="/assets/screenshots/combat-side-scroller.png"
          alt=""
          fill
          className="bg-screenshot-atmosphere object-cover pixel-art bg-fade-mask-radial"
          aria-hidden="true"
        />
      </motion.div>

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#151022]/90 via-[#0B0A10]/85 to-[#0B0A10]/90" />

      {/* Subtle organic texture - replacing grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 30%, rgba(74, 222, 128, 0.4) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(147, 197, 253, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(220, 38, 38, 0.2) 0%, transparent 40%)
          `,
        }}
      />

      {/* Breathing ambient glows */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 rounded-full bg-[#4ADE80]/10 blur-3xl animate-breathe-slow pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-[#2D1B4E]/30 blur-3xl animate-breathe pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#2D1B4E]/50 border border-[#4ADE80]/20 text-[#4ADE80] text-sm font-medium mb-4">
            Core Gameplay
          </span>
          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-[#F5F5DC] tracking-wide mb-4">
            Tend What Others Bury
          </h2>
          <p className="text-[#F5F5DC]/60 text-lg md:text-xl max-w-2xl mx-auto">
            No sun. No soil. Just graves—and what crawls out of them.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? {} : { y: -4, transition: { duration: 0.2 } }}
            >
              <Card className="group relative bg-[#151022]/80 border-[#F5F5DC]/10 hover:border-[#4ADE80]/30 transition-all duration-500 overflow-hidden h-full backdrop-blur-sm">
                {/* Hover glow effect - enhanced */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${feature.color}25 0%, transparent 60%)`,
                    boxShadow: `inset 0 1px 0 0 ${feature.color}30`,
                  }}
                />

                <CardContent className="relative p-6 md:p-8">
                  {/* Icon container */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${feature.color}15`,
                      color: feature.color,
                    }}
                  >
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-bold text-[#F5F5DC] mb-3 group-hover:text-[#4ADE80] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-[#F5F5DC]/60 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Corner decoration */}
                  <div
                    className="absolute top-0 right-0 w-20 h-20 opacity-10"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color} 0%, transparent 50%)`,
                    }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
