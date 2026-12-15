"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { PaperFrame } from "@/components/decorations/paper-frame";
import { SmokyBackground } from "@/components/decorations/smoky-blob";
import { RitualCircleIcon, CandleIcon } from "@/components/icons";

const screenshots = [
  {
    title: "Cultivate the Cursed",
    image: "/assets/screenshots/farm-overview.png",
    caption: "Every plot holds a promise...",
    position: "main",
  },
  {
    title: "Unleash the Horde",
    image: "/assets/screenshots/combat-side-scroller.png",
    caption: "They built walls. You grew an answer.",
    position: "left",
  },
  {
    title: "Claim the World",
    image: "/assets/screenshots/world-map.png",
    caption: "The dead march everywhere",
    position: "right",
  },
];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

export function GamePreview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-charcoal-dark">
      {/* Smoky atmospheric background */}
      <SmokyBackground variant="subtle" />

      {/* Large decorative ritual circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <RitualCircleIcon size={900} className="text-crimson" />
      </div>

      {/* Floating candles */}
      <motion.div
        className="absolute top-24 left-12 hidden xl:block"
        animate={shouldReduceMotion ? {} : { y: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" as const }}
      >
        <div className={shouldReduceMotion ? "" : "animate-candle"}>
          <CandleIcon size={40} className="text-gold-accent opacity-30" />
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-16 hidden xl:block"
        animate={shouldReduceMotion ? {} : { y: [3, -3, 3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" as const }}
      >
        <div className={shouldReduceMotion ? "" : "animate-candle"}>
          <CandleIcon size={36} className="text-gold-accent opacity-25" />
        </div>
      </motion.div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal/80 border border-green-500/30 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
            </span>
            <span className="text-sm text-paper-cream/80 tracking-wide uppercase font-semibold">
              Glimpse the Grave
            </span>
          </span>

          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-paper-cream tracking-wider mb-4">
            Witness the Work
          </h2>
          <p className="text-paper-cream/60 text-lg max-w-xl mx-auto">
            From seedling to siege. From soil to ruin.
          </p>
        </motion.div>

        {/* Layered screenshots showcase */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main central frame */}
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-20"
          >
            <PaperFrame
              variant="cream"
              tornEdges="all"
              rotation={0}
              showTape
              hoverLift={!shouldReduceMotion}
              className="p-5 mx-auto max-w-3xl"
            >
              <div className="relative aspect-video rounded-sm overflow-hidden bg-charcoal-dark">
                <Image
                  src={screenshots[0].image}
                  alt={screenshots[0].title}
                  width={800}
                  height={450}
                  priority
                  className="w-full h-full object-contain pixel-art"
                />
                {/* Vignette overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)" }}
                />
              </div>

              {/* Caption */}
              <div className="mt-4 text-center">
                <h3 className="font-[family-name:var(--font-creepster)] text-2xl text-charcoal-dark tracking-wide mb-1">
                  {screenshots[0].title}
                </h3>
                <p
                  className="text-charcoal/70"
                  style={{ fontFamily: "var(--font-caveat)", fontSize: "1.2rem" }}
                >
                  {screenshots[0].caption}
                </p>
              </div>
            </PaperFrame>
          </motion.div>

          {/* Left overlapping frame */}
          <motion.div
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="absolute -left-4 md:left-0 lg:-left-16 top-1/4 z-10 w-48 md:w-64 lg:w-72"
            style={{ transform: "translateY(-20%)" }}
          >
            <motion.div
              whileHover={shouldReduceMotion ? {} : { scale: 1.05, rotate: -2, zIndex: 30 }}
              transition={{ duration: 0.3 }}
            >
              <PaperFrame
                variant="aged"
                tornEdges="bottom"
                rotation={-8}
                showPin
                hoverLift={false}
                className="p-3"
              >
                <div className="relative aspect-video rounded-sm overflow-hidden bg-charcoal-dark">
                  <Image
                    src={screenshots[1].image}
                    alt={screenshots[1].title}
                    width={400}
                    height={225}
                    className="w-full h-full object-contain pixel-art"
                  />
                  {/* Vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ boxShadow: "inset 0 0 30px rgba(0,0,0,0.4)" }}
                  />
                </div>
                <p
                  className="text-center text-charcoal/60 mt-2"
                  style={{ fontFamily: "var(--font-caveat)", fontSize: "0.95rem" }}
                >
                  {screenshots[1].caption}
                </p>
              </PaperFrame>
            </motion.div>
          </motion.div>

          {/* Right overlapping frame */}
          <motion.div
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="absolute -right-4 md:right-0 lg:-right-16 top-1/3 z-10 w-48 md:w-64 lg:w-72"
            style={{ transform: "translateY(-10%)" }}
          >
            <motion.div
              whileHover={shouldReduceMotion ? {} : { scale: 1.05, rotate: 2, zIndex: 30 }}
              transition={{ duration: 0.3 }}
            >
              <PaperFrame
                variant="aged"
                tornEdges="top"
                rotation={6}
                showPin
                hoverLift={false}
                className="p-3"
              >
                <div className="relative aspect-video rounded-sm overflow-hidden bg-charcoal-dark">
                  <Image
                    src={screenshots[2].image}
                    alt={screenshots[2].title}
                    width={400}
                    height={225}
                    className="w-full h-full object-contain pixel-art"
                  />
                  {/* Vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ boxShadow: "inset 0 0 30px rgba(0,0,0,0.4)" }}
                  />
                </div>
                <p
                  className="text-center text-charcoal/60 mt-2"
                  style={{ fontFamily: "var(--font-caveat)", fontSize: "0.95rem" }}
                >
                  {screenshots[2].caption}
                </p>
              </PaperFrame>
            </motion.div>
          </motion.div>

          {/* Decorative shadow beneath the stack */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-2xl bg-black/30 pointer-events-none"
            style={{ transform: "translateX(-50%) translateY(100%)" }}
          />
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-20 md:mt-24"
        >
          <p className="text-paper-cream/40 text-sm uppercase tracking-widest">
            More darkness awaits in the full release
          </p>
        </motion.div>
      </div>
    </section>
  );
}
