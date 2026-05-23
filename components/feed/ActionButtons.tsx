"use client";

import { X, Bookmark, ArrowRight } from "lucide-react";

interface ActionButtonsProps {
  onPass: () => void;
  onSave: () => void;
  onExplore: () => void;
}

export function ActionButtons({ onPass, onSave, onExplore }: ActionButtonsProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center justify-center gap-6">
        <button
          onClick={onPass}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-red-200 bg-white text-red-400 shadow-sm transition-all hover:scale-110 active:scale-90"
        >
          <X className="h-6 w-6" />
        </button>
        <button
          onClick={onSave}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-200 bg-white text-amber-400 shadow-sm transition-all hover:scale-110 active:scale-90"
        >
          <Bookmark className="h-6 w-6" />
        </button>
        <button
          onClick={onExplore}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-pathr-lavender/30 bg-gradient-to-br from-pathr-lavender to-pathr-coral text-white shadow-md shadow-pathr-coral/20 transition-all hover:scale-110 active:scale-90"
        >
          <ArrowRight className="h-6 w-6" />
        </button>
      </div>
      <div className="flex items-center justify-center gap-6 text-[11px] text-muted-foreground">
        <span className="w-14 text-center">PASS</span>
        <span className="w-14 text-center">SAVE</span>
        <span className="w-14 text-center">EXPLORE</span>
      </div>
    </div>
  );
}
