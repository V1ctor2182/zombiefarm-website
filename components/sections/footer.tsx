"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { WaitlistForm } from "./waitlist-form";
import { BrandLogoIcon, GravestoneIcon, SkullIcon, BoneIcon } from "@/components/icons";

const socialLinks = [
  {
    name: "Discord",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
];

const footerLinks = [
  {
    title: "Game",
    links: [
      { label: "Features", href: "#features" },
      { label: "Zombies", href: "#zombies" },
      { label: "Roadmap", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Discord", href: "#" },
      { label: "Twitter", href: "#" },
      { label: "Reddit", href: "#" },
      { label: "Devlog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#recruitment" },
      { label: "Press Kit", href: "#" },
      { label: "Contact", href: "mailto:hello@zombiefarm.game" },
    ],
  },
];

// Expanded graveyard silhouette SVG component with more elements
function GraveyardSilhouette({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden">
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-auto"
        style={{ minHeight: "180px" }}
      >
        {/* Background hill layers */}
        <ellipse cx="300" cy="220" rx="400" ry="60" fill="#0c0c0c" />
        <ellipse cx="1100" cy="230" rx="500" ry="50" fill="#0b0b0b" />

        {/* Ground */}
        <rect x="0" y="220" width="1440" height="60" fill="#0a0a0a" />

        {/* Grave mounds - more organic */}
        <ellipse cx="60" cy="220" rx="70" ry="12" fill="#0e0e0e" />
        <ellipse cx="200" cy="225" rx="55" ry="10" fill="#0c0c0c" />
        <ellipse cx="380" cy="220" rx="80" ry="14" fill="#0d0d0d" />
        <ellipse cx="550" cy="225" rx="60" ry="11" fill="#0c0c0c" />
        <ellipse cx="720" cy="220" rx="90" ry="16" fill="#0e0e0e" />
        <ellipse cx="900" cy="225" rx="65" ry="12" fill="#0c0c0c" />
        <ellipse cx="1080" cy="220" rx="75" ry="13" fill="#0d0d0d" />
        <ellipse cx="1260" cy="225" rx="85" ry="15" fill="#0c0c0c" />
        <ellipse cx="1400" cy="220" rx="60" ry="11" fill="#0e0e0e" />

        {/* Dead tree 1 - left side */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ transformOrigin: "60px 220px" }}>
          <path
            d="M50 220 V80 M50 100 L20 50 M50 120 L80 70 M50 140 L30 100 M50 90 L70 55"
            stroke="#151515"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Crow on branch */}
          <ellipse cx="20" cy="48" rx="8" ry="5" fill="#151515" />
          <path d="M12 48 L8 50" stroke="#151515" strokeWidth="2" />
        </g>

        {/* Tombstone cluster 1 */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "0.5s", transformOrigin: "130px 220px" }}>
          <path d="M110 220 V150 Q110 130 130 130 Q150 130 150 150 V220" fill="#181818" />
          <path d="M120 165 H140 M130 155 V175" stroke="#0f0f0f" strokeWidth="2" />
        </g>

        {/* Tombstone 2 - cross */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "1s", transformOrigin: "220px 220px" }}>
          <rect x="215" y="130" width="14" height="90" fill="#1a1a1a" />
          <rect x="203" y="150" width="38" height="12" fill="#1a1a1a" />
        </g>

        {/* Broken fence section 1 */}
        <rect x="280" y="180" width="5" height="45" fill="#151515" transform="rotate(-3 282 200)" />
        <rect x="295" y="185" width="5" height="40" fill="#151515" transform="rotate(2 298 200)" />
        <rect x="310" y="178" width="5" height="47" fill="#151515" transform="rotate(-5 312 200)" />
        <path d="M282 195 Q295 190 310 195" stroke="#151515" strokeWidth="2" fill="none" />
        <path d="M282 208 Q295 205 310 210" stroke="#151515" strokeWidth="2" fill="none" />

        {/* Tombstone 3 - tall leaning */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "0.3s", transformOrigin: "400px 220px" }}>
          <path d="M380 220 L385 120 L395 110 L420 110 L430 120 L435 220" fill="#161616" transform="rotate(3 407 220)" />
          <text x="400" y="170" fill="#0d0d0d" fontSize="12" fontFamily="serif" textAnchor="middle">RIP</text>
        </g>

        {/* Angel statue silhouette */}
        <g transform="translate(500, 120)">
          <ellipse cx="0" cy="95" rx="25" ry="8" fill="#0f0f0f" />
          <rect x="-10" y="50" width="20" height="50" fill="#171717" />
          <circle cx="0" cy="40" r="12" fill="#171717" />
          {/* Wings */}
          <path d="M-10 50 Q-35 30 -25 60" fill="#171717" />
          <path d="M10 50 Q35 30 25 60" fill="#171717" />
        </g>

        {/* Tombstone cluster 2 */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "0.7s", transformOrigin: "620px 220px" }}>
          <path d="M600 220 V160 Q600 145 620 145 Q640 145 640 160 V220" fill="#191919" />
          <rect x="595" y="210" width="50" height="12" fill="#1a1a1a" />
        </g>

        {/* Small tombstones in back */}
        <rect x="680" y="180" width="15" height="40" rx="2" fill="#121212" />
        <rect x="700" y="175" width="12" height="45" rx="2" fill="#101010" />

        {/* Central large monument */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "0.2s", transformOrigin: "780px 220px" }}>
          <rect x="750" y="210" width="60" height="15" fill="#1a1a1a" />
          <rect x="755" y="195" width="50" height="20" fill="#181818" />
          <rect x="765" y="120" width="30" height="80" fill="#171717" />
          <path d="M765 120 L780 90 L795 120" fill="#171717" />
          {/* Skull emblem */}
          <circle cx="780" cy="150" r="10" fill="#0f0f0f" />
          <ellipse cx="776" cy="148" rx="3" ry="4" fill="#171717" />
          <ellipse cx="784" cy="148" rx="3" ry="4" fill="#171717" />
        </g>

        {/* Broken fence section 2 */}
        <rect x="860" y="182" width="5" height="43" fill="#151515" transform="rotate(4 862 200)" />
        <rect x="875" y="175" width="5" height="50" fill="#151515" />
        <rect x="890" y="180" width="5" height="45" fill="#151515" transform="rotate(-2 892 200)" />
        <path d="M862 195 Q875 192 890 196" stroke="#151515" strokeWidth="2" fill="none" />

        {/* Tombstone - ornate */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "0.9s", transformOrigin: "970px 220px" }}>
          <path d="M950 220 V140 Q970 110 990 140 V220" fill="#181818" />
          <circle cx="970" cy="155" r="10" fill="#0f0f0f" />
          <ellipse cx="970" cy="155" rx="5" ry="8" fill="#181818" />
        </g>

        {/* Cross tombstone */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "0.4s", transformOrigin: "1070px 220px" }}>
          <rect x="1062" y="120" width="16" height="100" fill="#1a1a1a" />
          <rect x="1048" y="140" width="44" height="14" fill="#1a1a1a" />
        </g>

        {/* Tombstone cluster 3 */}
        <path d="M1150 220 V165 L1165 150 L1180 165 V220" fill="#171717" />
        <rect x="1200" y="160" width="22" height="60" rx="3" fill="#151515" transform="rotate(-2 1211 220)" />

        {/* Dead tree 2 - right side with hanging rope */}
        <g className={shouldReduceMotion ? "" : "animate-gravestone-wobble"} style={{ animationDelay: "1.2s", transformOrigin: "1320px 220px" }}>
          <path
            d="M1320 220 V60 M1320 80 L1370 40 M1320 100 L1280 65 M1320 130 L1350 110"
            stroke="#161616"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Hanging lantern */}
          <path d="M1355 50 V70" stroke="#141414" strokeWidth="2" />
          <rect x="1350" y="70" width="10" height="15" fill="#141414" />
        </g>

        {/* More fence posts */}
        <rect x="1380" y="175" width="5" height="50" fill="#151515" />
        <rect x="1395" y="180" width="5" height="45" fill="#151515" transform="rotate(3 1397 200)" />
        <rect x="1410" y="178" width="5" height="47" fill="#151515" transform="rotate(-2 1412 200)" />
        <path d="M1382 193 Q1397 190 1412 194" stroke="#151515" strokeWidth="2" fill="none" />

        {/* Ground details - bones and debris */}
        <ellipse cx="150" cy="228" rx="8" ry="3" fill="#141414" transform="rotate(-15 150 228)" />
        <ellipse cx="500" cy="230" rx="6" ry="2" fill="#131313" transform="rotate(10 500 230)" />
        <ellipse cx="850" cy="227" rx="7" ry="2.5" fill="#141414" transform="rotate(-20 850 227)" />
        <ellipse cx="1200" cy="229" rx="5" ry="2" fill="#131313" transform="rotate(25 1200 229)" />

        {/* Skull on ground */}
        <circle cx="1000" cy="225" r="8" fill="#161616" />
        <ellipse cx="996" cy="223" rx="2" ry="3" fill="#0f0f0f" />
        <ellipse cx="1004" cy="223" rx="2" ry="3" fill="#0f0f0f" />
      </svg>
    </div>
  );
}

