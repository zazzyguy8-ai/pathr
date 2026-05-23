"use client";

import { ChoiceChip } from "@/components/ui/ChoiceChip";
import { PathrSlider } from "@/components/ui/PathrSlider";
import { PathrButton } from "@/components/ui/PathrButton";
import type { QuizStep } from "@/lib/types";

interface QuestionStepProps {
  step: QuizStep;
  value: string | string[] | undefined;
  onSelect: (value: string) => void;
  onMultiSelect: (value: string) => void;
  onSliderValue: (value: string) => void;
  onContinue: () => void;
}

export function QuestionStep({ step, value, onSelect, onMultiSelect, onSliderValue, onContinue }: QuestionStepProps) {
  const multiValues = (Array.isArray(value) ? value : []) as string[];

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-2xl font-bold text-foreground">{step.question}</h2>
      {step.subtitle && (
        <p className="text-sm text-muted-foreground">{step.subtitle}</p>
      )}

      <div className="mt-4">
        {step.type === "slider" && step.sliderLabels && (
          <div className="flex flex-col gap-6">
            <PathrSlider labels={step.sliderLabels} onValue={onSliderValue} />
            <PathrButton onClick={onContinue} className="mt-4 w-full">
              Continue
            </PathrButton>
          </div>
        )}

        {(step.type === "single" || step.type === "multi") && step.options && (
          <div className="flex flex-col gap-3">
            {step.options.map((option) => (
              <ChoiceChip
                key={option.value}
                label={option.label}
                emoji={option.emoji}
                selected={
                  step.type === "multi"
                    ? multiValues.includes(option.value)
                    : value === option.value
                }
                onSelect={() =>
                  step.type === "multi"
                    ? onMultiSelect(option.value)
                    : onSelect(option.value)
                }
              />
            ))}
            {step.type === "multi" && multiValues.length > 0 && (
              <PathrButton onClick={onContinue} className="mt-3 w-full">
                Continue
              </PathrButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
