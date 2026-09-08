"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { SicilyIcon } from "@/components/SicilyIcon";
import { LOCATION_TYPES, SETUP_IMAGE, type LocationType } from "@/data/demoHost";
import { hostAsset } from "@/lib/assets";
import { usePartner } from "../PartnerProvider";

export function SetupScreen() {
  const router = useRouter();
  const { live, savePartner } = usePartner();
  const [name, setName] = useState(live.name);
  const [type, setType] = useState<LocationType>(live.type);

  return (
    <div className="ds-host relative min-h-dvh bg-ds-navy text-ds-on-navy">
      <div className="relative mx-auto flex min-h-dvh max-w-lg flex-col px-6 pb-[env(safe-area-inset-bottom)] pt-[calc(env(safe-area-inset-top)+2rem)]">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center"
        >
          <SicilyIcon className="h-12 w-12 text-ds-gold" />
          <p className="mt-4 font-display text-3xl tracking-wide">DOLCE SICILIA</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-ds-gold">Famiglia</p>
          <p className="mt-2 text-xs tracking-[0.16em] text-ds-on-navy/50">Handmade today. You earn 20%.</p>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <h1 className="font-display text-[2rem] leading-tight">
            A share of every sale. None of the work.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ds-on-navy/75">
            Artisan tiramisù, handmade fresh every morning in a limited batch. Your customers get
            something special. You give one square metre — we stock it, restock it, and you earn
            20%.
          </p>

          <label className="mt-8 block text-[11px] uppercase tracking-[0.18em] text-ds-gold/80">
            Partner / Location Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-sans text-base tracking-normal text-ds-on-navy outline-none placeholder:text-ds-on-navy/35"
            />
          </label>

          <label className="mt-5 block text-[11px] uppercase tracking-[0.18em] text-ds-gold/80">
            Location Type
            <select
              value={type}
              onChange={(event) => setType(event.target.value as LocationType)}
              className="mt-2 w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-sans text-base tracking-normal text-ds-on-navy outline-none"
            >
              {LOCATION_TYPES.map((option) => (
                <option key={option} value={option} className="bg-ds-navy text-ds-on-navy">
                  {option}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              savePartner(name, type);
              router.push("/opening");
            }}
            className="mt-8 w-full rounded-xl bg-ds-gold py-3.5 text-sm font-medium tracking-wide text-ds-navy transition-colors hover:bg-ds-gold-dark"
          >
            Preview My Fridge →
          </button>
        </motion.div>

        <div className="relative mt-10 flex-1 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-56 overflow-hidden">
            <Image
              src={hostAsset(SETUP_IMAGE)}
              alt="Handmade Sicilian tiramisù"
              fill
              priority
              className="object-cover object-center opacity-80"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ds-navy via-ds-navy/40 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
