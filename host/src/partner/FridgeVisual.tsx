"use client";

import Image from "next/image";
import { hostAsset } from "@/lib/assets";
import { FRIDGE_IMAGE } from "@/data/demoHost";

export function FridgeVisual({
  className = "",
  priority = false,
  fit = "contain",
}: {
  className?: string;
  priority?: boolean;
  fit?: "contain" | "cover";
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={hostAsset(FRIDGE_IMAGE)}
        alt="Dolce Sicilia smart fridge with Sicilian artwork and tiramisù on display"
        width={900}
        height={1200}
        priority={priority}
        className={`h-full w-full object-center ${fit === "cover" ? "object-cover" : "object-contain"}`}
      />
    </div>
  );
}
