"use client";

import { useState, useTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitWaitlist } from "@/app/actions/waitlist";
import { RibbonButton } from "@/components/ui/ribbon-button";
import { SmokyBackground } from "@/components/decorations/smoky-blob";
import { PaperFrame } from "@/components/decorations/paper-frame";
import { RitualCircleIcon, CandleIcon, SkullIcon } from "@/components/icons";

const interests = [
  { value: "farming", label: "The Growing" },
  { value: "combat", label: "The War" },
  { value: "building", label: "The Building" },
  { value: "collecting", label: "The Hunt" },
];

interface WaitlistFormProps {
  variant?: "default" | "minimal" | "footer";
  className?: string;
}

export function WaitlistForm({ variant = "default", className = "" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    startTransition(async () => {
      const result = await submitWaitlist({ email, interest, honeypot });
      setStatus(result.success ? "success" : "error");
      setMessage(result.message);

      if (result.success) {
        setEmail("");
        setInterest("");
      }
    });
  };

  if (variant === "minimal") {
    return (
      <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-3 ${className}`}>
        {/* Honeypot field - hidden from users */}
        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isPending || status === "success"}
          className="bg-charcoal border-paper-cream/20 text-paper-cream placeholder:text-paper-cream/40 focus:border-cyan-ice h-12"
        />
        <RibbonButton
          type="submit"
          variant="crimson"
          size="md"
          disabled={isPending || status === "success"}
        >
          {isPending ? "Joining..." : status === "success" ? "Joined!" : "Join Waitlist"}
        </RibbonButton>

        {message && (
          <p className={`text-sm mt-2 ${status === "success" ? "text-cyan-ice" : "text-crimson"}`}>
            {message}
          </p>
        )}
      </form>
    );
  }

  if (variant === "footer") {
    return (
      <form onSubmit={handleSubmit} className={`space-y-3 ${className}`}>
        {/* Honeypot */}
        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <Input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isPending || status === "success"}
          className="bg-charcoal-dark border-paper-cream/20 text-paper-cream placeholder:text-paper-cream/40 focus:border-cyan-ice"
        />
        <RibbonButton
          type="submit"
          variant="crimson"
          size="sm"
          disabled={isPending || status === "success"}
          className="w-full"
        >
          {isPending ? "..." : status === "success" ? "You're In!" : "Get Notified"}
        </RibbonButton>

        {message && (
          <p className={`text-xs ${status === "success" ? "text-cyan-ice" : "text-crimson"}`}>
            {message}
          </p>
        )}
      </form>
    );
  }

  // Default full variant - Ritual Altar Design
  return (
    <section id="waitlist" className="relative py-24 md:py-32 overflow-hidden bg-charcoal-dark">
      {/* Smoky atmospheric background */}
      <SmokyBackground variant="dramatic" />

      {/* Large glowing ritual circle behind form */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        animate={shouldReduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <RitualCircleIcon size={600} className="text-crimson opacity-20" />
      </motion.div>

      {/* Secondary inner ritual circle - counter rotation */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        animate={shouldReduceMotion ? {} : { rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <RitualCircleIcon size={400} className="text-cyan-ice opacity-10" />
      </motion.div>

      {/* Floating candles - left side */}
      <motion.div
        className="absolute top-1/4 left-8 md:left-16 lg:left-32 hidden md:block"
        animate={shouldReduceMotion ? {} : { y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" as const }}
      >
        <div className={shouldReduceMotion ? "" : "animate-candle"}>
          <CandleIcon size={48} className="text-gold-accent" />
        </div>
        {/* Candle glow */}
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full blur-xl"
          style={{ background: "rgba(255, 107, 53, 0.5)" }}
        />
      </motion.div>

      {/* Floating candles - right side */}
      <motion.div
        className="absolute top-1/3 right-8 md:right-16 lg:right-32 hidden md:block"
        animate={shouldReduceMotion ? {} : { y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" as const }}
      >
        <div className={shouldReduceMotion ? "" : "animate-candle"}>
          <CandleIcon size={44} className="text-gold-accent" />
        </div>
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full blur-xl"
          style={{ background: "rgba(255, 107, 53, 0.4)" }}
        />
      </motion.div>

      {/* Decorative skulls */}
      <div className="absolute bottom-24 left-12 opacity-15 hidden lg:block">
        <SkullIcon size={56} className="text-paper-cream" />
      </div>
      <div className="absolute bottom-32 right-16 opacity-10 hidden lg:block">
        <SkullIcon size={48} className="text-paper-cream" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          {/* Paper scroll form container */}
          <PaperFrame
            variant="cream"
            tornEdges="all"
            rotation={0}
            showTape
            hoverLift={false}
            className="p-8 md:p-10"
          >
            {/* Header with occult styling */}
            <div className="text-center mb-8">
              {/* Ritual eye icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-crimson/10 border-2 border-crimson/30 mb-4">
                <svg className="w-8 h-8 text-crimson" viewBox="0 0 24 24" fill="none">
                  {/* Eye shape */}
                  <path
                    d="M12 5C7 5 3 9 2 12C3 15 7 19 12 19C17 19 21 15 22 12C21 9 17 5 12 5Z"
                    fill="currentColor"
                    opacity="0.2"
                  />
                  <path
                    d="M12 5C7 5 3 9 2 12C3 15 7 19 12 19C17 19 21 15 22 12C21 9 17 5 12 5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <circle cx="12" cy="12" r="4" fill="currentColor" />
                  <circle cx="12" cy="12" r="2" fill="#f5f0e6" />
                </svg>
              </div>

              <h2 className="font-[family-name:var(--font-creepster)] text-3xl md:text-4xl text-charcoal-dark tracking-wider mb-2">
                Rise from the Grave First
              </h2>
              <p
                className="text-charcoal/70"
                style={{ fontFamily: "var(--font-caveat)", fontSize: "1.2rem" }}
              >
                The soil is warming. Be there when it breaks.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-charcoal-dark mb-2 uppercase tracking-wide"
                >
                  Your Sigil (Email)
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="necromancer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isPending || status === "success"}
                  className="bg-paper-aged border-gold-accent/50 text-charcoal-dark placeholder:text-charcoal/40 focus:border-crimson h-12 rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="block text-sm font-semibold text-charcoal-dark mb-2 uppercase tracking-wide"
                >
                  What Calls to You?
                </label>
                <Select
                  value={interest}
                  onValueChange={setInterest}
                  disabled={isPending || status === "success"}
                >
                  <SelectTrigger className="bg-paper-aged border-gold-accent/50 text-charcoal-dark h-12 rounded-none">
                    <SelectValue placeholder="Choose your path..." />
                  </SelectTrigger>
                  <SelectContent className="bg-paper-cream border-gold-accent/50 rounded-none">
                    {interests.map((item) => (
                      <SelectItem
                        key={item.value}
                        value={item.value}
                        className="text-charcoal-dark focus:bg-gold-accent/20 focus:text-charcoal-dark rounded-none"
                      >
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Ribbon submit button */}
              <div className="pt-2">
                <RibbonButton
                  type="submit"
                  variant="crimson"
                  size="lg"
                  glowing
                  disabled={isPending || status === "success"}
                  className="w-full"
                >
                  {isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Summoning...
                    </span>
                  ) : status === "success" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Welcome to the Horde!
                    </span>
                  ) : (
                    "Join the Horde"
                  )}
                </RibbonButton>
              </div>

              {message && status === "error" && (
                <p className="text-sm text-center text-crimson font-semibold">{message}</p>
              )}
            </form>

            {/* Social proof with wax seal styling */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-gold-accent/30 text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-crimson" />
                <p
                  className="text-charcoal/70"
                  style={{ fontFamily: "var(--font-caveat)", fontSize: "1.1rem" }}
                >
                  <span className="text-crimson font-bold">1,247</span> souls already waiting in the dark
                </p>
                <div className="w-2 h-2 rounded-full bg-crimson" />
              </div>
            </div>
          </PaperFrame>
        </motion.div>
      </div>
    </section>
  );
}
