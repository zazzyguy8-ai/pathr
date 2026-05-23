"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.04]">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-pathr-lavender to-pathr-coral"
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </div>
  );
}
