"use client";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        gradient: "bg-gradient-to-r from-pathr-lavender via-pathr-coral to-pathr-gold text-white shadow-lg shadow-pathr-coral/25 rounded-2xl",
        solid: "bg-foreground text-background rounded-2xl",
        glass: "glass rounded-2xl text-foreground",
        ghost: "text-muted-foreground hover:text-foreground rounded-xl",
      },
      size: {
        default: "px-8 py-4 text-lg",
        sm: "px-5 py-2.5 text-sm",
        lg: "px-10 py-5 text-xl",
        icon: "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "gradient",
      size: "default",
    },
  }
);

interface PathrButtonProps extends VariantProps<typeof buttonVariants> {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export function PathrButton({ children, className, variant, size, onClick, disabled }: PathrButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children}
    </motion.button>
  );
}
