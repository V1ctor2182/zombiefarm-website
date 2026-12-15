"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { PaperFrame } from "@/components/decorations/paper-frame";
import { SmokyPanel } from "@/components/decorations/smoky-blob";
import { DrippingSeparator } from "@/components/decorations/drip-separator";
import { CandleIcon, RitualCircleIcon } from "@/components/icons";

// Occult pattern background SVG
function OccultPatternBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="occult-pattern"
            x="0"
            y="0"
            width="200"
            height="200"
            patternUnits="userSpaceOnUse"
          >
            {/* Pentagram */}
            <g transform="translate(100, 100)" stroke="#c41e3a" strokeWidth="1" fill="none">
              <circle r="40" />
              <polygon
                points="0,-40 11.76,32.36 -38.04,-12.36 38.04,-12.36 -11.76,32.36"
              />
            </g>
            {/* Small crosses at corners */}
            <g stroke="#d4a574" strokeWidth="0.5" fill="none">
              <line x1="20" y1="10" x2="20" y2="30" />
              <line x1="10" y1="20" x2="30" y2="20" />
              <line x1="180" y1="170" x2="180" y2="190" />
              <line x1="170" y1="180" x2="190" y2="180" />
            </g>
            {/* Eye symbol */}
            <g transform="translate(50, 150)" stroke="#00d4ff" strokeWidth="0.5" fill="none">
              <ellipse rx="15" ry="8" />
              <circle r="5" fill="#00d4ff" opacity="0.3" />
            </g>
            {/* Mini ritual circle */}
            <g transform="translate(150, 50)" stroke="#c41e3a" strokeWidth="0.5" fill="none">
              <circle r="12" />
              <circle r="8" />
              <circle r="2" fill="#c41e3a" opacity="0.3" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#occult-pattern)" />
      </svg>
    </div>
  );
}

