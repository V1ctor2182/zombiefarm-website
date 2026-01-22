"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitWaitlist } from "@/app/actions/waitlist";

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
          className="bg-[#151022] border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80] h-12"
        />
        <Button
          type="submit"
          disabled={isPending || status === "success"}
          className="glow-toxic bg-[#4ADE80] hover:bg-[#3FCF70] text-[#0B0A10] font-bold h-12 px-6 rounded-lg whitespace-nowrap"
        >
          {isPending ? "Joining..." : status === "success" ? "Joined!" : "Join Waitlist"}
        </Button>

        {message && (
          <p className={`text-sm mt-2 ${status === "success" ? "text-[#4ADE80]" : "text-[#DC2626]"}`}>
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
          className="bg-[#0B0A10] border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80]"
        />
        <Button
          type="submit"
          disabled={isPending || status === "success"}
          className="w-full bg-[#4ADE80] hover:bg-[#3FCF70] text-[#0B0A10] font-semibold"
        >
          {isPending ? "..." : status === "success" ? "You're In!" : "Get Notified"}
        </Button>

        {message && (
          <p className={`text-xs ${status === "success" ? "text-[#4ADE80]" : "text-[#DC2626]"}`}>
            {message}
          </p>
        )}
      </form>
    );
  }

  // Default full variant
  return (
    <section id="waitlist" className="relative py-24 md:py-32 overflow-hidden bg-vignette bg-grain">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A10] via-[#151022] to-[#0B0A10]" />

      {/* Subtle organic texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 40% 30%, rgba(74, 222, 128, 0.5) 0%, transparent 50%),
            radial-gradient(ellipse at 60% 70%, rgba(45, 27, 78, 0.6) 0%, transparent 50%)
          `,
        }}
      />

      {/* Breathing ambient elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-[#4ADE80]/10 blur-3xl animate-breathe-slow" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-[#2D1B4E]/40 blur-3xl animate-breathe" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#4ADE80]/5 blur-3xl animate-breathe-slow pointer-events-none" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          {/* Card */}
          <div className="bg-[#151022]/80 backdrop-blur-sm border border-[#F5F5DC]/10 rounded-2xl p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#4ADE80]/10 mb-4">
                <svg className="w-8 h-8 text-[#4ADE80]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L12 6M12 18L12 22M4 12L2 12M22 12L20 12M6.34 6.34L4.93 4.93M19.07 4.93L17.66 6.34M17.66 17.66L19.07 19.07M4.93 19.07L6.34 17.66" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <h2 className="font-[family-name:var(--font-creepster)] text-3xl md:text-4xl text-[#F5F5DC] tracking-wide mb-2">
                Rise from the Grave First
              </h2>
              <p className="text-[#F5F5DC]/60">
                The soil is warming. Be there when it breaks.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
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
                <label htmlFor="email" className="block text-sm font-medium text-[#F5F5DC]/80 mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="necromancer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isPending || status === "success"}
                  className="bg-[#0B0A10] border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80] h-12"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-[#F5F5DC]/80 mb-2">
                  What calls to you?
                </label>
                <Select
                  value={interest}
                  onValueChange={setInterest}
                  disabled={isPending || status === "success"}
                >
                  <SelectTrigger className="bg-[#0B0A10] border-[#F5F5DC]/20 text-[#F5F5DC] h-12">
                    <SelectValue placeholder="Select your interest..." />
                  </SelectTrigger>
                  <SelectContent className="bg-[#151022] border-[#F5F5DC]/20">
                    {interests.map((item) => (
                      <SelectItem
                        key={item.value}
                        value={item.value}
                        className="text-[#F5F5DC] focus:bg-[#2D1B4E] focus:text-[#F5F5DC]"
                      >
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                disabled={isPending || status === "success"}
                className="w-full glow-toxic bg-[#4ADE80] hover:bg-[#3FCF70] text-[#0B0A10] font-bold text-lg h-14 rounded-xl transition-all duration-300 hover:scale-[1.02]"
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Summoning...
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Welcome to the Horde!
                  </span>
                ) : (
                  "Join the Horde"
                )}
              </Button>

              {message && status === "error" && (
                <p className="text-sm text-center text-[#DC2626]">{message}</p>
              )}
            </form>

            {/* Social proof */}
            <div className="mt-6 pt-6 border-t border-[#F5F5DC]/10 text-center">
              <p className="text-sm text-[#F5F5DC]/50">
                <span className="text-[#4ADE80] font-semibold">1,247</span> souls in the waiting dark
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
