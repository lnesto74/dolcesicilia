"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { demoHost, PRODUCT_IMAGES, RESTOCK_REASONS } from "@/data/demoHost";
import { hostAsset } from "@/lib/assets";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { FridgeVisual } from "../FridgeVisual";
import { HostCard, Eyebrow } from "../HostCard";
import { PartnerShell } from "../PartnerShell";
import { usePartner } from "../PartnerProvider";

export function StockScreen() {
  const { live } = usePartner();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<(typeof RESTOCK_REASONS)[number]>(RESTOCK_REASONS[0]);
  const [toast, setToast] = useState(false);
  const remaining = live.stock;
  const capacity = demoHost.fridge.capacity;
  const pct = Math.max(4, Math.round((remaining / capacity) * 100));

  return (
    <PartnerShell>
      <h1 className="font-display text-4xl text-ds-ink">Stock</h1>

      <HostCard className="mt-5">
        <div className="grid items-center gap-5 sm:grid-cols-[180px_1fr]">
          <FridgeVisual className="mx-auto h-52 max-w-[180px]" />
          <div>
            <p className="font-display text-5xl tabular-nums leading-none text-ds-ink">
              {remaining} / {capacity}
            </p>
            <p className="mt-2 text-sm text-ds-muted">portions remaining</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ds-cream">
              <div className="h-full rounded-full bg-ds-navy" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </HostCard>

      <ul className="mt-5 space-y-3">
        {live.products.map((product) => (
          <li key={product.name}>
            <HostCard className="!p-4">
              <div className="flex items-center gap-3">
                <Image
                  src={hostAsset(PRODUCT_IMAGES[product.name])}
                  alt={product.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <p className="flex-1 font-display text-xl">{product.name}</p>
                <p className="text-sm tabular-nums text-ds-muted">{product.stock} left</p>
              </div>
            </HostCard>
          </li>
        ))}
      </ul>

      <HostCard className="mt-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Eyebrow>Next restock</Eyebrow>
            <p className="mt-2 font-display text-xl">{demoHost.fridge.nextRestock}</p>
          </div>
          <div className="text-right">
            <Eyebrow>Expected delivery</Eyebrow>
            <p className="mt-2 font-display text-xl">{demoHost.fridge.expectedDelivery} portions</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 w-full rounded-xl bg-ds-gold py-3.5 text-sm font-medium text-ds-navy transition-colors hover:bg-ds-gold-dark"
        >
          Request Early Restock
        </button>
      </HostCard>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-ds-navy/45 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-16 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              className="w-full max-w-md rounded-2xl border border-[rgba(10,30,45,0.08)] bg-ds-panel p-6"
            >
              <h2 className="font-display text-2xl">Need more stock?</h2>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-ds-muted">Reason</p>
              <div className="mt-3 space-y-2">
                {RESTOCK_REASONS.map((item) => (
                  <label
                    key={item}
                    className={`flex cursor-pointer items-center rounded-xl border px-4 py-3 text-sm ${
                      reason === item
                        ? "border-ds-gold bg-ds-cream/70"
                        : "border-[rgba(10,30,45,0.08)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="restock-reason"
                      className="sr-only"
                      checked={reason === item}
                      onChange={() => setReason(item)}
                    />
                    {item}
                  </label>
                ))}
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hi Dolce Sicilia, ${live.name} would like an early restock (${reason}). Fridge ${demoHost.fridge.id}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setOpen(false);
                  setToast(true);
                  window.setTimeout(() => setToast(false), 2400);
                }}
                className="mt-5 block w-full rounded-xl bg-ds-gold py-3.5 text-center text-sm font-medium text-ds-navy"
              >
                Request on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-3 w-full py-2 text-sm text-ds-muted"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-24 z-50 flex justify-center px-4"
          >
            <div className="rounded-full bg-ds-navy px-4 py-2 text-sm text-ds-on-navy">
              Restock request sent
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PartnerShell>
  );
}
