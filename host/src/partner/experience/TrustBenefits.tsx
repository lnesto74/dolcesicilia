import { Heart, Nfc, ShieldCheck } from "lucide-react";

const benefits = [
  { title: "Safe & Secure", copy: "Encrypted payments", icon: ShieldCheck },
  { title: "Fast & Contactless", copy: "A smooth experience", icon: Nfc },
  { title: "A Premium Treat", copy: "Handmade in Singapore", icon: Heart },
];

export function TrustBenefits() {
  return (
    <section className="mt-2 grid gap-3 sm:grid-cols-3">
      {benefits.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="rounded-[18px] border border-[rgba(10,30,45,0.08)] bg-ds-panel px-5 py-5 text-center"
          >
            <Icon className="mx-auto h-5 w-5 text-ds-gold" strokeWidth={1.35} />
            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ds-gold">
              {item.title}
            </p>
            <p className="mt-1.5 text-sm text-ds-muted">{item.copy}</p>
          </div>
        );
      })}
    </section>
  );
}
