"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { HostCard } from "../HostCard";
import { ExperienceVisual } from "./ExperienceVisual";
import type { ExperienceStep as ExperienceStepData } from "./steps";

export function ExperienceStep({
  step,
  reverse = false,
}: {
  step: ExperienceStepData;
  reverse?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <HostCard className="overflow-hidden">
        <div
          className={`grid items-center gap-6 lg:grid-cols-2 lg:gap-10 ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ds-gold font-display text-xl text-ds-gold">
                {step.number}
              </span>
              <div>
                <h2 className="font-display text-[1.85rem] leading-tight text-ds-ink sm:text-4xl">
                  {step.title}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ds-ink/75">
                  {step.description}
                </p>
                {step.type === "payment" ? (
                  <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-ds-muted">
                    Visa · Mastercard · NETS · PayNow
                  </p>
                ) : null}
              </div>
            </div>
          </div>
          <ExperienceVisual type={step.type} />
        </div>
      </HostCard>
    </motion.article>
  );
}

export function ExperienceStepList({ children }: { children: ReactNode }) {
  return <div className="mt-6 space-y-5">{children}</div>;
}
