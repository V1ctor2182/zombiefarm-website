"use client";

import { useReducedMotion } from "framer-motion";

interface DrippingSeparatorProps {
  variant?: "crimson" | "charcoal" | "shadow";
  showEyes?: boolean;
  className?: string;
  flip?: boolean;
}

export function DrippingSeparator({
  variant = "crimson",
  showEyes = false,
  className = "",
  flip = false,
}: DrippingSeparatorProps) {
  const shouldReduceMotion = useReducedMotion();

  const colors = {
    crimson: {
      fill: "#c41e3a",
      fillDark: "#8b0000",
      fillLight: "#e63355",
      glow: "rgba(196, 30, 58, 0.4)",
      eyeColor: "#00d4ff",
    },
    charcoal: {
      fill: "#1a1a1a",
      fillDark: "#0a0a0a",
      fillLight: "#2a2a2a",
      glow: "rgba(0, 0, 0, 0.4)",
      eyeColor: "#c41e3a",
    },
    shadow: {
      fill: "#2d1b4e",
      fillDark: "#1a1030",
      fillLight: "#3d2b5e",
      glow: "rgba(45, 27, 78, 0.4)",
      eyeColor: "#c41e3a",
    },
  };

  const { fill, fillDark, fillLight, glow, eyeColor } = colors[variant];

  // Generate slightly randomized drip positions for more organic feel
  const drips = [
    { x: 80, ry: 20, rx: 9, delay: "0.1s" },
    { x: 200, ry: 28, rx: 11, delay: "0.7s" },
    { x: 340, ry: 16, rx: 7, delay: "0.3s" },
    { x: 480, ry: 24, rx: 10, delay: "0.9s" },
    { x: 620, ry: 18, rx: 8, delay: "0.5s" },
    { x: 720, ry: 35, rx: 14, delay: "0s" }, // Center drip - largest
    { x: 820, ry: 22, rx: 9, delay: "0.4s" },
    { x: 960, ry: 26, rx: 11, delay: "0.8s" },
    { x: 1100, ry: 17, rx: 7, delay: "0.2s" },
    { x: 1240, ry: 23, rx: 10, delay: "0.6s" },
    { x: 1360, ry: 19, rx: 8, delay: "1s" },
  ];

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      {/* Glow effect behind separator */}
      <div
        className="absolute inset-x-0 -top-6 h-12 blur-2xl"
        style={{ background: glow }}
      />

      {/* Secondary subtle glow */}
      <div
        className="absolute inset-x-0 -top-2 h-6 blur-xl opacity-60"
        style={{ background: glow }}
      />

      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-auto block"
        style={{ minHeight: "70px" }}
        aria-hidden="true"
      >
        <defs>
          {/* Main gradient */}
          <linearGradient id={`drip-gradient-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={fillLight} />
            <stop offset="30%" stopColor={fill} />
            <stop offset="100%" stopColor={fillDark} />
          </linearGradient>

          {/* Texture pattern */}
          <pattern id={`drip-texture-${variant}`} patternUnits="userSpaceOnUse" width="100" height="100">
            <filter id={`noise-${variant}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100" height="100" filter={`url(#noise-${variant})`} opacity="0.1" />
          </pattern>

          {/* Drop shadow for drips */}
          <filter id={`drip-shadow-${variant}`} x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.3" />
          </filter>

          {/* Eye glow */}
          <filter id={`eye-glow-${variant}`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Main wavy band with irregular edge */}
        <path
          d={`
            M0,0
            L0,24
            C40,27 80,20 120,26
            C160,32 200,22 240,28
            C280,34 320,24 360,29
            C400,34 440,22 480,27
            C520,32 560,24 600,28
            C640,32 680,20 720,26
            C760,32 800,24 840,28
            C880,32 920,22 960,27
            C1000,32 1040,24 1080,29
            C1120,34 1160,22 1200,27
            C1240,32 1280,24 1320,28
            C1360,32 1400,22 1440,26
            L1440,0
            Z
          `}
          fill={`url(#drip-gradient-${variant})`}
        />

        {/* Texture overlay on band */}
        <path
          d={`
            M0,0
            L0,24
            C40,27 80,20 120,26
            C160,32 200,22 240,28
            C280,34 320,24 360,29
            C400,34 440,22 480,27
            C520,32 560,24 600,28
            C640,32 680,20 720,26
            C760,32 800,24 840,28
            C880,32 920,22 960,27
            C1000,32 1040,24 1080,29
            C1120,34 1160,22 1200,27
            C1240,32 1280,24 1320,28
            C1360,32 1400,22 1440,26
            L1440,0
            Z
          `}
          fill={`url(#drip-texture-${variant})`}
          style={{ mixBlendMode: "overlay" }}
        />

        {/* Highlight line at top edge */}
        <path
          d={`
            M0,0
            C40,3 80,-2 120,2
            C160,6 200,-1 240,3
            C280,7 320,-1 360,4
            C400,8 440,-1 480,3
            C520,7 560,-1 600,3
            C640,7 680,-2 720,2
            C760,6 800,-1 840,3
            C880,7 920,-2 960,2
            C1000,6 1040,-1 1080,4
            C1120,8 1160,-1 1200,3
            C1240,7 1280,-1 1320,3
            C1360,7 1400,-2 1440,2
          `}
          stroke={fillLight}
          strokeWidth="1"
          fill="none"
          opacity="0.4"
        />

        {/* Drips with varying organic shapes */}
        {drips.map((drip, index) => (
          <g key={index} filter={`url(#drip-shadow-${variant})`}>
            {/* Main drip body */}
            <ellipse
              cx={drip.x}
              cy={28 + drip.ry}
              rx={drip.rx}
              ry={drip.ry}
              fill={fill}
              className={shouldReduceMotion ? "" : "animate-drip"}
              style={{ animationDelay: drip.delay }}
            />
            {/* Drip highlight */}
            <ellipse
              cx={drip.x - drip.rx * 0.3}
              cy={28 + drip.ry * 0.4}
              rx={drip.rx * 0.3}
              ry={drip.ry * 0.4}
              fill={fillLight}
              opacity="0.4"
              className={shouldReduceMotion ? "" : "animate-drip"}
              style={{ animationDelay: drip.delay }}
            />
          </g>
        ))}

        {/* Occult eyes - optional */}
        {showEyes && (
          <>
            {/* Left eye */}
            <g
              transform="translate(400, 12)"
              className={shouldReduceMotion ? "" : "animate-eye-blink"}
              filter={`url(#eye-glow-${variant})`}
            >
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#faf8f5" />
              <ellipse cx="0" cy="0" rx="10" ry="5" fill="#e8dcc8" />
              <circle cx="0" cy="0" r="4" fill={eyeColor} />
              <circle cx="-1" cy="-1" r="1.5" fill="#fff" opacity="0.8" />
            </g>

            {/* Center eye - larger, more prominent */}
            <g
              transform="translate(720, 10)"
              className={shouldReduceMotion ? "" : "animate-eye-blink"}
              style={{ animationDelay: "2.5s" }}
              filter={`url(#eye-glow-${variant})`}
            >
              <ellipse cx="0" cy="0" rx="20" ry="10" fill="#faf8f5" />
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#e8dcc8" />
              <circle cx="0" cy="0" r="5" fill={eyeColor} />
              <circle cx="-1.5" cy="-1.5" r="2" fill="#fff" opacity="0.8" />
              {/* Outer glow ring */}
              <ellipse cx="0" cy="0" rx="24" ry="12" fill="none" stroke={eyeColor} strokeWidth="1.5" opacity="0.4" />
            </g>

            {/* Right eye */}
            <g
              transform="translate(1040, 12)"
              className={shouldReduceMotion ? "" : "animate-eye-blink"}
              style={{ animationDelay: "1.5s" }}
              filter={`url(#eye-glow-${variant})`}
            >
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#faf8f5" />
              <ellipse cx="0" cy="0" rx="10" ry="5" fill="#e8dcc8" />
              <circle cx="0" cy="0" r="4" fill={eyeColor} />
              <circle cx="-1" cy="-1" r="1.5" fill="#fff" opacity="0.8" />
            </g>
          </>
        )}
      </svg>

      {/* Bottom pooling effect for some drips */}
      {variant === "crimson" && (
        <div className="absolute bottom-0 left-0 right-0 h-1 opacity-30">
          <div
            className="absolute left-[5%] w-8 h-1 rounded-full"
            style={{ background: fill }}
          />
          <div
            className="absolute left-[50%] w-12 h-1 rounded-full -translate-x-1/2"
            style={{ background: fill }}
          />
          <div
            className="absolute right-[10%] w-6 h-1 rounded-full"
            style={{ background: fill }}
          />
        </div>
      )}
    </div>
  );
}
