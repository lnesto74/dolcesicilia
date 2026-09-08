"use client";

import { useState } from "react";
import Image from "next/image";
import { demoHost, PRODUCT_IMAGES } from "@/data/demoHost";
import { hostAsset } from "@/lib/assets";
import { HourlyChart } from "../charts";
import { formatMoney } from "../format";
import { HostCard, Eyebrow } from "../HostCard";
import { PartnerShell } from "../PartnerShell";
import { usePartner } from "../PartnerProvider";

const tabs = ["Today", "Week", "Month"] as const;

export function SalesScreen() {
  const { live } = usePartner();
  const [tab, setTab] = useState<(typeof tabs)[number]>("Today");

  const kpis =
    tab === "Today"
      ? {
          sales: live.todayRevenue,
          units: live.todayUnits,
          aov: live.todayUnits ? live.todayRevenue / live.todayUnits : demoHost.sales.averageOrderValue,
          earnings: live.todayEarnings,
        }
      : tab === "Week"
        ? {
            sales: live.weekRevenue,
            units: live.weekUnits,
            aov: live.weekUnits ? live.weekRevenue / live.weekUnits : demoHost.sales.averageOrderValue,
            earnings: live.weekEarnings,
          }
        : {
            sales: live.monthRevenue,
            units: Math.round(live.monthRevenue / demoHost.sales.averageOrderValue),
            aov: demoHost.sales.averageOrderValue,
            earnings: live.monthEarnings,
          };

  return (
    <PartnerShell>
      <h1 className="font-display text-4xl text-ds-ink">Sales</h1>
      <div className="mt-5 flex gap-2 rounded-full bg-ds-cream p-1">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`flex-1 rounded-full py-2 text-sm transition-colors ${
              tab === item ? "bg-ds-navy text-ds-on-navy" : "text-ds-muted"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Kpi value={formatMoney(kpis.sales, tab === "Today" ? 0 : 0)} label="Gross Sales" />
        <Kpi value={kpis.units.toString()} label="Units Sold" />
        <Kpi value={formatMoney(kpis.aov, 2)} label="Average Order Value" />
        <Kpi value={formatMoney(kpis.earnings, 2)} label="Host Earnings" gold />
      </div>

      <HostCard className="mt-5">
        <Eyebrow>Sales by hour</Eyebrow>
        <div className="mt-4 rounded-xl bg-ds-cream/70 px-1 py-3">
          <HourlyChart data={demoHost.hourlySales} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Best selling time</p>
            <p className="mt-1 font-display text-xl">3:00 – 5:00 PM</p>
          </div>
          <div className="flex items-center gap-3">
            <Image
              src={hostAsset(PRODUCT_IMAGES.Classico)}
              alt="Classico tiramisù"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Best seller</p>
              <p className="mt-1 font-display text-xl">Classico</p>
            </div>
          </div>
        </div>
      </HostCard>
    </PartnerShell>
  );
}

function Kpi({ value, label, gold = false }: { value: string; label: string; gold?: boolean }) {
  return (
    <HostCard>
      <p className={`font-display text-[1.7rem] tabular-nums leading-none ${gold ? "text-ds-gold" : "text-ds-ink"}`}>
        {value}
      </p>
      <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-ds-muted">{label}</p>
    </HostCard>
  );
}
