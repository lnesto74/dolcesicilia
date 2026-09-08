"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { EXPERIENCE_IMAGES, PRODUCT_IMAGES } from "@/data/demoHost";
import { hostAsset } from "@/lib/assets";
import { PaymentMethods } from "./PaymentMethods";
import type { ExperienceStepType } from "./steps";

const SCREEN_PRODUCTS = [
  { name: "Classico", price: "S$15", image: PRODUCT_IMAGES.Classico },
  { name: "Pistacchio", price: "S$16", image: PRODUCT_IMAGES.Pistacchio },
  { name: "Arance Candite", price: "S$16", image: PRODUCT_IMAGES["Arance Candite"] },
] as const;

export function ExperienceVisual({ type }: { type: ExperienceStepType }) {
  if (type === "selection") return <SelectionVisual />;
  if (type === "payment") return <PaymentVisual />;
  if (type === "unlock") return <UnlockVisual />;
  return <PickupVisual />;
}

function SelectionVisual() {
  return (
    <div className="space-y-3">
      <VisualFrame>
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.tapScreen)}
          alt="A customer taps the Dolce Sicilia smart fridge touchscreen"
          width={741}
          height={540}
          className="h-full w-full object-cover object-center"
        />
      </VisualFrame>
      <div className="overflow-hidden rounded-[16px] border border-[rgba(10,30,45,0.08)] bg-ds-navy p-4 text-ds-on-navy">
        <p className="text-center font-display text-sm tracking-wide">Dolce Sicilia</p>
        <p className="mt-1 text-center text-[9px] uppercase tracking-[0.22em] text-ds-gold">
          Choose your tiramisù
        </p>
        <ul className="mt-4 space-y-2.5">
          {SCREEN_PRODUCTS.map((product, index) => (
            <li
              key={product.name}
              className={`flex items-center gap-3 rounded-xl bg-white/6 px-2.5 py-2 ${
                index === 1 ? "ring-1 ring-ds-gold/50" : ""
              }`}
            >
              <Image
                src={hostAsset(product.image)}
                alt={product.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-base leading-none">{product.name}</p>
                <p className="mt-1 text-[11px] text-ds-on-navy/55">Tap to select</p>
              </div>
              <p className="text-sm tabular-nums text-ds-gold">{product.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PaymentVisual() {
  return (
    <div className="space-y-3">
      <VisualFrame className="aspect-[4/5] sm:aspect-[5/4]">
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.fridgeNfc)}
          alt="Contactless payment terminal on the Dolce Sicilia smart fridge"
          width={410}
          height={492}
          className="h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ds-navy via-ds-navy/80 to-transparent px-5 pb-5 pt-16 text-ds-on-navy">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-ds-gold">Tap to pay</p>
              <p className="mt-1 font-display text-2xl">Hold card or phone</p>
            </div>
            <motion.span
              className="relative flex h-12 w-12 items-center justify-center rounded-full border border-ds-gold/50"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="absolute inset-0 rounded-full border border-ds-gold/25" />
              <Check className="h-5 w-5 text-ds-positive" strokeWidth={1.6} />
            </motion.span>
          </div>
        </div>
      </VisualFrame>
      <PaymentMethods />
    </div>
  );
}

function UnlockVisual() {
  return (
    <div className="space-y-3">
      <VisualFrame className="aspect-[4/5]">
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.fridgeInterior)}
          alt="Dolce Sicilia smart fridge with the glass door and tiramisù boxes inside"
          width={430}
          height={768}
          className="h-full w-full object-cover object-center"
        />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute right-[18%] top-[42%] h-16 w-16"
          animate={{ x: [0, 8, 0], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 64 64" className="h-full w-full text-ds-gold drop-shadow-[0_1px_6px_rgba(7,27,45,0.35)]">
            <path
              d="M14 32h28m0 0-8-8m8 8-8 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
          </svg>
        </motion.span>
      </VisualFrame>
      <VisualFrame className="aspect-[16/10]">
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.openFridge)}
          alt="A customer taking a Dolce Sicilia tiramisù box from the unlocked fridge"
          width={741}
          height={540}
          className="h-full w-full object-cover"
        />
      </VisualFrame>
      <p className="text-center text-[11px] uppercase tracking-[0.16em] text-ds-gold">
        Pay · Fridge unlocks · Customer takes product
      </p>
    </div>
  );
}

function PickupVisual() {
  return (
    <motion.div
      initial={{ opacity: 0.4, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <VisualFrame className="aspect-square">
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.packagingBox)}
          alt="Dolce Sicilia handled takeaway box with navy Sicilian line-art"
          width={741}
          height={540}
          className="h-full w-full object-cover object-[center_35%]"
        />
      </VisualFrame>
    </motion.div>
  );
}

function VisualFrame({
  children,
  className = "aspect-[4/3]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[16px] border border-[rgba(10,30,45,0.08)] bg-ds-cream ${className}`}
    >
      {children}
    </div>
  );
}
