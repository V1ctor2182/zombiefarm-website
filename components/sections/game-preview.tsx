"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const screenshots = [
  {
    title: "Cultivate the Cursed",
    image: "/assets/screenshots/farm-overview.png",
    description: "Every plot holds a promise. Every grave, a soldier waiting to rise.",
    color: "#4ADE80",
  },
  {
    title: "Unleash the Horde",
    image: "/assets/screenshots/combat-side-scroller.png",
    description: "They built walls. You grew an answer.",
    color: "#DC2626",
  },
  {
    title: "Claim the World",
    image: "/assets/screenshots/world-map.png",
    description: "From frozen wastes to burning peaks—the dead march everywhere.",
    color: "#93C5FD",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export function GamePreview() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden bg-vignette bg-grain">
      {/* Atmospheric world map background with parallax */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ y: shouldReduceMotion ? 0 : backgroundY }}
      >
        <Image
          src="/assets/screenshots/world-map.png"
          alt=""
          fill
          className="bg-screenshot-atmosphere object-cover pixel-art bg-fade-mask-radial"
          aria-hidden="true"
        />
      </motion.div>

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A10]/85 via-[#151022]/80 to-[#0B0A10]/90" />

      {/* Breathing ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#2D1B4E]/20 blur-3xl pointer-events-none animate-breathe-slow" />
      <div className="absolute top-1/4 -right-32 w-64 h-64 rounded-full bg-[#4ADE80]/10 blur-3xl pointer-events-none animate-breathe" style={{ animationDelay: '1.5s' }} />
      <div className="absolute bottom-1/4 -left-32 w-72 h-72 rounded-full bg-[#93C5FD]/10 blur-3xl pointer-events-none animate-breathe-slow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4ADE80]/10 border border-[#4ADE80]/20 text-[#4ADE80] text-sm font-medium mb-4">
            Glimpse the Grave
          </span>
          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-[#F5F5DC] tracking-wide mb-4">
            Witness the Work
          </h2>
          <p className="text-[#F5F5DC]/60 text-lg max-w-xl mx-auto">
            From seedling to siege. From soil to ruin.
          </p>
        </motion.div>

        {/* Screenshots grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {screenshots.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? {} : { y: -6, transition: { duration: 0.25 } }}
            >
              <Card
                className="group bg-[#151022]/80 border-[#F5F5DC]/10 hover:border-[#4ADE80]/30 transition-all duration-300 overflow-hidden h-full backdrop-blur-sm"
              >
                {/* Hover glow - enhanced */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 30%, ${item.color}25 0%, transparent 60%)`,
                    boxShadow: `0 20px 60px ${item.color}20`,
                  }}
                />

                <CardContent className="p-4 relative">
                  {/* Screenshot container */}
                  <motion.div
                    className="aspect-video bg-black/40 rounded-lg overflow-hidden mb-4"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3 }}
                  >
                    <Image
                      src={item.image}
                      alt={item.description}
                      width={600}
                      height={338}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="w-full h-full object-contain pixel-art"
                    />
                  </motion.div>

                  {/* Title */}
                  <h3
                    className="font-bold text-lg text-[#F5F5DC] mb-2 group-hover:transition-colors duration-300"
                    style={{ color: undefined }}
                  >
                    <span className="group-hover:text-[#4ADE80] transition-colors duration-300">
                      {item.title}
                    </span>
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#F5F5DC]/60 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
