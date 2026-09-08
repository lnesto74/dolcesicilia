"use client";

import { GrabLogo } from "@/components/GrabLogo";
import { StarRating } from "@/components/StarRating";
import { CountUp } from "../CountUp";
import { HostCard } from "../HostCard";
import { GRAB_TEASE_REVIEWS } from "../grabSocialProof";
import { PartnerShell } from "../PartnerShell";
import { useGrabSold } from "../useGrabSold";

export function LovedScreen() {
  const sold = useGrabSold();

  return (
    <PartnerShell grabTease={false}>
      <header className="-mx-4 -mt-5 bg-ds-navy px-5 pb-9 pt-7 text-ds-on-navy sm:-mx-6 sm:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-ds-gold">
          What guests say
        </p>
        <h1 className="mt-4 font-display text-[2.15rem] leading-[1.12] sm:text-5xl">
          Loved on Grab
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <GrabLogo className="h-5" />
          <StarRating />
          <span className="text-[11px] text-ds-on-navy/55">5.0 · real orders</span>
        </div>
        <p className="mt-6 font-display text-[2.4rem] leading-none text-ds-gold sm:text-5xl">
          <CountUp value={sold} duration={900} />
        </p>
        <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-ds-gold/80">
          tiramisù in 3 months
        </p>
        <p className="mt-2 text-sm text-ds-on-navy/65">Across Singapore · still rising</p>
      </header>

      <p className="mt-5 max-w-md text-sm leading-relaxed text-ds-muted">
        Real Grab orders from guests across Singapore — not from this fridge.
      </p>

      <div className="mt-5 space-y-3">
        {GRAB_TEASE_REVIEWS.map((review) => (
          <HostCard key={review.name + review.text}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ds-navy/10 font-display text-lg text-ds-navy">
                {review.name.charAt(0)}
              </div>
              <StarRating />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ds-ink/80">“{review.text}”</p>
            <p className="mt-3 text-[11px] text-ds-muted">
              <span className="text-ds-ink/70">{review.name}</span>
              {" · "}
              {review.item}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-ds-muted">
              via <GrabLogo className="h-3.5" />
            </p>
          </HostCard>
        ))}
      </div>
    </PartnerShell>
  );
}
