interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

// Stylized occult eye
export function OccultEyeIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer eye shape */}
      <path
        d="M12 5C7 5 3 9 2 12C3 15 7 19 12 19C17 19 21 15 22 12C21 9 17 5 12 5Z"
        fill="currentColor"
        opacity="0.2"
      />
      {/* Eye outline */}
      <path
        d="M12 5C7 5 3 9 2 12C3 15 7 19 12 19C17 19 21 15 22 12C21 9 17 5 12 5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Iris */}
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      {/* Pupil */}
      <circle cx="12" cy="12" r="2" fill="#0f0f0f" />
      {/* Highlight */}
      <circle cx="13.5" cy="10.5" r="1" fill="white" opacity="0.8" />
    </svg>
  );
}

// Glowing ritual eye with triangle
export function RitualEyeIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Triangle frame */}
      <path
        d="M12 2L22 20H2L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Inner triangle */}
      <path
        d="M12 6L18 17H6L12 6Z"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.5"
        fill="none"
      />
      {/* Eye */}
      <ellipse cx="12" cy="13" rx="4" ry="2.5" fill="currentColor" />
      <circle cx="12" cy="13" r="1.5" fill="#0f0f0f" />
      <circle cx="12.5" cy="12.5" r="0.5" fill="white" opacity="0.8" />
    </svg>
  );
}

// Candle icon
export function CandleIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Candle body */}
      <rect x="9" y="10" width="6" height="12" rx="1" fill="currentColor" opacity="0.8" />
      {/* Dripping wax */}
      <path
        d="M9 12C8 12 8 14 9 14V10C9 10 9 12 9 12Z"
        fill="currentColor"
        opacity="0.6"
      />
      <path
        d="M15 11C16 11 16 13 15 13V10C15 10 15 11 15 11Z"
        fill="currentColor"
        opacity="0.6"
      />
      {/* Wick */}
      <rect x="11.5" y="8" width="1" height="3" fill="currentColor" opacity="0.4" />
      {/* Flame */}
      <path
        d="M12 2C12 2 14 5 14 6.5C14 8 13 9 12 9C11 9 10 8 10 6.5C10 5 12 2 12 2Z"
        fill="#ff6b35"
      />
      {/* Flame inner */}
      <path
        d="M12 4C12 4 13 5.5 13 6.2C13 7 12.5 7.5 12 7.5C11.5 7.5 11 7 11 6.2C11 5.5 12 4 12 4Z"
        fill="#ffcc00"
      />
      {/* Flame highlight */}
      <ellipse cx="12" cy="6" rx="0.5" ry="1" fill="white" opacity="0.6" />
    </svg>
  );
}

// Wax seal icon
export function WaxSealIcon({ size = 24, className = "", style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Irregular seal shape */}
      <path
        d="M12 2C14 3 16 2.5 18 4C20 5.5 21 7 20 9C21 11 20 13 18 15C19 17 18 19 16 20C14 21 13 22 11 21C9 22 7 21 5 20C3 19 2 17 3 15C1 13 2 11 3 9C2 7 3 5 5 4C7 2.5 9 3 12 2Z"
        fill="currentColor"
      />
      {/* Inner circle */}
      <circle cx="12" cy="12" r="6" fill="currentColor" opacity="0.8" />
      {/* Skull emblem */}
      <circle cx="12" cy="11" r="3" fill="#0f0f0f" opacity="0.3" />
      <circle cx="10.5" cy="10.5" r="0.8" fill="#0f0f0f" />
      <circle cx="13.5" cy="10.5" r="0.8" fill="#0f0f0f" />
      <path d="M10 13L12 14L14 13" stroke="#0f0f0f" strokeWidth="0.5" fill="none" />
    </svg>
  );
}

// Ritual circle
export function RitualCircleIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer circle */}
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" fill="none" />
      {/* Middle circle */}
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.7" />
      {/* Inner circle */}
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.5" />
      {/* Pentagram */}
      <path
        d="M12 4L14.5 10H19.5L15.5 14L17 20L12 16L7 20L8.5 14L4.5 10H9.5L12 4Z"
        stroke="currentColor"
        strokeWidth="0.75"
        fill="none"
        opacity="0.6"
      />
      {/* Runes/marks around */}
      <line x1="12" y1="2" x2="12" y2="4" stroke="currentColor" strokeWidth="0.5" />
      <line x1="12" y1="20" x2="12" y2="22" stroke="currentColor" strokeWidth="0.5" />
      <line x1="2" y1="12" x2="4" y2="12" stroke="currentColor" strokeWidth="0.5" />
      <line x1="20" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}

// Gravestone icon
export function GravestoneIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Gravestone shape */}
      <path d="M6 22V10C6 7 8 4 12 4C16 4 18 7 18 10V22H6Z" />
      {/* Cross */}
      <rect x="11" y="7" width="2" height="8" fill="#0f0f0f" opacity="0.3" />
      <rect x="9" y="9" width="6" height="2" fill="#0f0f0f" opacity="0.3" />
      {/* Ground */}
      <rect x="4" y="20" width="16" height="2" rx="1" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

// Skull icon (simpler, more stylized)
export function SkullIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Skull shape */}
      <path d="M12 2C7 2 4 6 4 10C4 13 5 15 7 16V20C7 21 8 22 9 22H15C16 22 17 21 17 20V16C19 15 20 13 20 10C20 6 17 2 12 2Z" />
      {/* Eye sockets */}
      <ellipse cx="9" cy="10" rx="2" ry="2.5" fill="#0f0f0f" />
      <ellipse cx="15" cy="10" rx="2" ry="2.5" fill="#0f0f0f" />
      {/* Nose */}
      <path d="M12 12L10.5 15H13.5L12 12Z" fill="#0f0f0f" />
      {/* Teeth */}
      <rect x="8" y="17" width="2" height="3" fill="#0f0f0f" opacity="0.5" />
      <rect x="11" y="17" width="2" height="3" fill="#0f0f0f" opacity="0.5" />
      <rect x="14" y="17" width="2" height="3" fill="#0f0f0f" opacity="0.5" />
    </svg>
  );
}

// Bone icon
export function BoneIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Bone shape */}
      <path d="M5 5C3 5 2 6.5 2 8C2 9.5 3 11 5 11C5 11 5 13 5 13C5 13 3 13 3 15C3 17 4.5 18 6 18C7.5 18 9 17 9 15L15 9C17 9 18 7.5 18 6C18 4.5 17 3 15 3C13 3 13 5 13 5L9 9C9 7 7.5 6 6 6C4.5 6 5 5 5 5Z" />
      {/* Top right bulb */}
      <circle cx="19" cy="5" r="3" />
      <circle cx="21" cy="7" r="2" />
      {/* Bottom left bulb */}
      <circle cx="5" cy="19" r="3" />
      <circle cx="3" cy="17" r="2" />
    </svg>
  );
}
