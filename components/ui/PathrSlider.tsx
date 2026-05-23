"use client";

import { useState } from "react";

interface PathrSliderProps {
  labels: [string, string];
  onValue: (value: string) => void;
}

export function PathrSlider({ labels, onValue }: PathrSliderProps) {
  const [value, setValue] = useState(50);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = Number(e.target.value);
    setValue(v);
    if (v < 35) onValue("grind");
    else if (v > 65) onValue("chill");
    else onValue("balanced");
  }

  return (
    <div className="flex flex-col gap-6 w-full px-2">
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={handleChange}
        className="w-full h-2 rounded-full appearance-none cursor-pointer
          bg-gradient-to-r from-pathr-coral via-pathr-lavender to-pathr-sky
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-7
          [&::-webkit-slider-thumb]:h-7
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-white
          [&::-webkit-slider-thumb]:shadow-lg
          [&::-webkit-slider-thumb]:shadow-black/20
          [&::-webkit-slider-thumb]:border-2
          [&::-webkit-slider-thumb]:border-pathr-lavender/50
          [&::-webkit-slider-thumb]:transition-transform
          [&::-webkit-slider-thumb]:active:scale-110"
      />
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>{labels[0]}</span>
        <span>{labels[1]}</span>
      </div>
    </div>
  );
}
