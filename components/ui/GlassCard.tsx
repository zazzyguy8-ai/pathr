"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "strong" | "solid";
  onClick?: () => void;
}

export function GlassCard({ children, className, variant = "default", onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-3xl",
        variant === "default" && "glass shadow-lg shadow-black/[0.03]",
        variant === "strong" && "glass-strong shadow-xl shadow-black/[0.04]",
        variant === "solid" && "bg-white shadow-lg shadow-black/[0.04] border border-black/[0.04]",
        onClick && "cursor-pointer active:scale-[0.98] transition-transform",
        className,
      )}
    >
      {children}
    </div>
  );
}
