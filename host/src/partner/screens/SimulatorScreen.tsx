"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { formatMoney } from "../format";
import { HostCard, Eyebrow } from "../HostCard";
import { PartnerShell } from "../PartnerShell";

function project(portionsPerDay: number, price: number, share: number) {
  const monthlySales = portionsPerDay * price * 30;
  const monthlyHostEarnings = monthlySales * share;
  const annualHostEarnings = monthlyHostEarnings * 12;
  return { monthlySales, monthlyHostEarnings, annualHostEarnings };
}

export function SimulatorScreen() {
  const [portions, setPortions] = useState(18);
  const [price, setPrice] = useState(14.72);
  const [sharePct, setSharePct] = useState(20);
  const [day, setDay] = useState(30);
  const [running, setRunning] = useState(false);

  const share = sharePct / 100;
  const totals = useMemo(() => project(portions, price, share), [portions, price, share]);
  const progress = day / 30;
  const shown = {
    monthlySales: totals.monthlySales * progress,
    monthlyHostEarnings: totals.monthlyHostEarnings * progress,
    annualHostEarnings: totals.annualHostEarnings * progress,
  };
  const chart = Array.from({ length: Math.max(2, day) }, (_, i) => ({
    day: i + 1,
    value: portions * price * (i + 1) * share,
  }));

  const run = () => {
    if (running) return;
    setRunning(true);
    setDay(1);
    const start = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDay(Math.max(1, Math.round(1 + eased * 29)));
      if (t < 1) requestAnimationFrame(tick);
      else setRunning(false);
    };
    requestAnimationFrame(tick);
  };

  return (
    <PartnerShell>
      <h1 className="font-display text-[1.85rem] leading-tight text-ds-ink sm:text-4xl">
        What could this location earn?
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ds-muted">
        Illustrative projection based on location performance assumptions.
      </p>

      <HostCard className="mt-5">
        <Slider
          label="Average portions / day"
          value={portions}
          min={6}
          max={40}
          step={1}
          display={String(portions)}
          onChange={setPortions}
        />
        <Slider
          label="Average selling price (S$)"
          value={price}
          min={8}
          max={24}
          step={0.01}
          display={price.toFixed(2)}
          onChange={setPrice}
        />
        <Slider
          label="Host share (%)"
          value={sharePct}
          min={10}
          max={30}
          step={1}
          display={`${sharePct}%`}
          onChange={setSharePct}
        />
      </HostCard>

      <HostCard className="mt-5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-ds-muted">
          Estimated monthly sales
        </p>
        <p className="mt-1 font-display text-3xl tabular-nums">{formatMoney(shown.monthlySales, 0)}</p>
        <Eyebrow className="mt-6 text-ds-gold">Your estimated earnings</Eyebrow>
        <motion.p
          key={Math.round(shown.monthlyHostEarnings)}
          className="mt-1 font-display text-4xl tabular-nums text-ds-gold"
        >
          {formatMoney(shown.monthlyHostEarnings, 0)}{" "}
          <span className="text-lg text-ds-gold/80">/ month</span>
        </motion.p>
        <p className="mt-4 text-sm text-ds-muted">Potential annual earnings</p>
        <p className="font-display text-2xl tabular-nums">{formatMoney(shown.annualHostEarnings, 0)}</p>
        {running && (
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-ds-gold">Day {day} of 30</p>
        )}
        <button
          type="button"
          onClick={run}
          className="mt-6 w-full rounded-xl bg-ds-gold py-3.5 text-sm font-medium text-ds-navy transition-colors hover:bg-ds-gold-dark"
        >
          Run Simulation
        </button>
        <div className="pointer-events-none mt-5 h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <Area
                type="monotone"
                dataKey="value"
                stroke="#C2954B"
                fill="#C2954B"
                fillOpacity={0.1}
                strokeWidth={1.25}
                dot={false}
                activeDot={false}
                isAnimationActive={running}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-center text-xs leading-relaxed text-ds-muted">
          Illustrative projection — actual sales vary by location.
        </p>
      </HostCard>
    </PartnerShell>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="relative z-10 mt-5 block first:mt-0">
      <span className="flex items-center justify-between text-sm">
        <span className="text-ds-muted">{label}</span>
        <span className="tabular-nums text-ds-ink">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 w-full"
      />
    </label>
  );
}