// Zombie silhouette decoration for edges
function ZombieSilhouette({ position }: { position: "left" | "right" }) {
  const isLeft = position === "left";

  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none ${
        isLeft ? "left-0" : "right-0"
      }`}
      style={{
        width: "120px",
        height: "300px",
        opacity: 0.08,
        transform: `translateY(-50%) ${isLeft ? "" : "scaleX(-1)"}`,
      }}
    >
      <svg
        viewBox="0 0 100 250"
        fill="currentColor"
        className="w-full h-full text-paper-cream"
      >
        {/* Stylized zombie silhouette */}
        <path
          d={`
            M50,10
            C60,10 70,20 72,35
            C74,50 68,60 70,70
            L80,75
            L85,85
            L78,90
            L82,130
            L75,140
            C78,160 82,180 85,200
            L80,210
            L70,210
            L65,180
            L60,210
            L50,210
            L45,180
            L40,210
            L30,210
            L25,200
            C28,180 32,160 35,140
            L28,130
            L32,90
            L25,85
            L30,75
            L40,70
            C42,60 36,50 38,35
            C40,20 40,10 50,10
            Z
            M42,25
            C44,25 46,27 46,30
            C46,33 44,35 42,35
            C40,35 38,33 38,30
            C38,27 40,25 42,25
            M58,25
            C60,25 62,27 62,30
            C62,33 60,35 58,35
            C56,35 54,33 54,30
            C54,27 56,25 58,25
          `}
        />
        {/* Raised arms */}
        <path
          d={`
            M30,75
            L15,50
            L10,55
            L8,45
            L12,42
            L5,35
            L15,38
            L20,45
            L32,68
            M70,75
            L85,50
            L90,55
            L92,45
            L88,42
            L95,35
            L85,38
            L80,45
            L68,68
          `}
        />
      </svg>
    </div>
  );
}

interface Feature {
  title: string;
  description: string;
  caption: string;
  screenshot: string;
  accentColor: string;
}

const features: Feature[] = [
  {
    title: "Sow the Restless",
    description:
      "Blood feeds the roots. Moonlight stirs the soil. Watch limbs push through the dirt—your crop is waking. Each zombie strain requires different cultivation rituals, from fresh graves to ancient burial grounds.",
    caption: "Your farm awaits its harvest...",
    screenshot: "/assets/screenshots/farm-overview.png",
    accentColor: "#4ADE80",
  },
  {
    title: "Raise Your Necropolis",
    description:
      "Stack crypts against the sky. Dig labs into the deep. This land bends to your design—and your dead. Build processing facilities, mutation chambers, and barracks for your growing army.",
    caption: "A kingdom of the departed",
    screenshot: "/assets/screenshots/world-map.png",
    accentColor: "#00d4ff",
  },
  {
    title: "March on the Living",
    description:
      "Walls crumble. Torches fall. Your horde doesn't negotiate—it arrives. Command tactical sieges against human settlements, turning their defenses into your next wave of undead soldiers.",
    caption: "They never stood a chance",
    screenshot: "/assets/screenshots/combat-side-scroller.png",
    accentColor: "#c41e3a",
  },
];

const sceneVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  },
};

const floatVariants = {
  animate: {
    y: [-5, 5, -5],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

export function Features() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-charcoal-dark">
      {/* Occult pattern background */}
      <OccultPatternBackground />

      {/* Large ritual circle in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
        <RitualCircleIcon size={1400} className="text-crimson" />
      </div>

      {/* Zombie silhouettes on edges */}
      <ZombieSilhouette position="left" />
      <ZombieSilhouette position="right" />

      {/* Grain texture overlay */}
      <div className="absolute inset-0 texture-grain-heavy pointer-events-none" />

      {/* Section header */}
      <div className="relative pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal/80 border border-crimson/30 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-ice opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-ice"></span>
              </span>
              <span className="text-sm text-paper-cream/80 tracking-wide uppercase font-semibold">
                Core Gameplay
              </span>
            </span>

            <h2 className="title-poster-sm text-4xl md:text-5xl lg:text-6xl text-paper-cream tracking-wider mb-4">
              Tend What Others Bury
            </h2>
            <p className="text-paper-cream/60 text-lg md:text-xl max-w-2xl mx-auto">
              No sun. No soil. Just graves—and what crawls out of them.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Feature scenes */}
      {features.map((feature, index) => {
        const isEven = index % 2 === 0;

        return (
          <div key={index}>
            {/* Scene */}
            <motion.div
              variants={sceneVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="relative py-16 md:py-24"
            >
              {/* Scene background accent */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(ellipse at ${isEven ? "30%" : "70%"} 50%, ${feature.accentColor}15 0%, transparent 60%)`,
                }}
              />

              {/* Floating candles - decorative */}
              <motion.div
                className={`absolute top-12 ${isEven ? "right-8 md:right-16" : "left-8 md:left-16"} hidden lg:block`}
                variants={shouldReduceMotion ? {} : floatVariants}
                animate="animate"
              >
                <div className={shouldReduceMotion ? "" : "animate-candle"}>
                  <CandleIcon size={36} className="text-gold-accent opacity-40" />
                </div>
              </motion.div>

              <div className="container mx-auto px-6">
                <div
                  className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-8 lg:gap-16`}
                >
                  {/* Paper-framed screenshot */}
                  <motion.div
                    className="w-full lg:w-1/2"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PaperFrame
                      variant="stained"
                      tornEdges="all"
                      rotation={isEven ? -2 : 2}
                      showPin
                      showStain={index === 1}
                      hoverLift={!shouldReduceMotion}
                      className="p-4 shadow-deep"
                    >
                      <div className="relative aspect-video rounded-sm overflow-hidden bg-charcoal-dark">
                        <Image
                          src={feature.screenshot}
                          alt={`${feature.title} - Zombie Farm gameplay`}
                          width={640}
                          height={360}
                          className="w-full h-full object-contain pixel-art"
                        />

                        {/* Grain texture on screenshot */}
                        <div
                          className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                          }}
                        />

                        {/* Dramatic vignette on screenshot */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            boxShadow: "inset 0 0 60px rgba(0,0,0,0.5), inset 0 0 120px rgba(0,0,0,0.3)",
                          }}
                        />

                        {/* Accent color glow */}
                        <div
                          className="absolute inset-0 pointer-events-none opacity-20"
                          style={{
                            background: `radial-gradient(ellipse at center, ${feature.accentColor}30 0%, transparent 70%)`,
                          }}
                        />
                      </div>

                      {/* Handwritten caption */}
                      <p
                        className="text-center text-charcoal/80 mt-3"
                        style={{ fontFamily: "var(--font-caveat)", fontSize: "1.25rem" }}
                      >
                        {feature.caption}
                      </p>
                    </PaperFrame>
                  </motion.div>

                  {/* Smoky text panel */}
                  <div className="w-full lg:w-1/2">
                    <SmokyPanel className="p-8 md:p-10">
                      {/* Feature number */}
                      <div
                        className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                        style={{
                          backgroundColor: `${feature.accentColor}20`,
                          color: feature.accentColor,
                          border: `1px solid ${feature.accentColor}40`,
                        }}
                      >
                        Feature {index + 1}
                      </div>

                      <h3
                        className="font-[family-name:var(--font-creepster)] text-3xl md:text-4xl tracking-wider mb-4"
                        style={{ color: feature.accentColor }}
                      >
                        {feature.title}
                      </h3>

                      <p className="text-paper-cream/70 text-lg leading-relaxed mb-6">
                        {feature.description}
                      </p>

                      {/* Decorative accent line */}
                      <div className="flex items-center gap-3">
                        <div
                          className="h-0.5 w-16"
                          style={{ backgroundColor: feature.accentColor }}
                        />
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: feature.accentColor }}
                        />
                      </div>
                    </SmokyPanel>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Dripping separator between scenes (not after last) */}
            {index < features.length - 1 && (
              <DrippingSeparator
                variant="charcoal"
                showEyes={index === 1}
                className="relative z-10"
              />
            )}
          </div>
        );
      })}

      {/* Final mutation teaser */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative py-20 md:py-28"
      >
        {/* Purple glow background */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(45, 27, 78, 0.5) 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <SmokyPanel className="p-10 md:p-12">
              {/* DNA/Mutation icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-shadow-purple/50 border border-purple-500/30 mb-6">
                <svg viewBox="0 0 64 64" className="w-8 h-8 text-purple-400">
                  <path
                    d="M20 10 Q32 20 44 10 M20 22 Q32 32 44 22 M20 34 Q32 44 44 34 M20 46 Q32 56 44 46"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line x1="24" y1="14" x2="40" y2="14" stroke="currentColor" strokeWidth="2" />
                  <line x1="24" y1="26" x2="40" y2="26" stroke="currentColor" strokeWidth="2" />
                  <line x1="24" y1="38" x2="40" y2="38" stroke="currentColor" strokeWidth="2" />
                  <line x1="24" y1="50" x2="40" y2="50" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="14" r="3" fill="#A855F7" />
                  <circle cx="32" cy="38" r="3" fill="#A855F7" />
                </svg>
              </div>

              <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-purple-500/20 text-purple-400 border border-purple-500/40">
                Feature 4
              </div>

              <h3 className="font-[family-name:var(--font-creepster)] text-3xl md:text-4xl text-purple-400 tracking-wider mb-4">
                Twist the Flesh
              </h3>

              <p className="text-paper-cream/70 text-lg leading-relaxed mb-6">
                Stitch. Splice. See what survives. The lab doesn't create monsters—it reveals them.
                Combine zombie DNA to unlock powerful mutations and terrifying new variants.
              </p>

              {/* Decorative accent */}
              <div className="flex items-center justify-center gap-3">
                <div className="h-0.5 w-16 bg-purple-500" />
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <div className="h-0.5 w-16 bg-purple-500" />
              </div>
            </SmokyPanel>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
