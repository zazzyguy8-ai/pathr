"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence, type PanInfo } from "framer-motion";
import { CareerCard } from "./CareerCard";
import { ActionButtons } from "./ActionButtons";
import type { Career, SwipeAction } from "@/lib/types";
import { useRouter } from "next/navigation";

interface SwipeableStackProps {
  careers: Career[];
  onSwipe: (career: Career, action: SwipeAction) => void;
}

export function SwipeableStack({ careers, onSwipe }: SwipeableStackProps) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [exitX, setExitX] = useState(0);
  const [dragged, setDragged] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const passOpacity = useTransform(x, [-150, -50], [1, 0]);
  const saveOpacity = useTransform(x, [50, 150], [0, 1]);

  const current = careers[index];
  const next = careers[index + 1];

  if (!current) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="text-6xl">🎉</span>
        <h2 className="text-2xl font-bold">You&apos;ve seen all paths!</h2>
        <p className="text-muted-foreground">Check your saved paths or come back later for more.</p>
      </div>
    );
  }

  function handleSwipe(action: SwipeAction) {
    if (action === "explore") {
      router.push(`/career/${current.id}`);
      return;
    }
    setExitX(action === "save" ? 500 : -500);
    onSwipe(current, action);
    setTimeout(() => {
      setIndex((i) => i + 1);
      setExitX(0);
      x.set(0);
    }, 300);
  }

  function handleDragStart() {
    setDragged(false);
  }

  function handleDrag(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > 10) setDragged(true);
  }

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -100) {
      handleSwipe("pass");
    } else if (info.offset.x > 100) {
      handleSwipe("save");
    }
  }

  function handleCardClick() {
    if (!dragged) {
      router.push(`/career/${current.id}`);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative flex-1 px-4 pt-4">
        {next && (
          <div className="absolute inset-x-4 top-4 scale-[0.95] opacity-50">
            <CareerCard career={next} />
          </div>
        )}

        <AnimatePresence mode="popLayout">
          <motion.div
            key={current.id}
            style={{ x, rotate }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            exit={{ x: exitX, opacity: 0, transition: { duration: 0.3 } }}
            className="relative cursor-grab active:cursor-grabbing"
          >
            <motion.div
              style={{ opacity: passOpacity }}
              className="pointer-events-none absolute left-6 top-6 z-10 rounded-xl border-4 border-red-400 px-4 py-2 font-bold text-red-400 -rotate-12"
            >
              PASS
            </motion.div>
            <motion.div
              style={{ opacity: saveOpacity }}
              className="pointer-events-none absolute right-6 top-6 z-10 rounded-xl border-4 border-green-400 px-4 py-2 font-bold text-green-400 rotate-12"
            >
              SAVE
            </motion.div>

            <div onClick={handleCardClick}>
              <CareerCard career={current} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pb-6 pt-4">
        <ActionButtons
          onPass={() => handleSwipe("pass")}
          onSave={() => handleSwipe("save")}
          onExplore={() => handleSwipe("explore")}
        />
      </div>
    </div>
  );
}
