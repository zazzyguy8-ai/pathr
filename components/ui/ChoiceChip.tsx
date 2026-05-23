"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ChoiceChipProps {
  label: string;
  emoji: string;
  selected: boolean;
  onSelect: () => void;
}

export function ChoiceChip({ label, emoji, selected, onSelect }: ChoiceChipProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onSelect}
      className={cn(
        "flex items-center gap-3 rounded-2xl px-5 py-4 text-left text-base font-medium transition-all",
        selected
          ? "bg-gradient-to-r from-pathr-lavender/20 to-pathr-coral/20 border-2 border-pathr-lavender/40 text-foreground shadow-md shadow-pathr-lavender/10"
          : "bg-white border-2 border-transparent shadow-sm shadow-black/[0.03] text-foreground/80 hover:shadow-md",
      )}
    >
      <span className="text-2xl">{emoji}</span>
      <span>{label}</span>
    </motion.button>
  );
}
