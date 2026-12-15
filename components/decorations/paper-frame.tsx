"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PaperFrameProps {
  children: ReactNode;
  variant?: "cream" | "aged" | "dark" | "stained";
  tornEdges?: "top" | "bottom" | "all" | "none";
  rotation?: number;
  showTape?: boolean;
  showPin?: boolean;
  showStain?: boolean;
  className?: string;
  hoverLift?: boolean;
}

export function PaperFrame({
  children,
  variant = "cream",
  tornEdges = "all",
  rotation = 0,
  showTape = false,
  showPin = false,
  showStain = false,
  className = "",
  hoverLift = true,
}: PaperFrameProps) {
  const shouldReduceMotion = useReducedMotion();

  const variantStyles = {
    cream: "paper-texture text-charcoal-dark",
    aged: "paper-aged text-charcoal-dark",
    stained: "texture-paper-stained text-charcoal-dark",
    dark: "bg-charcoal-light text-paper-cream",
  };

  const tornEdgeClasses = {
    top: "torn-edge-top",
    bottom: "torn-edge-bottom",
    all: "torn-edge-all",
    none: "",
  };

  return (
    <motion.div
      className={`
        relative
        ${variantStyles[variant]}
        ${tornEdgeClasses[tornEdges]}
        shadow-deep
        ${hoverLift ? "paper-lift" : ""}
        ${className}
      `}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
      whileHover={
        hoverLift && !shouldReduceMotion
          ? { y: -10, rotate: rotation + 1.5 }
          : {}
      }
      transition={{ duration: 0.3 }}
    >
      {/* Tape decoration - top center */}
      {showTape && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-7 z-10"
          style={{
            background: "linear-gradient(180deg, rgba(212, 165, 116, 0.95) 0%, rgba(180, 140, 90, 0.85) 100%)",
            transform: `translateX(-50%) rotate(${-rotation}deg)`,
            boxShadow: "0 3px 6px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
            borderRadius: "1px",
          }}
        >
          {/* Tape texture */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.1) 3px, rgba(0,0,0,0.1) 4px)",
            }}
          />
        </div>
      )}

      {/* Pin decoration - top center */}
      {showPin && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <div
            className="w-5 h-5 rounded-full"
            style={{
              background: "radial-gradient(circle at 30% 30%, #ff4466 0%, #c41e3a 40%, #8b0000 100%)",
              boxShadow: "0 3px 6px rgba(0,0,0,0.4), inset 0 2px 3px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.2)",
            }}
          />
          {/* Pin highlight */}
          <div
            className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/40 blur-[1px]"
          />
          {/* Pin shadow on paper */}
          <div
            className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-black/25 blur-sm"
          />
        </div>
      )}

      {/* Coffee stain decoration */}
      {showStain && (
        <div
          className="absolute top-2 right-3 w-12 h-10 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(101, 67, 33, 0.15) 0%, rgba(101, 67, 33, 0.08) 40%, transparent 70%)",
            transform: "rotate(15deg)",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-0">
        {children}
      </div>

      {/* Enhanced inner shadow for depth */}
      <div
        className="absolute inset-0 pointer-events-none rounded-sm"
        style={{
          boxShadow: "inset 0 0 30px rgba(0,0,0,0.1), inset 0 2px 4px rgba(0,0,0,0.05)",
        }}
      />

      {/* Edge darkening for authenticity */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.02) 0%, transparent 5%, transparent 95%, rgba(0,0,0,0.04) 100%)",
        }}
      />
    </motion.div>
  );
}

// Polaroid-style variant for zombie cards
interface PolaroidFrameProps {
  children: ReactNode;
  label?: string;
  className?: string;
  rotation?: number;
}

export function PolaroidFrame({
  children,
  label,
  className = "",
  rotation = 0,
}: PolaroidFrameProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`
        relative
        texture-paper-stained
        shadow-deep
        p-3
        pb-16
        ${className}
      `}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
      whileHover={
        shouldReduceMotion
          ? {}
          : { y: -8, rotate: rotation + 2, scale: 1.03 }
      }
      transition={{ duration: 0.3 }}
    >
      {/* Photo area with deep border */}
      <div className="bg-charcoal-dark rounded-sm overflow-hidden border border-charcoal/30">
        {children}
      </div>

      {/* Label area */}
      {label && (
        <div
          className="absolute bottom-4 left-0 right-0 text-center"
          style={{ fontFamily: "var(--font-caveat)" }}
        >
          <span className="text-charcoal-dark text-xl font-medium">{label}</span>
        </div>
      )}

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Corner wear effect */}
      <div
        className="absolute top-0 left-0 w-6 h-6 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(0,0,0,0.05) 0%, transparent 50%)",
        }}
      />
      <div
        className="absolute top-0 right-0 w-6 h-6 pointer-events-none"
        style={{
          background: "linear-gradient(-135deg, rgba(0,0,0,0.05) 0%, transparent 50%)",
        }}
      />

      {/* Inner shadow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: "inset 0 0 20px rgba(0,0,0,0.08)",
        }}
      />
    </motion.div>
  );
}

// Wanted poster variant for recruitment
interface WantedPosterProps {
  children: ReactNode;
  className?: string;
  rotation?: number;
}

export function WantedPoster({
  children,
  className = "",
  rotation = 0,
}: WantedPosterProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`
        relative
        texture-paper-stained
        shadow-deep
        torn-edge-all
        ${className}
      `}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
      whileHover={
        shouldReduceMotion
          ? {}
          : { y: -8, rotate: 0, scale: 1.02 }
      }
      transition={{ duration: 0.3 }}
    >
      {/* Nail/pin at top */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
        <div
          className="w-4 h-4 rounded-full"
          style={{
            background: "radial-gradient(circle at 30% 30%, #666 0%, #333 60%, #111 100%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.3)",
          }}
        />
      </div>

      {/* Burn marks on edges */}
      <div
        className="absolute bottom-0 left-4 w-8 h-4 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom, rgba(60, 40, 20, 0.3) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-6 w-6 h-3 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom, rgba(60, 40, 20, 0.2) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-0">
        {children}
      </div>

      {/* Aged overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 20%, rgba(139, 90, 43, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(139, 90, 43, 0.06) 0%, transparent 40%)",
        }}
      />

      {/* Inner shadow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: "inset 0 0 40px rgba(0,0,0,0.12)",
        }}
      />
    </motion.div>
  );
}
