"use client";

import { motion } from "framer-motion";
import { Crown, Check, Sparkles, Brain, Map, Eye, TrendingUp, Lock } from "lucide-react";
import { PathrButton } from "@/components/ui/PathrButton";
import { PageTransition } from "@/components/shared/PageTransition";

const features = [
  { icon: Brain, label: "Deep AI personality analysis" },
  { icon: Map, label: "Full career roadmaps & action plans" },
  { icon: Eye, label: "Hidden high-paying career paths" },
  { icon: TrendingUp, label: "Salary growth predictions" },
  { icon: Sparkles, label: "Personalized learning plans" },
];

export default function PremiumPage() {
  return (
    <PageTransition>
      <div className="flex flex-col pb-24">
        <div className="relative flex flex-col items-center px-6 pt-12 pb-8 overflow-hidden">
          <div className="gradient-bg absolute inset-0 opacity-25" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pathr-gold to-amber-500 shadow-xl shadow-amber-500/25"
          >
            <Crown className="h-10 w-10 text-white" />
          </motion.div>

          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="relative z-10 mt-5 text-2xl font-bold text-center"
          >
            Unlock Your Full Potential
          </motion.h1>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="relative z-10 mt-2 text-sm text-center text-muted-foreground max-w-xs"
          >
            Get deeper insights, exclusive careers, and personalized roadmaps.
          </motion.p>
        </div>

        <div className="flex flex-col gap-3 px-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center gap-4 rounded-2xl bg-white p-4 border border-black/[0.04] shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pathr-gold/10">
                <feature.icon className="h-5 w-5 text-amber-600" />
              </div>
              <span className="text-sm font-medium text-foreground">{feature.label}</span>
              <Check className="ml-auto h-5 w-5 text-green-500" />
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col gap-3 px-6 mt-8">
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="relative overflow-hidden rounded-2xl border-2 border-pathr-gold/30 bg-gradient-to-br from-amber-50 to-orange-50 p-5"
          >
            <div className="absolute top-3 right-3 rounded-full bg-pathr-gold px-2.5 py-0.5 text-[10px] font-bold text-white">
              BEST VALUE
            </div>
            <p className="text-sm font-semibold text-foreground">Yearly</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold">€4.99</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">€59.88 billed annually</p>
          </motion.div>

          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="rounded-2xl border border-black/[0.06] bg-white p-5"
          >
            <p className="text-sm font-semibold text-foreground">Monthly</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold">€9.99</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Cancel anytime</p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-3 px-6 mt-6">
          <PathrButton className="w-full">
            <Lock className="h-5 w-5 mr-2" />
            Upgrade to Premium
          </PathrButton>
          <PathrButton variant="ghost" className="w-full text-sm">
            Maybe later
          </PathrButton>
        </div>
      </div>
    </PageTransition>
  );
}
