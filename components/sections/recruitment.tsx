"use client";

import { useState, useTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { submitApplication } from "@/app/actions/recruitment";
import { RibbonButton, RibbonTag } from "@/components/ui/ribbon-button";
import { PaperFrame } from "@/components/decorations/paper-frame";
import { SmokyBackground } from "@/components/decorations/smoky-blob";
import { WaxSealIcon, SkullIcon } from "@/components/icons";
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
  reward: string;
}[] = [
  {
    title: "2D Artist",
    type: "Contract",
    description: "Give form to the formless. Draw what crawls in our dreams.",
    icon: Paintbrush,
    color: "#4ADE80",
    reward: "Creative freedom",
  },
  {
    title: "Pixel Artist",
    type: "Contract",
    description: "Make the dead move. Pixel by rotting pixel.",
    icon: Layers,
    color: "#93C5FD",
    reward: "Portfolio gold",
  },
  {
    title: "Game Developer",
    type: "Full-time",
    description: "Architect the engine of decay. Unity/Godot.",
    icon: Code,
    color: "#A855F7",
    reward: "Build the nightmare",
  },
  {
    title: "UI/UX Designer",
    type: "Contract",
    description: "Guide hands through darkness. Make horror feel like home.",
    icon: Target,
    color: "#F59E0B",
    reward: "Design the dead",
  },
  {
    title: "Sound Designer",
    type: "Contract",
    description: "Capture the sounds of soil breaking. Of bones that click.",
    icon: Volume2,
    color: "#EC4899",
    reward: "Craft the silence",
  },
  {
    title: "Community Manager",
    type: "Part-time",
    description: "Gather the faithful. Tend the coven.",
    icon: Users,
    color: "#10B981",
    reward: "Lead the horde",
  },
];

