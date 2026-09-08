"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { SicilyIcon } from "@/components/SicilyIcon";
import { FridgeVisual } from "../FridgeVisual";
import { CountUp } from "../CountUp";
import { demoHost } from "@/data/demoHost";

export function OpeningScreen() {
  const router = useRouter();

  useEffect(() => {
    const id = window.setTimeout(() => router.push("/overview"), 2400);
    return () => window.clearTimeout(id);
  }, [router]);

  return (
    <div className="ds-host relative min-h-dvh overflow-hidden bg-ds-navy-dark text-ds-on-navy">
      <div className="absolute inset-0 opacity-40">
      <FridgeVisual className="h-full w-full scale-110" fit="cover" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ds-navy-dark/80 via-ds-navy/75 to-ds-navy-dark" />

      <div className="relative mx-auto flex min-h-dvh max-w-lg flex-col items-center px-6 pb-16 pt-[calc(env(safe-area-inset-top)+3rem)] text-center">
        <SicilyIcon className="h-10 w-10 text-ds-gold" />
        <p className="mt-4 font-display text-xl tracking-wide">Dolce Sicilia</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-ds-gold">Famiglia</p>

        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mt-12 font-display text-[2.35rem] leading-tight sm:text-5xl"
        >
          Your fridge is earning.
        </motion.h1>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 w-full max-w-xs space-y-8"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ds-on-navy/55">Today</p>
            <p className="mt-1 font-display text-5xl tabular-nums text-ds-on-navy">
              <CountUp value={demoHost.sales.todayRevenue} money decimals={0} duration={1600} />
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ds-gold/80">Your share</p>
            <p className="mt-1 font-display text-4xl tabular-nums text-ds-gold">
              <CountUp value={demoHost.hostEarnings.today} money decimals={2} duration={1800} />
            </p>
            <p className="mt-2 text-xs text-ds-on-navy/50">20% host share</p>
          </div>
        </motion.div>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          className="mt-auto font-display text-lg italic text-ds-on-navy/80"
        >
          Handmade every day.
          <br />
          Connected in real time.
        </motion.p>
      </div>
    </div>
  );
}
