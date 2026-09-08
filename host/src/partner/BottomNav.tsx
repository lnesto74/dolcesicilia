"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LayoutDashboard, LifeBuoy, Package, Wallet } from "lucide-react";
import { motion } from "framer-motion";

const tabs = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/sales", label: "Sales", icon: BarChart3 },
  { href: "/stock", label: "Stock", icon: Package },
  { href: "/earnings", label: "Earnings", icon: Wallet },
  { href: "/support", label: "Support", icon: LifeBuoy },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/5 bg-ds-navy-dark pb-[max(10px,env(safe-area-inset-bottom))] pt-2"
      aria-label="Host navigation"
    >
      <ul className="mx-auto flex max-w-[1200px] items-end justify-around px-2">
        {tabs.map((tab) => {
          const active = pathname?.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`relative flex min-w-[64px] flex-col items-center gap-1 px-2 py-1 text-[10px] tracking-[0.04em] ${
                  active ? "text-ds-gold" : "text-ds-on-navy/55"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="host-nav-indicator"
                    className="absolute -top-2 h-0.5 w-6 rounded-full bg-ds-gold"
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  />
                )}
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.35} />
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
