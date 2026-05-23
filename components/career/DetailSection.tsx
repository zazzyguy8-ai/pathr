"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DetailSectionProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  className?: string;
  locked?: boolean;
}

export function DetailSection({ icon: Icon, title, children, className, locked }: DetailSectionProps) {
  return (
    <div className={cn("relative rounded-2xl bg-white p-5 shadow-sm shadow-black/[0.03] border border-black/[0.04]", className)}>
      <div className="flex items-center gap-2.5 mb-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pathr-lavender/10">
          <Icon className="h-4 w-4 text-pathr-lavender" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>
      <div className={cn(locked && "blur-sm select-none")}>
        {children}
      </div>
    </div>
  );
}
