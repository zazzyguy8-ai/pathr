"use client";

import { Shield, Wifi, Flame, Star, TrendingUp } from "lucide-react";
import type { Career } from "@/lib/types";

interface CareerCardProps {
  career: Career;
}

const riskColors = {
  low: "bg-green-100 text-green-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-700",
};

const stressColors = {
  low: "bg-emerald-100 text-emerald-700",
  medium: "bg-orange-100 text-orange-700",
  high: "bg-rose-100 text-rose-700",
};

export function CareerCard({ career }: CareerCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/[0.04] bg-white shadow-xl shadow-black/[0.06]">
      <div className={`flex h-44 items-center justify-center bg-gradient-to-br ${career.gradient}`}>
        <span className="text-7xl">{career.emoji}</span>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-foreground">{career.title}</h3>
            <div className="flex items-center gap-1 rounded-full bg-pathr-lavender/15 px-3 py-1">
              <Star className="h-3.5 w-3.5 text-pathr-lavender" />
              <span className="text-sm font-bold text-pathr-lavender">{career.matchPercent}%</span>
            </div>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">{career.description}</p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="font-medium text-foreground">{career.salaryRange}</span>
          </div>
          <span className="text-muted-foreground">{career.lifestyleType}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${riskColors[career.aiRisk]}`}>
            <Shield className="h-3 w-3" />
            AI risk: {career.aiRisk}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
            <Wifi className="h-3 w-3" />
            {career.remoteLevel}
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${stressColors[career.stressLevel]}`}>
            <Flame className="h-3 w-3" />
            Stress: {career.stressLevel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Freedom</span>
          <div className="flex flex-1 gap-1">
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < career.freedomScore
                    ? "bg-gradient-to-r from-pathr-lavender to-pathr-coral"
                    : "bg-black/[0.05]"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium tabular-nums text-foreground">{career.freedomScore}/10</span>
        </div>
      </div>
    </div>
  );
}
