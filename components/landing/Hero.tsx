"use client";

import { motion } from "framer-motion";
import { PathrButton } from "@/components/ui/PathrButton";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";

export function Hero() {
  const router = useRouter();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6">
      <div className="gradient-bg absolute inset-0 opacity-40" />

      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-pathr-peach/50 blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-pathr-lavender/40 blur-3xl"
          animate={{ y: [0, -25, 0], x: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-0 h-56 w-56 rounded-full bg-pathr-pink/30 blur-3xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 shadow-lg shadow-black/[0.04] backdrop-blur-sm"
        >
          <Sparkles className="h-8 w-8 text-pathr-lavender" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-6xl font-bold tracking-tight"
        >
          <span className="gradient-text-vivid">Pathr</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 text-xl font-medium text-foreground/80"
        >
          Find work that fits your life.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-3 max-w-xs text-sm text-muted-foreground leading-relaxed"
        >
          AI-powered career discovery for modern people.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10"
        >
          <PathrButton
            size="lg"
            onClick={() => router.push("/onboarding")}
            className="min-w-[200px]"
          >
            Get Started
          </PathrButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 text-xs text-muted-foreground"
        >
          Free · 2 min setup · No sign-up needed
        </motion.p>
      </div>
    </div>
  );
}
