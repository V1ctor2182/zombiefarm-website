"use client";

import { useState, useTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { submitApplication } from "@/app/actions/recruitment";
import {
  Paintbrush,
  Layers,
  Code,
  Target,
  Volume2,
  Users,
  type LucideIcon,
} from "lucide-react";

const roles: {
  title: string;
  type: string;
  description: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    title: "2D Artist / Illustrator",
    type: "Part-time / Contract",
    description: "Give form to the formless. Draw what crawls in our dreams.",
    icon: Paintbrush,
    color: "#4ADE80",
  },
  {
    title: "Pixel Artist / Animator",
    type: "Part-time / Contract",
    description: "Make the dead move. Pixel by rotting pixel.",
    icon: Layers,
    color: "#93C5FD",
  },
  {
    title: "Game Developer",
    type: "Part-time / Full-time",
    description: "Architect the engine of decay. Unity/Godot.",
    icon: Code,
    color: "#A855F7",
  },
  {
    title: "UI/UX Designer",
    type: "Contract",
    description: "Guide hands through darkness. Make horror feel like home.",
    icon: Target,
    color: "#F59E0B",
  },
  {
    title: "Sound Designer",
    type: "Contract",
    description: "Capture the sounds of soil breaking. Of bones that click.",
    icon: Volume2,
    color: "#EC4899",
  },
  {
    title: "Community Manager",
    type: "Part-time",
    description: "Gather the faithful. Tend the coven.",
    icon: Users,
    color: "#10B981",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export function Recruitment() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [responseMessage, setResponseMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const openApplicationDialog = (role: string) => {
    setSelectedRole(role);
    setDialogOpen(true);
    setStatus("idle");
    setResponseMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    startTransition(async () => {
      const result = await submitApplication({
        name,
        email,
        role: selectedRole || "",
        portfolioUrl,
        message,
        honeypot,
      });

      setStatus(result.success ? "success" : "error");
      setResponseMessage(result.message);

      if (result.success) {
        // Reset form after delay
        setTimeout(() => {
          setDialogOpen(false);
          setName("");
          setEmail("");
          setPortfolioUrl("");
          setMessage("");
          setSelectedRole(null);
        }, 2000);
      }
    });
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-vignette bg-grain">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A10] via-[#0B0A10] to-[#151022]" />

      {/* Subtle organic texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 25% 35%, rgba(220, 38, 38, 0.4) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 65%, rgba(74, 222, 128, 0.3) 0%, transparent 50%)
          `,
        }}
      />

      {/* Breathing ambient orbs */}
      <div className="absolute top-1/3 -left-20 w-72 h-72 rounded-full bg-[#2D1B4E]/20 blur-3xl animate-breathe-slow" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 rounded-full bg-[#4ADE80]/10 blur-3xl animate-breathe" style={{ animationDelay: '2s' }} />
      <div className="absolute top-2/3 left-1/3 w-48 h-48 rounded-full bg-[#DC2626]/5 blur-3xl animate-breathe-slow pointer-events-none" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#DC2626] text-sm font-medium mb-4">
            The Coven Grows
          </span>
          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-[#F5F5DC] tracking-wide mb-4">
            Help Us Raise the Dead
          </h2>
          <p className="text-[#F5F5DC]/60 text-lg md:text-xl max-w-2xl mx-auto">
            Some work requires the living. Are you one of them?
          </p>
        </motion.div>

        {/* Role cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {roles.map((role, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? {} : { y: -4, transition: { duration: 0.2 } }}
            >
              <Card
                className="group relative bg-[#151022]/60 border-[#F5F5DC]/10 hover:border-[#4ADE80]/30 transition-all duration-300 cursor-pointer h-full backdrop-blur-sm"
                onClick={() => openApplicationDialog(role.title)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${role.color}15` }}
                    >
                      <role.icon size={24} style={{ color: role.color }} aria-hidden="true" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#F5F5DC] group-hover:text-[#4ADE80] transition-colors truncate">
                        {role.title}
                      </h3>
                      <p className="text-xs text-[#4ADE80]/70 mb-1">{role.type}</p>
                      <p className="text-sm text-[#F5F5DC]/50 line-clamp-2">
                        {role.description}
                      </p>
                    </div>
                  </div>

                  {/* Apply indicator */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      className="w-5 h-5 text-[#4ADE80]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* General application CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-[#F5F5DC]/50 text-sm">
            Don&apos;t see your role?{" "}
            <button
              onClick={() => openApplicationDialog("Other")}
              className="text-[#4ADE80] hover:underline"
            >
              Apply anyway
            </button>
          </p>
        </motion.div>
      </div>

      {/* Application Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md bg-[#0B0A10] border-[#2D1B4E]">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-creepster)] text-2xl text-[#F5F5DC]">
              Apply: {selectedRole}
            </DialogTitle>
            <DialogDescription className="text-[#F5F5DC]/60">
              Tell us a bit about yourself. We&apos;ll follow up via email.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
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
              <label className="block text-sm font-medium text-[#F5F5DC]/80 mb-1.5">
                Name *
              </label>
              <Input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={isPending || status === "success"}
                className="bg-[#151022] border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#F5F5DC]/80 mb-1.5">
                Email *
              </label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isPending || status === "success"}
                className="bg-[#151022] border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#F5F5DC]/80 mb-1.5">
                Portfolio / LinkedIn URL
              </label>
              <Input
                type="url"
                placeholder="https://..."
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                disabled={isPending || status === "success"}
                className="bg-[#151022] border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#F5F5DC]/80 mb-1.5">
                What draws you to the grave? *
              </label>
              <textarea
                placeholder="One sentence is enough..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={isPending || status === "success"}
                rows={3}
                className="w-full rounded-md bg-[#151022] border border-[#F5F5DC]/20 text-[#F5F5DC] placeholder:text-[#F5F5DC]/40 focus:border-[#4ADE80] focus:outline-none focus:ring-1 focus:ring-[#4ADE80] px-3 py-2 text-sm resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={isPending || status === "success"}
              className="w-full glow-toxic bg-[#4ADE80] hover:bg-[#3FCF70] text-[#0B0A10] font-bold h-11"
            >
              {isPending ? "Submitting..." : status === "success" ? "Submitted!" : "Submit Application"}
            </Button>

            {responseMessage && (
              <p
                className={`text-sm text-center ${
                  status === "success" ? "text-[#4ADE80]" : "text-[#DC2626]"
                }`}
              >
                {responseMessage}
              </p>
            )}
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
