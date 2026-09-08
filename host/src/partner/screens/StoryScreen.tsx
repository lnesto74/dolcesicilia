"use client";

import Image from "next/image";
import {
  Coins,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Plug,
  Square,
  KeyRound,
} from "lucide-react";
import { STORY_IMAGE } from "@/data/demoHost";
import { hostAsset } from "@/lib/assets";
import { HostCard } from "../HostCard";
import { PartnerShell } from "../PartnerShell";

const why = [
  {
    title: "Passive income",
    copy: "Earn a share of every sale.",
    icon: Coins,
  },
  {
    title: "Zero inventory risk",
    copy: "We own and replenish the stock.",
    icon: ShieldCheck,
  },
  {
    title: "No operational work",
    copy: "No preparation or staff workflow.",
    icon: UtensilsCrossed,
  },
  {
    title: "A premium amenity",
    copy: "Something special for your customers or community.",
    icon: Sparkles,
  },
];

const needs = [
  { value: "~1 m²", label: "Floor space", icon: Square },
  { value: "13A", label: "Power socket", icon: Plug },
  { value: "2–3× / week", label: "Restocking access", icon: KeyRound },
];

export function StoryScreen() {
  return (
    <PartnerShell>
      <section className="relative -mx-4 -mt-5 min-h-[28rem] overflow-hidden bg-ds-navy text-ds-on-navy sm:-mx-6">
        <Image
          src={hostAsset(STORY_IMAGE)}
          alt="Sicilian tiramisù in warm afternoon light"
          fill
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ds-navy/70 via-ds-navy/75 to-ds-navy" />
        <div className="relative px-6 py-14 text-center sm:py-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ds-gold">From Sicily</p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
            FROM SICILY
            <br />
            TO SINGAPORE
          </h1>
          <p className="mt-5 font-display text-lg italic text-ds-on-navy/85">
            Handmade every day.
            <br />
            Connected in real time.
          </p>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ds-on-navy/75">
            Dolce Sicilia protects the craft of authentic tiramisù while using technology to bring
            it closer to where people live, work and meet.
          </p>
        </div>
      </section>

      <h2 className="mt-8 text-center text-[11px] uppercase tracking-[0.22em] text-ds-gold">
        Why host Dolce Sicilia?
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {why.map((item) => {
          const Icon = item.icon;
          return (
            <HostCard key={item.title}>
              <Icon className="h-5 w-5 text-ds-gold" strokeWidth={1.35} />
              <h3 className="mt-3 font-display text-xl uppercase tracking-wide">{item.title}</h3>
              <p className="mt-1 text-sm text-ds-muted">{item.copy}</p>
            </HostCard>
          );
        })}
      </div>

      <h2 className="mt-8 text-center text-[11px] uppercase tracking-[0.22em] text-ds-gold">
        What we need
      </h2>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {needs.map((item) => {
          const Icon = item.icon;
          return (
            <HostCard key={item.label} className="text-center !p-4">
              <Icon className="mx-auto h-5 w-5 text-ds-gold" strokeWidth={1.35} />
              <p className="mt-2 font-display text-lg">{item.value}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-ds-muted">
                {item.label}
              </p>
            </HostCard>
          );
        })}
      </div>

      <p className="mt-10 pb-4 text-center font-display text-xl italic text-ds-ink">
        Let’s bring a sweeter tomorrow together.
      </p>
    </PartnerShell>
  );
}
