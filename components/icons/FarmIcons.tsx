import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

// Farm-themed icons for Zombie Farm branding

export function SkullIcon({ size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2C7 2 3 6 3 10.5c0 3 1.5 5.5 4 7v2.5c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2v-2.5c2.5-1.5 4-4 4-7C21 6 17 2 12 2zm-2 15v-2h4v2h-4zm2-4c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z" />
      <circle cx="9" cy="10" r="1.5" />
      <circle cx="15" cy="10" r="1.5" />
    </svg>
  );
}

export function BoneIcon({ size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M5 4c-1.7 0-3 1.3-3 3 0 1.2.7 2.2 1.7 2.7-.4.5-.7 1.2-.7 2 0 1.7 1.3 3 3 3 .4 0 .7-.1 1-.2l5 5.5 5-5.5c.3.1.6.2 1 .2 1.7 0 3-1.3 3-3 0-.8-.3-1.5-.7-2 1-.5 1.7-1.5 1.7-2.7 0-1.7-1.3-3-3-3-.8 0-1.5.3-2 .7-.5-1-1.5-1.7-2.7-1.7-1.2 0-2.2.7-2.7 1.7-.5-.4-1.2-.7-2-.7-1.7 0-3 1.3-3 3 0 .8.3 1.5.7 2-.4.5-.7 1.2-.7 2 0 .4.1.7.2 1L5 11c-.3.1-.6.2-1 .2-1.7 0-3-1.3-3-3 0-.8.3-1.5.7-2C.7 5.7 0 4.7 0 3.5 0 1.8 1.3.5 3 .5c.8 0 1.5.3 2 .7.5-.4 1.2-.7 2-.7 1.7 0 3 1.3 3 3 0 .4-.1.7-.2 1l3.2 3.5 3.2-3.5c-.1-.3-.2-.6-.2-1 0-1.7 1.3-3 3-3 .8 0 1.5.3 2 .7.5-.4 1.2-.7 2-.7 1.7 0 3 1.3 3 3 0 1.2-.7 2.2-1.7 2.7.4.5.7 1.2.7 2 0 1.7-1.3 3-3 3-.4 0-.7-.1-1-.2l-5 5.5-5-5.5z" />
    </svg>
  );
}

export function GravestoneIcon({ size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Gravestone shape */}
      <path d="M6 22v-12c0-4 3-8 6-8s6 4 6 8v12H6z" />
      {/* Cross decoration */}
      <rect x="11" y="6" width="2" height="8" fill="currentColor" opacity="0.3" />
      <rect x="9" y="8" width="6" height="2" fill="currentColor" opacity="0.3" />
      {/* Ground line */}
      <rect x="4" y="20" width="16" height="2" opacity="0.5" />
    </svg>
  );
}

export function ZombieFaceIcon({ size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Zombie head silhouette */}
      <path d="M12 2C7 2 4 6 4 10c0 2 .5 4 1.5 5.5L4 22h4l1-3h6l1 3h4l-1.5-6.5c1-1.5 1.5-3.5 1.5-5.5 0-4-3-8-8-8z" />
      {/* Hollow eyes */}
      <circle cx="9" cy="10" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="15" cy="10" r="2" fill="currentColor" opacity="0.3" />
      {/* Stitched mouth */}
      <path
        d="M8 15h8"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
        strokeDasharray="2 1"
      />
    </svg>
  );
}

export function GraveCropIcon({ size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Gravestone base */}
      <path d="M6 22v-10c0-3 2-6 5-6v-1c0 0-1-2 1-2s1 2 1 2v1c3 0 5 3 5 6v10H6z" />
      {/* Small sprout emerging */}
      <path
        d="M12 3c0 0-2 0-2 2s2 2 2 2c0 0 2 0 2-2s-2-2-2-2z"
        fill="#4ADE80"
      />
      <path d="M12 7v-2" stroke="#4ADE80" strokeWidth="1.5" />
      {/* Cross on gravestone */}
      <rect x="11" y="10" width="2" height="6" opacity="0.3" />
      <rect x="9" y="12" width="6" height="2" opacity="0.3" />
      {/* Ground */}
      <rect x="4" y="20" width="16" height="2" opacity="0.5" />
    </svg>
  );
}

export function BrandLogoIcon({ size = 32, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Gravestone with sprout - brand mark */}
      <path d="M8 28v-14c0-4 3-8 8-8s8 4 8 8v14H8z" />
      {/* Sprout */}
      <path
        d="M16 4c0 0-3 0-3 3s3 3 3 3c0 0 3 0 3-3s-3-3-3-3z"
        fill="#4ADE80"
      />
      <path d="M16 10V6" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" />
      {/* Second leaf */}
      <path
        d="M16 6c0 0 2-1 3 1s-1 3-1 3"
        fill="#4ADE80"
        opacity="0.7"
      />
      {/* Ground */}
      <rect x="6" y="26" width="20" height="2" opacity="0.5" />
    </svg>
  );
}

// Fence silhouette for P1 background
export function FenceSilhouetteIcon({ size = 200, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 200 100"
      width={size}
      height={size / 2}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Simple fence posts with crossbar */}
      <rect x="10" y="20" width="8" height="80" />
      <rect x="50" y="30" width="8" height="70" />
      <rect x="90" y="25" width="8" height="75" />
      <rect x="130" y="35" width="8" height="65" />
      <rect x="170" y="20" width="8" height="80" />
      {/* Crossbars */}
      <rect x="10" y="40" width="168" height="4" />
      <rect x="10" y="60" width="168" height="4" />
    </svg>
  );
}
