"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, Star, TrendingUp, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePathr } from "@/lib/store";
import { PageTransition } from "@/components/shared/PageTransition";

type SortMode = "match" | "salary" | "freedom";

export default function SavedPage() {
  const router = useRouter();
  const { state, dispatch } = usePathr();
  const [sort, setSort] = useState<SortMode>("match");

  const sorted = [...state.savedCareers].sort((a, b) => {
    if (sort === "match") return b.matchPercent - a.matchPercent;
    if (sort === "freedom") return b.freedomScore - a.freedomScore;
    return 0;
  });

  return (
    <PageTransition>
      <div className="flex min-h-dvh flex-col px-6 pb-24 pt-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">Saved Paths</h1>
          <span className="text-sm text-muted-foreground">{state.savedCareers.length} saved</span>
        </div>

        {state.savedCareers.length > 0 && (
          <div className="flex gap-2 mb-5 mt-2">
            {(["match", "salary", "freedom"] as SortMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setSort(mode)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  sort === mode
                    ? "bg-foreground text-background"
                    : "bg-black/[0.04] text-muted-foreground"
                }`}
              >
                {mode === "match" ? "Match %" : mode === "salary" ? "Salary" : "Freedom"}
              </button>
            ))}
          </div>
        )}

        {state.savedCareers.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-pathr-lavender/10">
              <Bookmark className="h-10 w-10 text-pathr-lavender/40" />
            </div>
            <h2 className="text-lg font-semibold">No saved paths yet</h2>
            <p className="max-w-xs text-sm text-muted-foreground">
              Swipe right on careers you like to save them here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <AnimatePresence>
              {sorted.map((career, i) => (
                <motion.div
                  key={career.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => router.push(`/career/${career.id}`)}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm shadow-black/[0.03] border border-black/[0.04] cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${career.gradient}`}>
                    <span className="text-2xl">{career.emoji}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{career.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-pathr-lavender" />
                        {career.matchPercent}%
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 text-green-500" />
                        {career.salaryRange}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch({ type: "REMOVE_CAREER", id: career.id });
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground/40 transition-colors hover:bg-red-50 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
