"use client";

import { useReducedMotion } from "framer-motion";

// SVG filter definitions for organic smoke effects
export function SmokeFilters() {
  return (
    <svg className="absolute w-0 h-0" aria-hidden="true">
      <defs>
        {/* Organic blur filter with turbulence */}
        <filter id="organic-smoke" x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="30"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="20" />
        </filter>

        {/* Heavier smoke filter */}
        <filter id="heavy-smoke" x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="4"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="40"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="30" />
        </filter>

        {/* Mist filter - lighter, more diffuse */}
        <filter id="mist-filter" x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="20"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="40" />
        </filter>
      </defs>
    </svg>
  );
}

interface SmokyBlobProps {
  variant?: "crimson" | "charcoal" | "purple" | "mixed" | "mist";
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  position?: "left" | "right" | "center" | "custom";
  className?: string;
  animated?: boolean;
  intensity?: "light" | "medium" | "strong";
  organic?: boolean;
}

export function SmokyBlob({
  variant = "charcoal",
  size = "md",
  position = "center",
  className = "",
  animated = true,
  intensity = "medium",
  organic = true,
}: SmokyBlobProps) {
  const shouldReduceMotion = useReducedMotion();

  const sizeClasses = {
    sm: "w-48 h-48",
    md: "w-72 h-72",
    lg: "w-96 h-96",
    xl: "w-[500px] h-[500px]",
    "2xl": "w-[700px] h-[700px]",
  };

  const positionClasses = {
    left: "-left-24 top-1/2 -translate-y-1/2",
    right: "-right-24 top-1/2 -translate-y-1/2",
    center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
    custom: "",
  };

  const intensityOpacity = {
    light: "opacity-25",
    medium: "opacity-45",
    strong: "opacity-65",
  };

  const variantGradients = {
    crimson: `radial-gradient(ellipse at center, rgba(196, 30, 58, 0.7) 0%, rgba(139, 0, 0, 0.4) 30%, rgba(139, 0, 0, 0.1) 60%, transparent 80%)`,
    charcoal: `radial-gradient(ellipse at center, rgba(50, 50, 50, 0.9) 0%, rgba(30, 30, 30, 0.5) 30%, rgba(20, 20, 20, 0.2) 60%, transparent 80%)`,
    purple: `radial-gradient(ellipse at center, rgba(45, 27, 78, 0.7) 0%, rgba(30, 18, 52, 0.4) 30%, rgba(20, 12, 35, 0.1) 60%, transparent 80%)`,
    mist: `radial-gradient(ellipse at center, rgba(80, 80, 90, 0.4) 0%, rgba(60, 60, 70, 0.2) 40%, transparent 70%)`,
    mixed: `
      radial-gradient(ellipse at 30% 30%, rgba(196, 30, 58, 0.5) 0%, transparent 50%),
      radial-gradient(ellipse at 70% 70%, rgba(45, 27, 78, 0.5) 0%, transparent 50%),
      radial-gradient(ellipse at center, rgba(42, 42, 42, 0.7) 0%, transparent 60%)
    `,
  };

  const filterStyle = organic ? { filter: "url(#organic-smoke)" } : {};
  const animationClass = animated && !shouldReduceMotion
    ? variant === "mist" ? "animate-mist-slow" : "animate-smoke-slow"
    : "";

  return (
    <div
      className={`
        absolute
        ${sizeClasses[size]}
        ${positionClasses[position]}
        ${intensityOpacity[intensity]}
        rounded-full
        pointer-events-none
        ${animationClass}
        ${className}
      `}
      style={{
        background: variantGradients[variant],
        ...filterStyle,
      }}
      aria-hidden="true"
    />
  );
}

// Multi-blob composition for richer backgrounds
interface SmokyBackgroundProps {
  variant?: "dark" | "dramatic" | "subtle" | "misty";
  className?: string;
}