// Wooden sign styled link for footer
function WoodenSignLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="relative inline-block px-3 py-1.5 text-paper-cream/70 hover:text-paper-cream text-sm transition-all duration-200 group"
    >
      {/* Wood plank background */}
      <span
        className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background: "linear-gradient(180deg, #3d2817 0%, #2a1a0f 50%, #1f140a 100%)",
          boxShadow: "0 2px 4px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      />
      {/* Nail holes */}
      <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-charcoal-dark/50 opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute right-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-charcoal-dark/50 opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="relative z-10">{children}</span>
    </a>
  );
}

export function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Transform values for parallax layers
  const fogY1 = useTransform(scrollYProgress, [0, 1], [100, -50]);
  const fogY2 = useTransform(scrollYProgress, [0, 1], [80, -30]);
  const fogY3 = useTransform(scrollYProgress, [0, 1], [60, -20]);

  return (
    <footer ref={containerRef} className="relative pt-20 pb-8 overflow-hidden bg-charcoal-dark">
      {/* Layered parallax fog effects */}
      <div className="absolute bottom-0 left-0 right-0 h-96 pointer-events-none overflow-hidden">
        {/* Back fog layer - purple */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-full"
          style={{
            y: shouldReduceMotion ? 0 : fogY1,
            background: "linear-gradient(to top, rgba(45, 27, 78, 0.4) 0%, rgba(45, 27, 78, 0.1) 50%, transparent 100%)",
          }}
        />

        {/* Mid fog layer - crimson tint */}
        <motion.div
          className={`absolute inset-x-0 bottom-0 h-3/4 ${shouldReduceMotion ? "" : "animate-fog"}`}
          style={{
            y: shouldReduceMotion ? 0 : fogY2,
            background: "linear-gradient(to top, rgba(196, 30, 58, 0.15) 0%, rgba(196, 30, 58, 0.05) 40%, transparent 100%)",
          }}
        />

        {/* Front fog wisps */}
        <motion.div
          className={`absolute inset-x-0 bottom-0 h-1/2 ${shouldReduceMotion ? "" : "animate-fog"}`}
          style={{
            y: shouldReduceMotion ? 0 : fogY3,
            background: "radial-gradient(ellipse 80% 100% at 20% 100%, rgba(100, 100, 120, 0.2) 0%, transparent 70%)",
            animationDelay: "1s",
          }}
        />
        <motion.div
          className={`absolute inset-x-0 bottom-0 h-1/2 ${shouldReduceMotion ? "" : "animate-fog"}`}
          style={{
            y: shouldReduceMotion ? 0 : fogY3,
            background: "radial-gradient(ellipse 60% 100% at 80% 100%, rgba(100, 100, 120, 0.15) 0%, transparent 60%)",
            animationDelay: "2.5s",
          }}
        />
      </div>

      {/* Graveyard silhouette at bottom */}
      <GraveyardSilhouette shouldReduceMotion={!!shouldReduceMotion} />

      {/* Floating decorative elements */}
      <div className="absolute top-16 left-8 opacity-10 hidden lg:block">
        <SkullIcon size={32} className="text-paper-cream" />
      </div>
      <div className="absolute top-24 right-12 opacity-10 hidden lg:block">
        <BoneIcon size={28} className="text-paper-cream" />
      </div>

      {/* Top crimson glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-crimson/40 to-transparent" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Newsletter section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto text-center mb-16"
        >
          <h3 className="font-[family-name:var(--font-creepster)] text-2xl text-paper-cream tracking-wider mb-3">
            Get Notified When We Launch
          </h3>
          <p
            className="text-paper-cream/60 text-sm mb-6"
            style={{ fontFamily: "var(--font-caveat)", fontSize: "1.1rem" }}
          >
            The ground stirs. Be there when it opens.
          </p>
          <WaitlistForm variant="footer" className="max-w-sm mx-auto" />
        </motion.div>

        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-crimson/30"
                style={{
                  background: "linear-gradient(135deg, rgba(196, 30, 58, 0.2) 0%, rgba(139, 0, 0, 0.1) 100%)",
                }}
              >
                <BrandLogoIcon size={24} className="text-crimson" />
              </div>
              <span className="font-[family-name:var(--font-creepster)] text-xl text-paper-cream tracking-wider">
                Zombie Farm
              </span>
            </div>
            <p
              className="text-paper-cream/50 text-sm mb-4 max-w-xs"
              style={{ fontFamily: "var(--font-caveat)", fontSize: "1rem" }}
            >
              What you plant here doesn&apos;t die. It waits.
            </p>

            {/* Social links with gravestone style */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-9 h-9 rounded-t-lg bg-charcoal border border-paper-cream/10 border-b-2 border-b-paper-cream/20 flex items-center justify-center text-paper-cream/60 hover:text-cyan-ice hover:border-cyan-ice/30 transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns with tombstone header style */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <div className="flex items-center gap-2 mb-4">
                <GravestoneIcon size={16} className="text-paper-cream/30" />
                <h4 className="text-paper-cream font-semibold text-sm uppercase tracking-wide">
                  {group.title}
                </h4>
              </div>
              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <WoodenSignLink href={link.href}>
                      {link.label}
                    </WoodenSignLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar with fence style */}
        <div className="border-t border-dashed border-paper-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-paper-cream/40 text-xs">
            &copy; {new Date().getFullYear()} Zombie Farm. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-paper-cream/40 hover:text-paper-cream/60 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-paper-cream/40 hover:text-paper-cream/60 text-xs transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

        {/* Final epitaph */}
        <div className="text-center mt-8">
          <p
            className="text-paper-cream/30 text-xs"
            style={{ fontFamily: "var(--font-caveat)", fontSize: "0.9rem" }}
          >
            &quot;Here lies your free time. It was fun while it lasted.&quot;
          </p>
        </div>
      </div>
    </footer>
  );
}
