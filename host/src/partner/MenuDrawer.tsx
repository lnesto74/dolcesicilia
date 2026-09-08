"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Calculator, Heart, LayoutDashboard, Sparkles, Store, TabletSmartphone } from "lucide-react";
import { SicilyIcon } from "@/components/SicilyIcon";
import { usePartner } from "./PartnerProvider";

type MenuDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const links = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/experience", label: "Customer experience", icon: TabletSmartphone },
  { href: "/loved", label: "Loved on Grab", icon: Heart },
  { href: "/simulator", label: "30-day simulator", icon: Calculator },
  { href: "/story", label: "Why host", icon: BookOpen },
  { href: "/setup", label: "Preview another location", icon: Store },
];

export function MenuDrawer({ open, onClose }: MenuDrawerProps) {
  const { unlocked, unlockDemo, simulateSale } = usePartner();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-50 bg-ds-navy/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -16, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-y-0 left-0 z-50 flex w-[min(86vw,320px)] flex-col bg-ds-navy pt-[env(safe-area-inset-top)] text-ds-on-navy"
          >
            <div className="px-6 py-8">
              <SicilyIcon className="h-8 w-8 text-ds-gold" />
              <p className="mt-4 font-display text-2xl">Dolce Sicilia</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-ds-gold">Famiglia</p>
              <p className="mt-3 text-sm text-ds-on-navy/70">Partner. Earn. Delight.</p>
            </div>
            <nav className="flex-1 px-3">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-ds-on-navy/90 hover:bg-white/5"
                  >
                    <Icon className="h-4 w-4 text-ds-gold" strokeWidth={1.4} />
                    {link.label}
                  </Link>
                );
              })}
              {unlocked && (
                <button
                  type="button"
                  onClick={() => {
                    simulateSale();
                    onClose();
                  }}
                  className="mt-4 flex w-full items-center gap-3 rounded-xl border border-ds-gold/30 px-3 py-3 text-left text-sm text-ds-gold"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={1.4} />
                  SIMULATE SALE
                </button>
              )}
              {!unlocked && (
                <button
                  type="button"
                  onClick={unlockDemo}
                  className="mt-6 px-3 text-[10px] uppercase tracking-[0.18em] text-ds-on-navy/30"
                >
                  Demo
                </button>
              )}
            </nav>
            <p className="px-6 pb-[max(24px,env(safe-area-inset-bottom))] text-xs leading-relaxed text-ds-on-navy/45">
              Your fridge is earning.
            </p>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
