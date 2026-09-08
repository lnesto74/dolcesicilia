"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
      <motion.div
        animate={{ scale: [1, 1.008, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <VisualFrame className="aspect-[2/3] bg-ds-navy">
          <Image
            src={hostAsset(EXPERIENCE_IMAGES.paymentScreen)}
            alt="Dolce Sicilia smart fridge payment screen — tap card, NETS, PayNow or mobile wallet"
            width={682}
            height={1024}
            className="h-full w-full object-cover object-center"
          />
        </VisualFrame>
      </motion.div>
      <PaymentMethods />
    </div>
  );
}

function UnlockVisual() {
  return (
    <div className="space-y-3">
      <VisualFrame className="aspect-[11/10]">
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.takeProduct)}
          alt="A customer taking a Dolce Sicilia tiramisù box from the unlocked smart fridge"
          width={1024}
          height={935}
          className="h-full w-full object-cover object-center"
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
      <VisualFrame className="aspect-[11/10]">
        <Image
          src={hostAsset(EXPERIENCE_IMAGES.packagingBox)}
          alt="Dolce Sicilia handled takeaway box with navy Sicilian line-art"
          width={1024}
          height={935}
          className="h-full w-full object-cover object-[center_40%]"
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
