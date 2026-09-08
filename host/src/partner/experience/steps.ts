export const experienceSteps = [
  {
    number: 1,
    title: "Browse & Select",
    description:
      "Customers tap the screen on the Dolce Sicilia smart fridge to explore our tiramisù flavours and choose their favourite.",
    type: "selection",
  },
  {
    number: 2,
    title: "Pay Securely",
    description: "Customers pay instantly by tapping their card or phone.",
    type: "payment",
  },
  {
    number: 3,
    title: "Fridge Opens Automatically",
    description:
      "Once payment is confirmed, the smart fridge unlocks automatically. The customer simply opens the door and takes the selected tiramisù.",
    type: "unlock",
  },
  {
    number: 4,
    title: "Take & Enjoy",
    description:
      "Customers take their freshly refrigerated tiramisù in elegant Dolce Sicilia packaging and enjoy a little taste of Sicily.",
    type: "pickup",
  },
] as const;

export type ExperienceStep = (typeof experienceSteps)[number];
export type ExperienceStepType = ExperienceStep["type"];
