"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RibbonButtonProps {
  variant?: "crimson" | "gold" | "charcoal";
  size?: "sm" | "md" | "lg";
  glowing?: boolean;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const RibbonButton = forwardRef<HTMLButtonElement, RibbonButtonProps>(
  (
    {
      className,
      variant = "crimson",
      size = "md",
      glowing = true,
      children,
      disabled,
      onClick,
      type = "button",
    },
    ref
  ) => {
    const shouldReduceMotion = useReducedMotion();

    const sizeClasses = {
      sm: "px-6 py-2 text-sm",
      md: "px-10 py-3 text-base",
      lg: "px-14 py-4 text-lg",
    };

    const variantStyles = {
      crimson: {
        background: "linear-gradient(180deg, #d42e4a 0%, #a01830 50%, #8b0000 100%)",
        backgroundHover: "linear-gradient(180deg, #ff4466 0%, #d42e4a 50%, #c41e3a 100%)",
        border: "#d4a574",
        glow: "rgba(196, 30, 58, 0.6)",
        stitchColor: "rgba(212, 165, 116, 0.5)",
      },
      gold: {
        background: "linear-gradient(180deg, #e8c49a 0%, #d4a574 50%, #a67c52 100%)",
        backgroundHover: "linear-gradient(180deg, #f5e0c0 0%, #e8c49a 50%, #d4a574 100%)",
        border: "#f5f0e6",
        glow: "rgba(212, 165, 116, 0.5)",
        stitchColor: "rgba(245, 240, 230, 0.4)",
      },
      charcoal: {
        background: "linear-gradient(180deg, #4a4a4a 0%, #2a2a2a 50%, #1a1a1a 100%)",
        backgroundHover: "linear-gradient(180deg, #5a5a5a 0%, #3a3a3a 50%, #2a2a2a 100%)",
        border: "#6a6a6a",
        glow: "rgba(100, 100, 100, 0.4)",
        stitchColor: "rgba(150, 150, 150, 0.3)",
      },
    };

    const style = variantStyles[variant];

    return (
      <motion.button
        ref={ref}
        className={cn(
          "relative font-bold uppercase tracking-wider text-bone-white",
          "border-2 transition-all duration-300",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          sizeClasses[size],
          className
        )}
        style={{
          background: style.background,
          borderColor: style.border,
          clipPath: `polygon(
            14px 0%,
            calc(100% - 14px) 0%,
            100% 50%,
            calc(100% - 14px) 100%,
            14px 100%,
            0% 50%
          )`,
          boxShadow: glowing
            ? `0 0 25px ${style.glow}, 0 0 50px ${style.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`
            : "inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
        whileHover={
          !disabled && !shouldReduceMotion
            ? {
                scale: 1.06,
                boxShadow: glowing
                  ? `0 0 35px ${style.glow}, 0 0 70px ${style.glow}, inset 0 1px 0 rgba(255,255,255,0.2)`
                  : "inset 0 1px 0 rgba(255,255,255,0.15)",
              }
            : {}
        }
        whileTap={!disabled ? { scale: 0.97 } : {}}
        disabled={disabled}
        onClick={onClick}
        type={type}
      >
        {/* Fabric texture overlay */}
        <span
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(0, 0, 0, 0.15) 2px,
                rgba(0, 0, 0, 0.15) 3px
              ),
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(255, 255, 255, 0.08) 2px,
                rgba(255, 255, 255, 0.08) 3px
              )
            `,
            clipPath: "inherit",
          }}
        />

        {/* Shine overlay */}
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.05) 30%, transparent 50%)",
            clipPath: "inherit",
          }}
        />

        {/* Top stitch line */}
        <span
          className="absolute top-[5px] left-[18px] right-[18px] h-0 pointer-events-none"
          style={{
            borderTop: `1px dashed ${style.stitchColor}`,
          }}
        />

        {/* Bottom stitch line */}
        <span
          className="absolute bottom-[5px] left-[18px] right-[18px] h-0 pointer-events-none"
          style={{
            borderTop: `1px dashed ${style.stitchColor}`,
          }}
        />

        {/* Content */}
        <span className="relative z-10 drop-shadow-sm">{children}</span>
      </motion.button>
    );
  }
);

RibbonButton.displayName = "RibbonButton";

export { RibbonButton };

// Simple banner/tag variant
interface RibbonTagProps {
  children: React.ReactNode;
  color?: "crimson" | "gold" | "cyan" | "green";
  className?: string;
}

export function RibbonTag({
  children,
  color = "crimson",
  className = "",
}: RibbonTagProps) {
  const colors = {
    crimson: {
      gradient: "linear-gradient(180deg, #c41e3a 0%, #8b0000 100%)",
      border: "border-gold-accent/50",
      text: "text-bone-white",
    },
    gold: {
      gradient: "linear-gradient(180deg, #d4a574 0%, #a67c52 100%)",
      border: "border-paper-cream/50",
      text: "text-charcoal-dark",
    },
    cyan: {
      gradient: "linear-gradient(180deg, #00d4ff 0%, #0099cc 100%)",
      border: "border-charcoal/30",
      text: "text-charcoal-dark",
    },
    green: {
      gradient: "linear-gradient(180deg, #4ade80 0%, #22c55e 100%)",
      border: "border-charcoal/30",
      text: "text-charcoal-dark",
    },
  };

  const { gradient, border, text } = colors[color];

  return (
    <span
      className={cn(
        "inline-block px-4 py-1 text-xs font-bold uppercase tracking-wider",
        "border",
        border,
        text,
        "shadow-sm",
        className
      )}
      style={{
        background: gradient,
        clipPath: `polygon(
          8px 0%,
          calc(100% - 8px) 0%,
          100% 50%,
          calc(100% - 8px) 100%,
          8px 100%,
          0% 50%
        )`,
      }}
    >
      {children}
    </span>
  );
}

// Folded ribbon corner decoration
interface RibbonCornerProps {
  position?: "top-left" | "top-right";
  color?: "crimson" | "gold";
  text?: string;
  className?: string;
}

export function RibbonCorner({
  position = "top-right",
  color = "crimson",
  text = "NEW",
  className = "",
}: RibbonCornerProps) {
  const isLeft = position === "top-left";

  const colors = {
    crimson: {
      main: "bg-crimson",
      dark: "#8b0000",
    },
    gold: {
      main: "bg-gold-accent",
      dark: "#a67c52",
    },
  };

  const { main, dark } = colors[color];

  return (
    <div
      className={cn(
        "absolute w-24 h-24 overflow-hidden pointer-events-none",
        isLeft ? "-top-2 -left-2" : "-top-2 -right-2",
        className
      )}
    >
      <div
        className={cn(
          "absolute w-32 text-center py-1 text-xs font-bold uppercase tracking-wider text-bone-white",
          main,
          isLeft ? "rotate-[-45deg] -left-8 top-6" : "rotate-45 -right-8 top-6"
        )}
        style={{
          boxShadow: `0 2px 4px rgba(0,0,0,0.3)`,
        }}
      >
        {text}
      </div>
      {/* Fold shadow */}
      <div
        className={cn(
          "absolute w-4 h-4",
          isLeft ? "top-[26px] left-[10px]" : "top-[26px] right-[10px]"
        )}
        style={{
          background: dark,
          clipPath: isLeft
            ? "polygon(100% 0, 0 100%, 100% 100%)"
            : "polygon(0 0, 100% 100%, 0 100%)",
        }}
      />
    </div>
  );
}
