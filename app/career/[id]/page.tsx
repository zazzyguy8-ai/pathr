"use client";

import { use, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Sun, Briefcase, TrendingUp, GraduationCap, DollarSign,
  Map, Wrench, Shield, Zap, Heart
} from "lucide-react";
import { usePathr } from "@/lib/store";
import { getMatchedCareers } from "@/lib/matching";
import { DetailHeader } from "@/components/career/DetailHeader";
import { DetailSection } from "@/components/career/DetailSection";
import { PathrButton } from "@/components/ui/PathrButton";
import { PremiumLock } from "@/components/shared/PremiumLock";

export default function CareerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { state, dispatch } = usePathr();

  const careers = useMemo(
    () => getMatchedCareers(state.answers),
    [state.answers],
  );

  const career = careers.find((c) => c.id === id);
  const isSaved = state.savedCareers.some((c) => c.id === id);

  if (!career) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-muted-foreground">Career not found</p>
      </div>
    );
  }

  function handleSave() {
    if (!career) return;
    if (isSaved) {
      dispatch({ type: "REMOVE_CAREER", id: career.id });
    } else {
      dispatch({ type: "SAVE_CAREER", career });
    }
  }

  const staggerDelay = (i: number) => ({ delay: 0.1 + i * 0.05 });

  return (
    <div className="min-h-dvh pb-24">
      <DetailHeader
        emoji={career.emoji}
        gradient={career.gradient}
        title={career.title}
        matchPercent={career.matchPercent}
      />

      <div className="flex flex-col gap-4 p-5 -mt-4">
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={staggerDelay(0)}
          className="grid grid-cols-3 gap-3"
        >
          <div className="flex flex-col items-center rounded-2xl bg-white p-3 shadow-sm border border-black/[0.04]">
            <DollarSign className="h-5 w-5 text-green-500 mb-1" />
            <span className="text-xs text-muted-foreground">Salary</span>
            <span className="text-xs font-semibold text-center mt-0.5">{career.salaryRange}</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white p-3 shadow-sm border border-black/[0.04]">
            <Zap className="h-5 w-5 text-pathr-lavender mb-1" />
            <span className="text-xs text-muted-foreground">Freedom</span>
            <span className="text-xs font-semibold mt-0.5">{career.freedomScore}/10</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white p-3 shadow-sm border border-black/[0.04]">
            <Shield className="h-5 w-5 text-blue-500 mb-1" />
            <span className="text-xs text-muted-foreground">AI Risk</span>
            <span className="text-xs font-semibold capitalize mt-0.5">{career.aiRisk}</span>
          </div>
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(1)}>
          <DetailSection icon={Sun} title="A Day in This Career">
            <p className="text-sm leading-relaxed text-muted-foreground">{career.dailyLife}</p>
          </DetailSection>
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(2)}>
          <DetailSection icon={Briefcase} title="Work Environment">
            <p className="text-sm leading-relaxed text-muted-foreground">{career.workEnvironmentDesc}</p>
          </DetailSection>
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(3)}>
          <DetailSection icon={TrendingUp} title="Growth & Future">
            <p className="text-sm leading-relaxed text-muted-foreground">{career.growthOutlook}</p>
          </DetailSection>
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(4)}>
          <DetailSection icon={DollarSign} title="Salary Progression">
            <div className="flex flex-col gap-2">
              {career.salaryProgression.map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{s.year}</span>
                  <span className="text-sm font-semibold">{s.salary}</span>
                </div>
              ))}
            </div>
          </DetailSection>
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(5)} className="relative">
          <DetailSection icon={Map} title="Your Roadmap" locked={career.isPremium}>
            <div className="flex flex-col gap-3">
              {career.firstSteps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pathr-lavender to-pathr-coral text-xs font-bold text-white">
                    {i + 1}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </DetailSection>
          {career.isPremium && <PremiumLock />}
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(6)}>
          <DetailSection icon={GraduationCap} title="Learning Difficulty">
            <div className="flex items-center gap-2">
              <span className="text-sm capitalize font-medium">{career.learningDifficulty}</span>
              <div className="flex gap-1">
                {["easy", "moderate", "hard"].map((level) => (
                  <div
                    key={level}
                    className={`h-2 w-8 rounded-full ${
                      (level === "easy" && career.learningDifficulty !== "easy") ? "bg-black/[0.06]" :
                      (level === "hard" && career.learningDifficulty === "easy") ? "bg-black/[0.06]" :
                      (level === "hard" && career.learningDifficulty === "moderate") ? "bg-black/[0.06]" :
                      "bg-gradient-to-r from-pathr-lavender to-pathr-coral"
                    }`}
                  />
                ))}
              </div>
            </div>
          </DetailSection>
        </motion.div>

        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={staggerDelay(7)}>
          <DetailSection icon={Wrench} title="Skills You'll Need">
            <div className="flex flex-wrap gap-2">
              {career.skillsNeeded.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-pathr-lavender/10 px-3 py-1.5 text-xs font-medium text-pathr-lavender"
                >
                  {skill}
                </span>
              ))}
            </div>
          </DetailSection>
        </motion.div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-md">
          <div className="bg-gradient-to-t from-background via-background to-transparent px-5 pb-5 pt-8">
            <PathrButton
              onClick={handleSave}
              variant={isSaved ? "glass" : "gradient"}
              className="w-full"
            >
              <Heart className={`h-5 w-5 mr-2 ${isSaved ? "fill-red-400 text-red-400" : ""}`} />
              {isSaved ? "Saved" : "Save This Path"}
            </PathrButton>
          </div>
        </div>
      </div>
    </div>
  );
}
