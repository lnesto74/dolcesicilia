"use client";

import { Bell, Menu } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { SicilyIcon } from "@/components/SicilyIcon";
import { usePartner } from "./PartnerProvider";

type TopBarProps = {
  onMenu: () => void;
  compact?: boolean;
};

export function TopBar({ onMenu, compact = false }: TopBarProps) {
  const { unlockDemo, simulateSale } = usePartner();
  const pressTimer = useRef<number | null>(null);

  const startPress = () => {
    pressTimer.current = window.setTimeout(() => {
      unlockDemo();
      simulateSale();
    }, 650);
  };

  const endPress = () => {
    if (pressTimer.current) {
      window.clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-ds-navy pt-[env(safe-area-inset-top)] text-ds-on-navy">
      <div className={`grid grid-cols-[2.5rem_1fr_2.5rem] items-center px-4 ${compact ? "h-14" : "h-16"}`}>
        <button
          type="button"
          onClick={onMenu}
          className="flex h-10 w-10 items-center justify-center text-ds-on-navy/80"
          aria-label="Open menu"
        >
          <Menu className="h-[18px] w-[18px]" strokeWidth={1.4} />
        </button>

        <Link
          href="/overview"
          className="flex flex-col items-center"
          onPointerDown={startPress}
          onPointerUp={endPress}
          onPointerLeave={endPress}
          onContextMenu={(event) => event.preventDefault()}
        >
          <span className="flex items-center gap-2">
            <SicilyIcon className="h-5 w-5 text-ds-gold" />
            <span className="font-display text-[17px] leading-none tracking-wide">Dolce Sicilia</span>
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.22em] text-ds-gold">Famiglia</span>
        </Link>

        <button
          type="button"
          className="relative ml-auto flex h-10 w-10 items-center justify-center text-ds-on-navy/80"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" strokeWidth={1.4} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-ds-gold" />
        </button>
      </div>
    </header>
  );
}
