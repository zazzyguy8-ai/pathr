"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const messages = [
  "Analyzing your personality…",
  "Mapping your strengths…",
  "Finding realistic paths…",
  "Matching careers to your lifestyle…",
  "Almost there…",
];

export default function AnalysisPage() {
  const router = useRouter();
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((i) => {
        if (i >= messages.length - 1) return i;
        return i + 1;
      });
    }, 1200);

    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 1.8, 100));
    }, 80);

    const timer = setTimeout(() => {
      router.push("/feed");
    }, 5500);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6">
      <div className="gradient-bg absolute inset-0 opacity-30" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative mb-10">
          <motion.div
            className="h-32 w-32 rounded-full bg-gradient-to-br from-pathr-lavender via-pathr-coral to-pathr-pink"
            animate={{
              scale: [1, 1.15, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-4 rounded-full bg-gradient-to-br from-pathr-sky via-pathr-mint to-pathr-gold opacity-60"
            animate={{
              scale: [1.1, 0.9, 1.1],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-10 rounded-full bg-white/80 backdrop-blur-sm"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="h-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-lg font-medium text-foreground/80"
            >
              {messages[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-8 h-1.5 w-56 overflow-hidden rounded-full bg-black/[0.06]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pathr-lavender to-pathr-coral"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
