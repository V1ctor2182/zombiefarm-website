"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { BrandLogoIcon } from "@/components/icons";
import { RibbonButton } from "@/components/ui/ribbon-button";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Zombies", href: "#zombies" },
  { label: "Preview", href: "#preview" },
  { label: "Join Us", href: "#recruitment" },
];

const platformIcons = [
  {
    name: "Steam",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M11.64 5.93c1.35 0 2.45 1.1 2.45 2.45 0 1.35-1.1 2.45-2.45 2.45S9.2 9.73 9.2 8.38c0-1.35 1.1-2.45 2.45-2.45zm0-1.05c-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5 3.5-1.57 3.5-3.5-1.57-3.5-3.5-3.5zM12 0C5.37 0 0 5.37 0 12c0 5.5 3.7 10.13 8.74 11.54l2.93-4.11c-.26-.02-.52-.05-.79-.09l-2.1 2.95C4.94 21.3 2 17.04 2 12c0-5.51 4.49-10 10-10s10 4.49 10 10c0 3.87-2.21 7.22-5.43 8.87l-.62-1.46c2.56-1.4 4.3-4.09 4.3-7.18 0-4.53-3.68-8.21-8.21-8.21l-.04-.02zM9.75 16.83l1.84 4.33 2.57-3.61c-1.42.33-2.96.28-4.41-.72z" />
      </svg>
    ),
  },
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
];

