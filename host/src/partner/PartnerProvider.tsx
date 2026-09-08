"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEMO_SALE,
  DEMO_UNLOCK_KEY,
  STORAGE_KEY,
  demoHost,
  type LocationType,
  type ProductName,
} from "@/data/demoHost";

type LiveState = {
  name: string;
  type: LocationType;
  todayRevenue: number;
  todayUnits: number;
  weekRevenue: number;
  weekUnits: number;
  monthRevenue: number;
  todayEarnings: number;
  weekEarnings: number;
  monthEarnings: number;
  stock: number;
  lastSaleMinutesAgo: number;
  products: { name: ProductName; share: number; stock: number; growth: number }[];
};

type ToastState = { id: number; message: string } | null;

type PartnerContextValue = {
  live: LiveState;
  location: string;
  fridgeId: string;
  commissionRate: number;
  unlocked: boolean;
  toast: ToastState;
  savePartner: (name: string, type: LocationType) => void;
  simulateSale: () => void;
  unlockDemo: () => void;
  dismissToast: () => void;
};

const PartnerContext = createContext<PartnerContextValue | null>(null);
const listeners = new Set<() => void>();

function emitStore() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readPartner(): { name: string; type: LocationType } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { name: demoHost.partner.name, type: demoHost.partner.type };
    const parsed = JSON.parse(raw) as { name?: string; type?: LocationType };
    return {
      name: parsed.name?.trim() || demoHost.partner.name,
      type: parsed.type || demoHost.partner.type,
    };
  } catch {
    return { name: demoHost.partner.name, type: demoHost.partner.type };
  }
}

function readUnlocked() {
  try {
    return localStorage.getItem(DEMO_UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

let partnerCache = { name: demoHost.partner.name, type: demoHost.partner.type };
let unlockedCache = false;

function getPartnerSnapshot() {
  partnerCache = readPartner();
  return JSON.stringify(partnerCache);
}

function getUnlockedSnapshot() {
  unlockedCache = readUnlocked();
  return unlockedCache ? "1" : "0";
}

function initialMetrics(): Omit<LiveState, "name" | "type"> {
  return {
    todayRevenue: demoHost.sales.todayRevenue,
    todayUnits: demoHost.sales.todayUnits,
    weekRevenue: demoHost.sales.weekRevenue,
    weekUnits: demoHost.sales.weekUnits,
    monthRevenue: demoHost.sales.monthRevenue,
    todayEarnings: demoHost.hostEarnings.today,
    weekEarnings: demoHost.hostEarnings.week,
    monthEarnings: demoHost.hostEarnings.month,
    stock: demoHost.fridge.stock,
    lastSaleMinutesAgo: demoHost.fridge.lastSaleMinutesAgo,
    products: demoHost.products.map((product) => ({ ...product })),
  };
}

export function PartnerProvider({ children }: { children: ReactNode }) {
  const partnerJson = useSyncExternalStore(subscribe, getPartnerSnapshot, () =>
    JSON.stringify({ name: demoHost.partner.name, type: demoHost.partner.type }),
  );
  const unlockedFlag = useSyncExternalStore(subscribe, getUnlockedSnapshot, () => "0");
  const partner = JSON.parse(partnerJson) as { name: string; type: LocationType };
  const [metrics, setMetrics] = useState(initialMetrics);
  const [toast, setToast] = useState<ToastState>(null);

  const savePartner = useCallback((name: string, type: LocationType) => {
    const nextName = name.trim() || demoHost.partner.name;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ name: nextName, type }));
    emitStore();
  }, []);

  const unlockDemo = useCallback(() => {
    localStorage.setItem(DEMO_UNLOCK_KEY, "1");
    emitStore();
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const simulateSale = useCallback(() => {
    const share = DEMO_SALE.amount * demoHost.partner.commissionRate;
    setMetrics((prev) => ({
      ...prev,
      todayRevenue: prev.todayRevenue + DEMO_SALE.amount,
      todayUnits: prev.todayUnits + 1,
      weekRevenue: prev.weekRevenue + DEMO_SALE.amount,
      weekUnits: prev.weekUnits + 1,
      monthRevenue: prev.monthRevenue + DEMO_SALE.amount,
      todayEarnings: prev.todayEarnings + share,
      weekEarnings: prev.weekEarnings + share,
      monthEarnings: prev.monthEarnings + share,
      stock: Math.max(0, prev.stock - 1),
      lastSaleMinutesAgo: 0,
      products: prev.products.map((product) =>
        product.name === DEMO_SALE.product
          ? { ...product, stock: Math.max(0, product.stock - 1) }
          : product,
      ),
    }));
    setToast({ id: Date.now(), message: `New sale · ${DEMO_SALE.product} · S$15` });
  }, []);

  const live = useMemo<LiveState>(
    () => ({ ...metrics, name: partner.name, type: partner.type }),
    [metrics, partner.name, partner.type],
  );

  const value = useMemo<PartnerContextValue>(
    () => ({
      live,
      location: demoHost.partner.location,
      fridgeId: demoHost.fridge.id,
      commissionRate: demoHost.partner.commissionRate,
      unlocked: unlockedFlag === "1",
      toast,
      savePartner,
      simulateSale,
      unlockDemo,
      dismissToast,
    }),
    [live, unlockedFlag, toast, savePartner, simulateSale, unlockDemo, dismissToast],
  );

  return <PartnerContext.Provider value={value}>{children}</PartnerContext.Provider>;
}

export function usePartner() {
  const ctx = useContext(PartnerContext);
  if (!ctx) throw new Error("usePartner must be used within PartnerProvider");
  return ctx;
}
