"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { BottomNav } from "./BottomNav";
import { GrabTeaseBanner } from "./GrabTeaseBanner";
import { HostToast } from "./HostToast";
import { MenuDrawer } from "./MenuDrawer";
import { TopBar } from "./TopBar";

export function PartnerShell({
  children,
  nav = true,
  grabTease,
}: {
  children: ReactNode;
  nav?: boolean;
  grabTease?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const showGrabTease = grabTease ?? nav;

  return (
    <div className="ds-host min-h-dvh bg-ds-ivory">
      <TopBar onMenu={() => setMenuOpen(true)} />
      {showGrabTease && <GrabTeaseBanner />}
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <motion.main
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        className={`mx-auto w-full max-w-[1200px] px-4 pb-8 pt-5 sm:px-6 ${
          nav ? "pb-[calc(5.5rem+env(safe-area-inset-bottom))]" : ""
        }`}
      >
        {children}
      </motion.main>
      {nav && <BottomNav />}
      <HostToast />
    </div>
  );
}
