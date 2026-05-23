"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { quizSteps } from "@/lib/quiz-config";
import { usePathr } from "@/lib/store";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { QuestionStep } from "@/components/onboarding/QuestionStep";

export default function OnboardingPage() {
  const router = useRouter();
  const { state, dispatch } = usePathr();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = quizSteps[step];
  const progress = ((step + 1) / quizSteps.length) * 100;

  const advance = useCallback(() => {
    if (step < quizSteps.length - 1) {
      setDirection(1);
      setStep(step + 1);
    } else {
      dispatch({ type: "COMPLETE_ONBOARDING" });
      router.push("/analysis");
    }
  }, [step, dispatch, router]);

  function handleSelect(value: string) {
    dispatch({ type: "SET_ANSWER", key: current.key, value });
    setTimeout(advance, 300);
  }

  function handleMultiSelect(value: string) {
    const prev = (state.answers[current.key] as string[] | undefined) || [];
    const next = prev.includes(value)
      ? prev.filter((v) => v !== value)
      : [...prev, value];
    dispatch({ type: "SET_ANSWER", key: current.key, value: next });
  }

  function handleSliderValue(value: string) {
    dispatch({ type: "SET_ANSWER", key: current.key, value });
  }

  function goBack() {
    if (step > 0) {
      setDirection(-1);
      setStep(step - 1);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col px-6 py-8">
      <div className="flex items-center gap-4">
        {step > 0 ? (
          <button
            onClick={goBack}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        ) : (
          <div className="w-9" />
        )}
        <div className="flex-1">
          <ProgressBar progress={progress} />
        </div>
        <span className="text-sm tabular-nums text-muted-foreground">
          {step + 1}/{quizSteps.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center py-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <QuestionStep
              step={current}
              value={state.answers[current.key]}
              onSelect={handleSelect}
              onMultiSelect={handleMultiSelect}
              onSliderValue={handleSliderValue}
              onContinue={advance}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
