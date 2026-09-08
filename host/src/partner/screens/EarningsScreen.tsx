"use client";

import { demoHost } from "@/data/demoHost";
import { formatMoney } from "../format";
import { HostCard, Eyebrow } from "../HostCard";
import { PartnerShell } from "../PartnerShell";
import { usePartner } from "../PartnerProvider";

export function EarningsScreen() {
  const { live, commissionRate } = usePartner();

  return (
    <PartnerShell>
      <h1 className="font-display text-4xl text-ds-ink">Your Earnings</h1>

      <HostCard className="mt-5">
        <Eyebrow>This month</Eyebrow>
        <p className="mt-3 font-display text-5xl tabular-nums leading-none text-ds-gold sm:text-6xl">
          {formatMoney(live.monthEarnings, 2)}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">This week</p>
            <p className="mt-1 font-display text-2xl tabular-nums">{formatMoney(live.weekEarnings, 2)}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Today</p>
            <p className="mt-1 font-display text-2xl tabular-nums">{formatMoney(live.todayEarnings, 2)}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-[rgba(8,30,48,0.10)] pt-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-ds-muted">Next payout</p>
            <p className="mt-1 font-display text-xl">{demoHost.nextPayout}</p>
          </div>
          <span className="rounded-full bg-ds-positive/10 px-3 py-1 text-xs text-ds-positive">
            Scheduled
          </span>
        </div>
        <p className="mt-4 text-sm text-ds-muted">
          Commission rate {Math.round(commissionRate * 100)}%
        </p>
      </HostCard>

      <HostCard className="mt-5">
        <Eyebrow>Payout history</Eyebrow>
        <ul className="mt-4 divide-y divide-[rgba(8,30,48,0.08)]">
          {demoHost.payouts.map((payout) => (
            <li key={payout.date} className="flex items-center justify-between py-4">
              <div>
                <p className="text-sm text-ds-ink">{payout.date}</p>
                <p className="font-display text-xl tabular-nums">{formatMoney(payout.amount, 2)}</p>
              </div>
              <span className="rounded-full bg-ds-positive/10 px-3 py-1 text-xs text-ds-positive">
                {payout.status}
              </span>
            </li>
          ))}
        </ul>
      </HostCard>

      <p className="mt-6 text-center text-sm leading-relaxed text-ds-muted">
        Every sale is automatically recorded.
        <br />
        Your share is calculated in real time.
      </p>
    </PartnerShell>
  );
}
