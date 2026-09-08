import type { ReactNode } from "react";

export function HostCard({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section
      className={`rounded-[18px] border border-[rgba(10,30,45,0.08)] bg-ds-panel ${
        padded ? "p-5 sm:p-6" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.22em] text-ds-muted ${className}`}>
      {children}
    </p>
  );
}
