import { ComponentType, SVGProps } from "react";

// Zombie silhouette icons (brand IP)
export {
  ShamblerIcon,
  RunnerIcon,
  BruteIcon,
  SpitterIcon,
  GhoulIcon,
  LichIcon,
  MysteryIcon,
} from "./ZombieIcons";

// Farm-themed icons (brand IP)
export {
  SkullIcon,
  BoneIcon,
  GravestoneIcon,
  ZombieFaceIcon,
  GraveCropIcon,
  BrandLogoIcon,
  FenceSilhouetteIcon,
} from "./FarmIcons";

// Occult/ritual icons (Cult of the Lamb style)
export {
  OccultEyeIcon,
  RitualEyeIcon,
  CandleIcon,
  WaxSealIcon,
  RitualCircleIcon,
  SkullIcon as OccultSkullIcon,
  GravestoneIcon as OccultGravestoneIcon,
  BoneIcon as OccultBoneIcon,
} from "./occult-icons";

// Re-export lucide icons used in the project
export {
  Paintbrush,
  Layers,
  Code,
  Target,
  Volume2,
  Users,
} from "lucide-react";

// Icon size tokens
export const ICON_SIZES = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  "2xl": 48,
} as const;

export type IconSize = keyof typeof ICON_SIZES;

// Unified Icon component interface
export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: IconSize | number;
  className?: string;
}

// Helper to get pixel size
export function getIconSize(size: IconSize | number): number {
  if (typeof size === "number") return size;
  return ICON_SIZES[size];
}

// Icon registry for dynamic usage
import {
  ShamblerIcon,
  RunnerIcon,
  BruteIcon,
  SpitterIcon,
  GhoulIcon,
  LichIcon,
  MysteryIcon,
} from "./ZombieIcons";

import {
  SkullIcon,
  BoneIcon,
  GravestoneIcon,
  ZombieFaceIcon,
  GraveCropIcon,
  BrandLogoIcon,
} from "./FarmIcons";

export const ZombieIconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Shambler: ShamblerIcon,
  Runner: RunnerIcon,
  Brute: BruteIcon,
  Spitter: SpitterIcon,
  Ghoul: GhoulIcon,
  Lich: LichIcon,
  Mystery: MysteryIcon,
};

export const FarmIconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Skull: SkullIcon,
  Bone: BoneIcon,
  Gravestone: GravestoneIcon,
  ZombieFace: ZombieFaceIcon,
  GraveCrop: GraveCropIcon,
  BrandLogo: BrandLogoIcon,
};
