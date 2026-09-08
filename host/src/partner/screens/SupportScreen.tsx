"use client";

import Link from "next/link";
import {
  ChefHat,
  ChevronRight,
  CircleDollarSign,
  MessageCircle,
  Package,
  TabletSmartphone,
  Thermometer,
} from "lucide-react";
import { demoHost } from "@/data/demoHost";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { HostCard } from "../HostCard";
import { PartnerShell } from "../PartnerShell";
import { usePartner } from "../PartnerProvider";

const rows = [
  {
    label: "WhatsApp Dolce Sicilia",
    icon: MessageCircle,
    message: "Hi Dolce Sicilia, I have a question about hosting a smart fridge.",
  },
  {
    label: "Report fridge issue",
    icon: Thermometer,
    message: `Hi Dolce Sicilia, I'd like to report an issue with fridge ${demoHost.fridge.id}.`,
  },
  {
    label: "Request stock",
    icon: Package,
    message: `Hi Dolce Sicilia, ${demoHost.partner.name} would like a stock replenishment for ${demoHost.fridge.id}.`,
  },
  {
    label: "Payment question",
    icon: CircleDollarSign,
    message: "Hi Dolce Sicilia, I have a question about my host payout.",
  },
  {
    label: "Contact Chef Luca",
    icon: ChefHat,
    message: "Hi Chef Luca, this is a Dolce Sicilia host partner.",
  },
];

export function SupportScreen() {
  const { live } = usePartner();

  return (
    <PartnerShell>
      <h1 className="font-display text-4xl text-ds-ink">Need anything?</h1>
      <p className="mt-2 text-sm text-ds-muted">We’re here to help.</p>

      <Link
        href="/experience"
        className="mt-6 flex items-center gap-4 rounded-[18px] border border-[rgba(10,30,45,0.08)] bg-ds-panel px-5 py-4"
      >
        <TabletSmartphone className="h-5 w-5 text-ds-gold" strokeWidth={1.35} />
        <span className="flex-1 text-sm text-ds-ink">How the smart fridge works</span>
        <ChevronRight className="h-4 w-4 text-ds-muted" strokeWidth={1.4} />
      </Link>

      <div className="mt-3 overflow-hidden rounded-[18px] border border-[rgba(10,30,45,0.08)] bg-ds-panel">
        {rows.map((row, index) => {
          const Icon = row.icon;
          const message = row.message.replace(demoHost.partner.name, live.name);
          return (
            <a
              key={row.label}
              href={getWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-4 px-5 py-4 ${
                index > 0 ? "border-t border-[rgba(8,30,48,0.08)]" : ""
              }`}
            >
              <Icon className="h-5 w-5 text-ds-gold" strokeWidth={1.35} />
              <span className="flex-1 text-sm text-ds-ink">{row.label}</span>
              <ChevronRight className="h-4 w-4 text-ds-muted" strokeWidth={1.4} />
            </a>
          );
        })}
      </div>

      <HostCard className="mt-6">
        <ul className="space-y-3 text-sm text-ds-ink">
          <li className="flex items-center gap-3">
            <Check /> Fridge Online
          </li>
          <li className="flex items-center gap-3">
            <Check /> Temperature Normal
          </li>
          <li className="flex items-center gap-3">
            <Check /> No active issues
          </li>
        </ul>
      </HostCard>
    </PartnerShell>
  );
}

function Check() {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ds-positive/12 text-ds-positive">
      ✓
    </span>
  );
}
