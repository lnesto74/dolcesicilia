import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { PartnerProvider } from "@/partner/PartnerProvider";

export const metadata: Metadata = {
  title: "Dolce Sicilia Host",
  description: "Partner. Earn. Delight. Your fridge is earning.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071B2D",
};

export default function PartnerLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <PartnerProvider>{children}</PartnerProvider>;
}
