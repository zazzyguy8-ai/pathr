"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface DetailHeaderProps {
  emoji: string;
  gradient: string;
  title: string;
  matchPercent: number;
}

export function DetailHeader({ emoji, gradient, title, matchPercent }: DetailHeaderProps) {
  const router = useRouter();

  return (
    <div className={`relative flex h-56 flex-col justify-end bg-gradient-to-br ${gradient} px-6 pb-6`}>
      <button
        onClick={() => router.back()}
        className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/30 backdrop-blur-md text-white transition-all active:scale-90"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-6xl mb-3"
      >
        {emoji}
      </motion.div>

      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="text-2xl font-bold text-white"
      >
        {title}
      </motion.h1>

      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-1 inline-flex self-start items-center gap-1 rounded-full bg-white/25 backdrop-blur-sm px-3 py-1 text-sm font-semibold text-white"
      >
        {matchPercent}% match
      </motion.div>
    </div>
  );
}