export function SmokyBackground({
  variant = "dark",
  className = "",
}: SmokyBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();

  const presets = {
    dark: [
      { variant: "charcoal" as const, size: "2xl" as const, position: "center" as const, intensity: "strong" as const, organic: true },
      { variant: "purple" as const, size: "lg" as const, position: "left" as const, intensity: "medium" as const, organic: true },
      { variant: "purple" as const, size: "lg" as const, position: "right" as const, intensity: "medium" as const, organic: true },
    ],
    dramatic: [
      { variant: "crimson" as const, size: "xl" as const, position: "left" as const, intensity: "medium" as const, organic: true },
      { variant: "charcoal" as const, size: "2xl" as const, position: "center" as const, intensity: "strong" as const, organic: true },
      { variant: "crimson" as const, size: "lg" as const, position: "right" as const, intensity: "light" as const, organic: true },
      { variant: "purple" as const, size: "md" as const, position: "custom" as const, intensity: "light" as const, organic: true },
    ],
    subtle: [
      { variant: "charcoal" as const, size: "xl" as const, position: "center" as const, intensity: "light" as const, organic: true },
      { variant: "purple" as const, size: "md" as const, position: "left" as const, intensity: "light" as const, organic: false },
    ],
    misty: [
      { variant: "mist" as const, size: "2xl" as const, position: "center" as const, intensity: "medium" as const, organic: true },
      { variant: "mist" as const, size: "xl" as const, position: "left" as const, intensity: "light" as const, organic: true },
      { variant: "mist" as const, size: "xl" as const, position: "right" as const, intensity: "light" as const, organic: true },
    ],
  };

  const blobs = presets[variant];

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* SVG filters */}
      <SmokeFilters />

      {blobs.map((blob, index) => (
        <SmokyBlob
          key={index}
          variant={blob.variant}
          size={blob.size}
          position={blob.position}
          intensity={blob.intensity}
          organic={blob.organic}
          animated={!shouldReduceMotion}
          className={
            index === 1
              ? "animation-delay-1000"
              : index === 2
              ? "animation-delay-2000"
              : index === 3
              ? "top-1/4 right-1/4"
              : ""
          }
        />
      ))}
    </div>
  );
}

// Text panel with smoky background - enhanced
interface SmokyPanelProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: "crimson" | "cyan" | "gold" | "none";
}

export function SmokyPanel({
  children,
  className = "",
  accentColor = "crimson",
}: SmokyPanelProps) {
  const accentGradients = {
    crimson: "linear-gradient(135deg, rgba(196, 30, 58, 0.15) 0%, transparent 50%, rgba(196, 30, 58, 0.05) 100%)",
    cyan: "linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, transparent 50%, rgba(0, 212, 255, 0.05) 100%)",
    gold: "linear-gradient(135deg, rgba(212, 165, 116, 0.12) 0%, transparent 50%, rgba(212, 165, 116, 0.05) 100%)",
    none: "none",
  };

  return (
    <div className={`relative ${className}`}>
      {/* Smoky background with organic edges */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `
              radial-gradient(ellipse 130% 110% at 50% 0%, rgba(42, 42, 42, 0.97) 0%, rgba(26, 26, 26, 0.93) 40%, rgba(15, 15, 15, 0.88) 100%)
            `,
            boxShadow: `
              0 8px 40px rgba(0, 0, 0, 0.5),
              0 2px 10px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.06),
              inset 0 -1px 0 rgba(0, 0, 0, 0.2)
            `,
          }}
        />
        {/* Accent edge glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-40"
          style={{
            background: accentGradients[accentColor],
          }}
        />
        {/* Subtle texture */}
        <div
          className="absolute inset-0 rounded-2xl opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Floating mist layer for footer and atmospheric sections
interface MistLayerProps {
  className?: string;
  density?: "light" | "medium" | "heavy";
}

export function MistLayer({
  className = "",
  density = "medium",
}: MistLayerProps) {
  const shouldReduceMotion = useReducedMotion();

  const densityOpacity = {
    light: "opacity-20",
    medium: "opacity-35",
    heavy: "opacity-50",
  };

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <SmokeFilters />

      {/* Base mist layer */}
      <div
        className={`absolute inset-0 ${densityOpacity[density]} ${!shouldReduceMotion ? "animate-mist-slow" : ""}`}
        style={{
          background: "linear-gradient(to top, rgba(80, 80, 90, 0.6) 0%, rgba(60, 60, 70, 0.3) 30%, transparent 60%)",
          filter: "url(#mist-filter)",
        }}
      />

      {/* Secondary mist - slower, offset */}
      <div
        className={`absolute inset-0 ${densityOpacity[density]} ${!shouldReduceMotion ? "animate-mist-reverse" : ""}`}
        style={{
          background: "linear-gradient(to top, rgba(70, 70, 80, 0.4) 0%, rgba(50, 50, 60, 0.2) 40%, transparent 70%)",
          filter: "url(#mist-filter)",
          transform: "scaleX(-1)",
        }}
      />
    </div>
  );
}
