"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { GrabLogo } from "@/components/GrabLogo";
import { StarRating } from "@/components/StarRating";
import { CountUp } from "./CountUp";
import {
  GRAB_TEASE_REVIEWS,
  baselineGrabSold,
  hideTease,
  isTeaseHidden,
  nextLiveSold,
  persistSold,
  readStoredSold,
} from "./grabSocialProof";

export function GrabTeaseBanner() {
  const [hidden, setHidden] = useState(true);
  const [sold, setSold] = useState(ANCHOR_FALLBACK);
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    if (isTeaseHidden()) return;
    const start = Math.max(baselineGrabSold(), readStoredSold());
    persistSold(start);
    setSold(start);
    setHidden(false);
  }, []);

  useEffect(() => {
    if (hidden) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setSold((current) => {
          const next = nextLiveSold(current);
          persistSold(next);
          return next;
        });
        schedule();
      }, 6500 + Math.random() * 12000);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [hidden]);

  useEffect(() => {
    if (hidden) return;
    const id = window.setInterval(() => {
      setReviewIndex((index) => (index + 1) % GRAB_TEASE_REVIEWS.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [hidden]);

  if (hidden) return null;

  const review = GRAB_TEASE_REVIEWS[reviewIndex];

  return (
    <aside
      className="border-b border-ds-gold/25 bg-ds-cream"
      aria-label="Loved on Grab"
    >
      <div className="relative mx-auto max-w-[1200px] px-4 py-3 pr-11 sm:px-6">
        <button
          type="button"
          onClick={() => {
            hideTease();
            setHidden(true);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center text-ds-muted hover:text-ds-ink"
          aria-label="Close Grab banner"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ds-gold">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ds-positive opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ds-positive" />
            </span>
            Live on Grab
          </span>
          <GrabLogo className="h-4" />
          <StarRating />
          <span className="text-[11px] text-ds-muted">5.0 · real orders</span>
        </div>

        <p className="mt-2 font-display text-[1.85rem] leading-none text-ds-gold sm:text-4xl">
          <CountUp value={sold} duration={700} />
          <span className="ml-2 font-sans text-[11px] uppercase tracking-[0.16em] text-ds-ink/70">
            tiramisù in 3 months
          </span>
        </p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-ds-muted">
          Across Singapore · still rising
        </p>

        <AnimatePresence mode="wait">
          <motion.p
            key={review.name + review.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-2.5 max-w-xl text-sm leading-relaxed text-ds-ink/80"
          >
            “{review.text}”
            <span className="mt-0.5 block text-[11px] text-ds-muted">
              {review.name} · {review.item}
            </span>
          </motion.p>
        </AnimatePresence>
      </div>
    </aside>
  );
}

const ANCHOR_FALLBACK = 1000;
