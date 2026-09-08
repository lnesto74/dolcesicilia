"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { demoHost, PRODUCT_IMAGES } from "@/data/demoHost";
import { hostAsset } from "@/lib/assets";
import { WeeklyChart } from "../charts";
import { CountUp } from "../CountUp";
import { FridgeVisual } from "../FridgeVisual";
import { formatMoney, formatTemp } from "../format";
import { HostCard, Eyebrow } from "../HostCard";
import { OnlineDot, StatusPill } from "../StatusPill";
import { usePartner } from "../PartnerProvider";
import { PartnerShell } from "../PartnerShell";

export function OverviewScreen() {
  const { live, location, fridgeId, commissionRate } = usePartner();

  return (
    <PartnerShell>
      <header className="-mx-4 -mt-5 bg-ds-navy px-4 pb-6 pt-4 text-ds-on-navy sm:-mx-6 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl leading-none">{live.name}</h1>
            <p className="mt-2 text-sm text-ds-on-navy/65">{location}</p>
          </div>
          <StatusPill id={fridgeId} online={demoHost.fridge.online} />
        </div>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div className="space-y-5">
          <HostCard>
            <Eyebrow>Today</Eyebrow>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Metric
                value={<CountUp value={live.todayRevenue} money decimals={0} duration={900} />}
                label="Sales"
              />
              <Metric
                value={<CountUp value={live.todayUnits} duration={900} />}
                label="Tiramisù sold"
              />
              <Metric
                value={<CountUp value={live.todayEarnings} money decimals={2} duration={1000} />}
                label="Your earnings"
                emphasize
              />
            </div>
            <p className="mt-3 text-xs text-ds-muted">{Math.round(commissionRate * 100)}% host share</p>
            <p className="mt-4 text-sm leading-relaxed text-ds-ink/80">
              You provide the location. We handle everything else.
            </p>
          </HostCard>

          <Link href="/experience" className="block">
            <HostCard className="transition-colors hover:border-ds-gold/35">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ds-gold">
                For your customers
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="font-display text-2xl leading-none text-ds-ink">
                  See the customer experience
                </p>
                <ChevronRight className="h-5 w-5 shrink-0 text-ds-gold" strokeWidth={1.4} />
              </div>
              <p className="mt-2 text-sm text-ds-muted">From selection to sweet moment in seconds.</p>
            </HostCard>
          </Link>

          <HostCard>
            <div className="flex items-start justify-between gap-3">
              <Eyebrow>This week</Eyebrow>
              <span className="rounded-full bg-ds-positive/10 px-2.5 py-1 text-[11px] text-ds-positive">
                +{demoHost.weekDelta}% vs last week
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Metric value={formatMoney(live.weekRevenue, 0)} label="Sales" />
              <Metric value={live.weekUnits.toString()} label="Portions" />
              <Metric
                value={formatMoney(live.weekEarnings, 2)}
                label="Your share"
                emphasize
              />
            </div>
          </HostCard>

          <HostCard>
            <Eyebrow>Sales this week</Eyebrow>
            <div className="mt-4">
              <WeeklyChart data={demoHost.weeklySales} />
            </div>
          </HostCard>

          <ProductMix />
        </div>

        <div className="space-y-5">
          <HostCard className="hidden lg:block">
            <Eyebrow>Your earnings</Eyebrow>
            <p className="mt-3 font-display text-4xl tabular-nums text-ds-gold">
              {formatMoney(live.todayEarnings, 2)}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ds-muted">Today · {Math.round(commissionRate * 100)}% host share</p>
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[rgba(8,30,48,0.08)] pt-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">This week</p>
                <p className="mt-1 font-display text-xl tabular-nums">{formatMoney(live.weekEarnings, 2)}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">This month</p>
                <p className="mt-1 font-display text-xl tabular-nums">{formatMoney(live.monthEarnings, 2)}</p>
              </div>
            </div>
          </HostCard>
          <SmartFridgeCard
            stock={live.stock}
            lastSaleMinutesAgo={live.lastSaleMinutesAgo}
          />
        </div>
      </div>
    </PartnerShell>
  );
}

function Metric({
  value,
  label,
  emphasize = false,
}: {
  value: ReactNode;
  label: string;
  emphasize?: boolean;
}) {
  return (
    <div>
      <p
        className={`font-display text-[1.65rem] leading-none tabular-nums sm:text-3xl ${
          emphasize ? "text-ds-gold" : "text-ds-ink"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-2 text-[11px] uppercase tracking-[0.12em] ${
          emphasize ? "font-medium text-ds-gold" : "text-ds-muted"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

function ProductMix() {
  return (
    <HostCard>
      <Eyebrow>Most loved this week</Eyebrow>
      <ul className="mt-5 space-y-4">
        {demoHost.products.map((product) => (
          <li key={product.name} className="flex items-center gap-3">
            <Image
              src={hostAsset(PRODUCT_IMAGES[product.name])}
              alt={product.name}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-lg text-ds-ink">{product.name}</p>
                <p className="text-sm tabular-nums text-ds-ink">{product.share}%</p>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ds-cream">
                <div
                  className="h-full rounded-full bg-ds-gold/80"
                  style={{ width: `${product.share}%` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-ds-ink/80">Pistacchio is growing +12% this week.</p>
    </HostCard>
  );
}

function SmartFridgeCard({
  stock,
  lastSaleMinutesAgo,
}: {
  stock: number;
  lastSaleMinutesAgo: number;
}) {
  const lastSale =
    lastSaleMinutesAgo <= 0 ? "Just now" : `${lastSaleMinutesAgo} min ago`;

  return (
    <HostCard>
      <Eyebrow>Smart fridge</Eyebrow>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm tracking-wide text-ds-ink">{demoHost.fridge.id}</p>
        <span className="inline-flex items-center gap-2 text-sm text-ds-positive">
          <OnlineDot online />
          Online
        </span>
      </div>
      <FridgeVisual className="mx-auto mt-4 h-56 max-w-[220px]" />
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Temperature</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">
            {formatTemp(demoHost.fridge.temperature)}
          </dd>
          <dd className="text-xs text-ds-muted">Optimal 0–4°C</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Stock</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">
            {stock} / {demoHost.fridge.capacity}
          </dd>
          <dd className="text-xs text-ds-muted">portions remaining</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Last sale</dt>
          <dd className="mt-1 text-ds-ink">{lastSale}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Next replenishment</dt>
          <dd className="mt-1 text-ds-ink">{demoHost.fridge.nextRestock}</dd>
        </div>
      </dl>
    </HostCard>
  );
}