const posterVariants = {
  hidden: { opacity: 0, y: 30, rotate: -5 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: (i % 3 - 1) * 3,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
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
    <section className="relative py-24 md:py-32 overflow-hidden bg-charcoal-dark">
      {/* Smoky atmospheric background */}
      <SmokyBackground variant="subtle" />

      {/* Decorative rope/string at top */}
      <div
        className="absolute top-8 left-0 right-0 h-1 pointer-events-none hidden md:block"
        style={{
          background: "linear-gradient(90deg, transparent 5%, #8B7355 20%, #8B7355 80%, transparent 95%)",
        }}
      />

      {/* Decorative skulls */}
      <div className="absolute top-16 left-12 opacity-10 hidden lg:block">
        <SkullIcon size={40} className="text-paper-cream" />
      </div>
      <div className="absolute bottom-24 right-16 opacity-10 hidden lg:block">
        <SkullIcon size={36} className="text-paper-cream" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal/80 border border-crimson/30 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crimson opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-crimson"></span>
            </span>
            <span className="text-sm text-paper-cream/80 tracking-wide uppercase font-semibold">
              The Coven Grows
            </span>
          </span>

          <h2 className="font-[family-name:var(--font-creepster)] text-4xl md:text-5xl lg:text-6xl text-paper-cream tracking-wider mb-4">
            Help Us Raise the Dead
          </h2>
          <p className="text-paper-cream/60 text-lg md:text-xl max-w-2xl mx-auto">
            Some work requires the living. Are you one of them?
          </p>
        </motion.div>

        {/* Wanted posters grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={posterVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -8,
                      rotate: 0,
                      transition: { duration: 0.3 },
                    }
              }
              className="cursor-pointer"
              onClick={() => openApplicationDialog(role.title)}
            >
              <PaperFrame
                variant="aged"
                tornEdges="all"
                rotation={0}
                showPin
                hoverLift={false}
                className="p-5"
              >
                {/* "WANTED" header */}
                <div className="text-center mb-4">
                  <h3
                    className="font-[family-name:var(--font-creepster)] text-2xl text-charcoal-dark tracking-widest"
                    style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.1)" }}
                  >
                    WANTED
                  </h3>
                  <div className="w-full h-0.5 bg-charcoal/30 mt-1" />
                </div>

                {/* Icon as "portrait" with wax seal */}
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div
                    className="w-full h-full rounded-lg flex items-center justify-center border-2 border-dashed"
                    style={{
                      backgroundColor: `${role.color}15`,
                      borderColor: `${role.color}40`,
                    }}
                  >
                    <role.icon size={40} style={{ color: role.color }} aria-hidden="true" />
                  </div>

                  {/* Wax seal badge */}
                  <div className="absolute -bottom-2 -right-2">
                    <WaxSealIcon size={32} style={{ color: role.color }} />
                  </div>
                </div>

                {/* Role title */}
                <h4 className="text-center font-bold text-charcoal-dark text-lg mb-1">
                  {role.title}
                </h4>

                {/* Type tag */}
                <div className="text-center mb-3">
                  <RibbonTag color="crimson" className="text-xs">
                    {role.type}
                  </RibbonTag>
                </div>

                {/* Description */}
                <p
                  className="text-center text-charcoal/70 text-sm leading-relaxed mb-4"
                  style={{ fontFamily: "var(--font-caveat)", fontSize: "1rem" }}
                >
                  &quot;{role.description}&quot;
                </p>

                {/* Reward line */}
                <div className="text-center border-t border-dashed border-charcoal/20 pt-3">
                  <p className="text-xs text-charcoal/50 uppercase tracking-wide">
                    Reward: <span className="font-semibold text-charcoal/70">{role.reward}</span>
                  </p>
                </div>

                {/* Apply ribbon at bottom */}
                <div className="mt-4 text-center">
                  <span
                    className="inline-block px-4 py-1 text-xs font-bold uppercase tracking-wider text-paper-cream"
                    style={{
                      background: "linear-gradient(180deg, #c41e3a 0%, #8b0000 100%)",
                      clipPath: "polygon(8px 0%, calc(100% - 8px) 0%, 100% 50%, calc(100% - 8px) 100%, 8px 100%, 0% 50%)",
                    }}
                  >
                    Apply Now
                  </span>
                </div>
              </PaperFrame>
            </motion.div>
          ))}
        </div>

        {/* General application CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-paper-cream/50 text-sm mb-4">
            Don&apos;t see your role listed?
          </p>
          <RibbonButton
            variant="charcoal"
            size="md"
            glowing={false}
            onClick={() => openApplicationDialog("Other")}
          >
            Apply Anyway
          </RibbonButton>
        </motion.div>
      </div>

      {/* Application Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md bg-charcoal-dark border-crimson/30">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-creepster)] text-2xl text-paper-cream tracking-wide">
              Apply: {selectedRole}
            </DialogTitle>
            <DialogDescription className="text-paper-cream/60">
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
              <label className="block text-sm font-medium text-paper-cream/80 mb-1.5 uppercase tracking-wide">
                Name *
              </label>
              <Input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={isPending || status === "success"}
                className="bg-charcoal border-paper-cream/20 text-paper-cream placeholder:text-paper-cream/40 focus:border-cyan-ice"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-paper-cream/80 mb-1.5 uppercase tracking-wide">
                Email *
              </label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isPending || status === "success"}
                className="bg-charcoal border-paper-cream/20 text-paper-cream placeholder:text-paper-cream/40 focus:border-cyan-ice"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-paper-cream/80 mb-1.5 uppercase tracking-wide">
                Portfolio / LinkedIn URL
              </label>
              <Input
                type="url"
                placeholder="https://..."
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                disabled={isPending || status === "success"}
                className="bg-charcoal border-paper-cream/20 text-paper-cream placeholder:text-paper-cream/40 focus:border-cyan-ice"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-paper-cream/80 mb-1.5 uppercase tracking-wide">
                What draws you to the grave? *
              </label>
              <textarea
                placeholder="One sentence is enough..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={isPending || status === "success"}
                rows={3}
                className="w-full rounded-md bg-charcoal border border-paper-cream/20 text-paper-cream placeholder:text-paper-cream/40 focus:border-cyan-ice focus:outline-none focus:ring-1 focus:ring-cyan-ice px-3 py-2 text-sm resize-none"
              />
            </div>

            <RibbonButton
              type="submit"
              variant="crimson"
              size="md"
              glowing
              disabled={isPending || status === "success"}
              className="w-full"
            >
              {isPending ? "Submitting..." : status === "success" ? "Submitted!" : "Submit Application"}
            </RibbonButton>

            {responseMessage && (
              <p
                className={`text-sm text-center ${
                  status === "success" ? "text-cyan-ice" : "text-crimson"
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
