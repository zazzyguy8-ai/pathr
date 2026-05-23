"use client";

import { Lock } from "lucide-react";
import Link from "next/link";

export function PremiumLock() {
  return (
    <Link href="/premium">
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-3xl bg-white/60 backdrop-blur-md">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pathr-lavender to-pathr-coral shadow-lg">
          <Lock className="h-5 w-5 text-white" />
        </div>
        <p className="mt-3 text-sm font-semibold text-foreground">Premium</p>
        <p className="text-xs text-muted-foreground">Unlock full details</p>
      </div>
    </Link>
  );
}
