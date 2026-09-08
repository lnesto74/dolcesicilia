import type { Metadata } from "next";
import { LovedScreen } from "@/partner/screens/LovedScreen";

export const metadata: Metadata = {
  title: "Loved on Grab · Dolce Sicilia Host",
  description: "What guests across Singapore say about Dolce Sicilia on Grab.",
};

export default function LovedPage() {
  return <LovedScreen />;
}
