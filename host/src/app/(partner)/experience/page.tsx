import type { Metadata } from "next";
import { ExperienceScreen } from "@/partner/screens/ExperienceScreen";

export const metadata: Metadata = {
  title: "Customer Experience · Dolce Sicilia Host",
  description:
    "From selection to sweet moment in seconds. A simple, seamless fridge experience your customers will love.",
};

export default function ExperiencePage() {
  return <ExperienceScreen />;
}