// Ink drip SVG for bottom border
function InkDripBorder({ visible }: { visible: boolean }) {
  return (
    <div
      className={`absolute bottom-0 left-0 right-0 h-6 pointer-events-none transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ transform: "translateY(100%)" }}
    >
      <svg
        viewBox="0 0 1440 24"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          d={`
            M0,0 L0,4
            C60,6 80,2 120,5
            C160,8 180,3 240,6
            C300,9 320,4 360,7
            C400,10 420,3 480,6
            C540,9 560,4 620,7
            C680,10 700,3 760,6
            C820,9 840,4 900,7
            C960,10 980,3 1040,6
            C1100,9 1120,4 1180,7
            C1240,10 1260,3 1320,6
            C1380,9 1400,4 1440,6
            L1440,0 Z
          `}
          fill="#0f0f0f"
        />
        {/* Individual drips */}
        <ellipse cx="180" cy="12" rx="4" ry="8" fill="#0f0f0f" />
        <ellipse cx="420" cy="14" rx="3" ry="6" fill="#0f0f0f" />
        <ellipse cx="720" cy="16" rx="5" ry="10" fill="#0f0f0f" />
        <ellipse cx="1020" cy="12" rx="3" ry="7" fill="#0f0f0f" />
        <ellipse cx="1260" cy="14" rx="4" ry="8" fill="#0f0f0f" />
      </svg>
    </div>
  );
}

// Paper-styled search input
function PaperSearchBar() {
  const [searchValue, setSearchValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div
      className={`relative transition-all duration-200 ${
        isFocused ? "scale-105" : ""
      }`}
    >
      <div
        className="relative flex items-center"
        style={{
          background: "linear-gradient(180deg, #e8dcc8 0%, #d4c4a8 100%)",
          borderRadius: "4px",
          boxShadow: isFocused
            ? "0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.4)"
            : "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)",
          transform: "rotate(-0.5deg)",
        }}
      >
        {/* Paper texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 rounded"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
        <svg
          className="w-4 h-4 ml-2.5 text-charcoal-dark/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-24 lg:w-28 px-2 py-1.5 bg-transparent text-charcoal-dark text-sm placeholder:text-charcoal-dark/40 focus:outline-none"
          style={{ fontFamily: "var(--font-caveat)", fontSize: "14px" }}
        />
      </div>
    </div>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${isScrolled ? "navbar-blur navbar-shadow" : "bg-transparent"}
        `}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Crimson accent line at top */}
        <div
          className={`
            absolute top-0 left-0 right-0 h-[2px]
            bg-gradient-to-r from-transparent via-crimson to-transparent
            transition-opacity duration-300
            ${isScrolled ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* Ink drip bottom border on scroll */}
        <InkDripBorder visible={isScrolled} />

        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* LEFT: Primary CTA */}
            <div className="hidden md:flex items-center flex-shrink-0">
              <RibbonButton
                size="sm"
                variant="crimson"
                onClick={() => {
                  // Trigger trailer dialog - we'll dispatch a custom event
                  window.dispatchEvent(new CustomEvent("open-trailer"));
                }}
              >
                <svg className="w-4 h-4 mr-1.5 inline" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                Trailer
              </RibbonButton>
            </div>

            {/* CENTER: Logo + Nav Links */}
            <div className="flex items-center gap-6 lg:gap-8 flex-1 justify-center">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
                <motion.div
                  className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-crimson/20 flex items-center justify-center border border-crimson/30"
                  whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: -5 }}
                >
                  <BrandLogoIcon size={22} className="text-crimson" />
                </motion.div>
                <span className="hidden lg:block font-[family-name:var(--font-creepster)] text-lg text-paper-cream tracking-wider group-hover:text-crimson transition-colors">
                  Zombie Farm
                </span>
              </Link>

              {/* Desktop Nav Links */}
              <div className="hidden md:flex items-center gap-4 lg:gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="relative text-paper-cream/70 hover:text-paper-cream transition-colors text-sm font-medium group"
                  >
                    {link.label}
                    {/* Underline effect */}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-crimson transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </div>
            </div>

            {/* RIGHT: Platform Icons + Search */}
            <div className="hidden md:flex items-center gap-3 lg:gap-4 flex-shrink-0">
              {/* Platform Icons */}
              <div className="flex items-center gap-2">
                {platformIcons.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.href}
                    className="w-8 h-8 rounded-lg bg-charcoal-light/50 border border-paper-cream/10 flex items-center justify-center text-paper-cream/60 hover:text-cyan-ice hover:border-cyan-ice/30 hover:bg-charcoal-light/70 transition-all"
                    aria-label={platform.name}
                  >
                    {platform.icon}
                  </a>
                ))}
              </div>

              {/* Paper Search Bar */}
              <PaperSearchBar />
            </div>

            {/* Mobile: Logo left, menu button right */}
            <Link href="/" className="flex md:hidden items-center gap-2 group">
              <motion.div
                className="w-9 h-9 rounded-xl bg-crimson/20 flex items-center justify-center border border-crimson/30"
                whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: -5 }}
              >
                <BrandLogoIcon size={22} className="text-crimson" />
              </motion.div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center text-paper-cream"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <motion.div
                animate={isMobileMenuOpen ? "open" : "closed"}
                className="relative w-6 h-5"
              >
                <motion.span
                  className="absolute left-0 w-6 h-0.5 bg-current"
                  variants={{
                    closed: { top: 0, rotate: 0 },
                    open: { top: "50%", rotate: 45, y: "-50%" },
                  }}
                />
                <motion.span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-0.5 bg-current"
                  variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 },
                  }}
                />
                <motion.span
                  className="absolute left-0 w-6 h-0.5 bg-current"
                  variants={{
                    closed: { bottom: 0, rotate: 0 },
                    open: { bottom: "50%", rotate: -45, y: "50%" },
                  }}
                />
              </motion.div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-charcoal-dark/95 backdrop-blur-md"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              className="absolute inset-x-0 top-20 p-6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="bg-charcoal border border-paper-cream/10 rounded-xl p-6 space-y-6">
                {/* Watch Trailer CTA */}
                <RibbonButton
                  size="md"
                  variant="crimson"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent("open-trailer"));
                  }}
                >
                  <svg className="w-5 h-5 mr-2 inline" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                  Watch Trailer
                </RibbonButton>

                {/* Divider */}
                <div className="h-px bg-paper-cream/10" />

                {/* Nav Links */}
                <div className="space-y-4">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.label}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        className="block text-paper-cream text-lg font-medium py-2 hover:text-crimson transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-paper-cream/10" />

                {/* Platform Links */}
                <div className="flex justify-center gap-4">
                  {platformIcons.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.href}
                      className="w-12 h-12 rounded-lg bg-charcoal-light border border-paper-cream/10 flex items-center justify-center text-paper-cream/60 hover:text-cyan-ice hover:border-cyan-ice/30 transition-all"
                      aria-label={platform.name}
                    >
                      {platform.icon}
                    </a>
                  ))}
                </div>

                {/* Join Horde CTA */}
                <RibbonButton
                  size="md"
                  variant="gold"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Join the Horde
                </RibbonButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
