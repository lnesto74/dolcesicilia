"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePartner } from "./PartnerProvider";

export function HostToast() {
  const { toast, dismissToast } = usePartner();

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(dismissToast, 2800);
    return () => window.clearTimeout(id);
  }, [toast, dismissToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+4.75rem)] z-[70] flex justify-center px-4"
        >
          <div className="rounded-full border border-ds-gold/30 bg-ds-navy px-4 py-2 text-sm text-ds-on-navy shadow-[0_8px_24px_rgba(7,27,45,0.18)]">
            {toast.message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
