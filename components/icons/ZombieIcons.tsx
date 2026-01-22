import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

// All zombie icons use consistent style: filled silhouette, viewBox="0 0 48 48"

export function ShamblerIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Standing zombie, arms extended forward */}
      <path d="M24 4c-3.3 0-6 2.7-6 6 0 2.1 1.1 4 2.8 5.1-.5.3-.8.9-.8 1.5v2.4c0 .8.5 1.5 1.2 1.8l-1.2 7.2h-6l-4 16h8l2-8h8l2 8h8l-4-16h-6l-1.2-7.2c.7-.3 1.2-1 1.2-1.8v-2.4c0-.6-.3-1.2-.8-1.5 1.7-1.1 2.8-3 2.8-5.1 0-3.3-2.7-6-6-6z" />
      {/* Extended arms */}
      <path d="M10 20l-6 4 2 4 8-4v-2l-4-2zM38 20l6 4-2 4-8-4v-2l4-2z" />
    </svg>
  );
}

export function RunnerIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Dynamic sprint pose, leaning forward */}
      <ellipse cx="30" cy="8" rx="5" ry="6" />
      <path d="M26 14l-4 8-8 2 2 4 10-2 4-6 6 4 4-2-6-8h-8z" />
      <path d="M18 24l-6 10-4 10h6l6-12 4-4-6-4z" />
      <path d="M30 24l8 8 6 12h-6l-6-10-6-6 4-4z" />
      {/* Trailing arm */}
      <path d="M20 18l-10 6 2 4 10-6-2-4z" />
    </svg>
  );
}

export function BruteIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Wide stance, massive shoulders, bulky body */}
      <ellipse cx="24" cy="8" rx="6" ry="7" />
      <path d="M10 14h28v4H10z" />
      <path d="M8 18l-4 12h8l2-8 4 2v-6H8z" />
      <path d="M40 18l4 12h-8l-2-8-4 2v-6h10z" />
      <rect x="14" y="18" width="20" height="14" rx="2" />
      <path d="M14 32l-2 14h8l2-10h4l2 10h8l-2-14H14z" />
    </svg>
  );
}

export function SpitterIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Head tilted back, acid drip from mouth */}
      <ellipse cx="24" cy="10" rx="5" ry="6" />
      {/* Open mouth with drip */}
      <path d="M22 14l4 1v3l-2 6-2-6v-4z" opacity="0.7" />
      <circle cx="24" cy="26" r="2" opacity="0.5" />
      <circle cx="24" cy="32" r="1.5" opacity="0.3" />
      {/* Body */}
      <path d="M18 16v10l-2 4v14h6v-10h4v10h6V30l-2-4V16c0-2-4-2-6-2s-6 0-6 2z" />
      {/* Arms */}
      <path d="M18 18l-8 4 2 4 8-4-2-4zM30 18l8 4-2 4-8-4 2-4z" />
    </svg>
  );
}

export function GhoulIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Low crouch, predator stance, claw hands */}
      <ellipse cx="24" cy="12" rx="5" ry="5" />
      {/* Hunched back */}
      <path d="M14 16c0 0 4-2 10-2s10 2 10 2v8c0 2-4 4-10 4s-10-2-10-4v-8z" />
      {/* Crouched legs */}
      <path d="M14 24l-4 8 2 8 4 4h4l-2-8 4-4-8-8z" />
      <path d="M34 24l4 8-2 8-4 4h-4l2-8-4-4 8-8z" />
      {/* Claw arms reaching forward */}
      <path d="M14 20l-10 4 1 2 3-1 1 2 3-1 1 2 3-2-2-6z" />
      <path d="M34 20l10 4-1 2-3-1-1 2-3-1-1 2-3-2 2-6z" />
    </svg>
  );
}

export function LichIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Tall robed figure with staff */}
      {/* Hood/head */}
      <path d="M24 4c-4 0-7 3-7 6 0 2 1 4 3 5l-1 3h10l-1-3c2-1 3-3 3-5 0-3-3-6-7-6z" />
      {/* Skull face indication */}
      <circle cx="21" cy="9" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="27" cy="9" r="1.5" fill="currentColor" opacity="0.3" />
      {/* Robed body */}
      <path d="M16 18l-4 26h24l-4-26c0-2-4-2-12-2z" />
      {/* Staff */}
      <rect x="38" y="8" width="3" height="36" rx="1" />
      <circle cx="39.5" cy="6" r="4" />
      <circle cx="39.5" cy="6" r="2" opacity="0.5" />
      {/* Arm holding staff */}
      <path d="M30 22l10-6v4l-8 4-2-2z" />
    </svg>
  );
}

export function MysteryIcon({ size = 48, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Generic silhouette with "?" overlay */}
      <ellipse cx="24" cy="10" rx="5" ry="6" opacity="0.5" />
      <path
        d="M18 16v8l-2 4v16h16V28l-2-4v-8c0-2-4-2-6-2s-6 0-6 2z"
        opacity="0.5"
      />
      {/* Question mark */}
      <path d="M24 14c-4 0-6 2-6 5 0 2 1 3 3 4l1 3h4l1-3c2-1 3-2 3-4 0-3-2-5-6-5z" />
      <circle cx="24" cy="30" r="2" />
    </svg>
  );
}
