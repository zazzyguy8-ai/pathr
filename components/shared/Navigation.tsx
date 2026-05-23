"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Compass, Bookmark, Crown, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/feed", icon: Compass, label: "Discover" },
  { href: "/saved", icon: Bookmark, label: "Saved" },
  { href: "/premium", icon: Crown, label: "Premium" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-md">
        <div className="glass-strong mx-3 mb-3 flex items-center justify-around rounded-2xl px-2 py-2 shadow-lg shadow-black/[0.06]"
             style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom, 0px))" }}
        >
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl px-4 py-2 transition-all",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <tab.icon className={cn("h-5 w-5", isActive && "text-pathr-lavender")} />
                <span className="text-[10px] font-medium">{tab.label}</span>
                {isActive && (
                  <div className="h-1 w-1 rounded-full bg-pathr-lavender" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
