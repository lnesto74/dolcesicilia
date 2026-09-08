const METHODS = ["Visa", "Mastercard", "NETS", "PayNow"] as const;

export function PaymentMethods({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Accepted payment methods">
      {METHODS.map((method) => (
        <li
          key={method}
          className="rounded-full border border-ds-gold/40 bg-ds-ivory/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-ds-ink"
        >
          {method}
        </li>
      ))}
    </ul>
  );
}
