export const LOCATION_TYPES = [
  "Cafe",
  "Condo",
  "Office",
  "Gym",
  "Retail",
  "Serviced Apartment",
] as const;

export type LocationType = (typeof LOCATION_TYPES)[number];

export const RESTOCK_REASONS = [
  "Selling faster than expected",
  "Event / high demand",
  "Low stock",
  "Other",
] as const;

export const PRODUCT_IMAGES = {
  Classico: "/images/products/classic-mono.jpg",
  Pistacchio: "/images/products/sharing-portions.jpg",
  "Arance Candite": "/images/products/pistachio-orange.jpg",
} as const;

export const FRIDGE_IMAGE = "/images/smart-fridge.png";
export const STORY_IMAGE = "/images/reward-sicily.jpg";
export const SETUP_IMAGE = "/images/products/classic-mono.jpg";

export const EXPERIENCE_IMAGES = {
  tapScreen: "/images/experience/tap-screen.jpg",
  fridgeScreen: "/images/experience/fridge-screen.jpg",
  fridgeNfc: "/images/experience/fridge-nfc.jpg",
  fridgeInterior: "/images/experience/fridge-interior.jpg",
  openFridge: "/images/experience/open-fridge.jpg",
  retrieve: "/images/experience/retrieve.jpg",
  paymentScreen: "/images/experience/payment-screen.jpg",
  takeProduct: "/images/experience/take-product.jpg",
  packagingBox: "/images/experience/dolce-sicilia-tiramisu-box.jpg",
} as const;

export const demoHost = {
  partner: {
    name: "Cafe idaki",
    location: "Holland Village, Singapore",
    type: "Cafe" as LocationType,
    commissionRate: 0.2,
  },
  fridge: {
    id: "DS-HV-001",
    online: true,
    temperature: 2.8,
    capacity: 42,
    stock: 18,
    lastSaleMinutesAgo: 7,
    nextRestock: "Today · 4:30 PM",
    expectedDelivery: 24,
  },
  sales: {
    todayRevenue: 486,
    todayUnits: 32,
    weekRevenue: 2135,
    weekUnits: 142,
    monthRevenue: 8420,
    averageOrderValue: 15.19,
  },
  hostEarnings: {
    today: 97.2,
    week: 427,
    month: 1684,
  },
  weeklySales: [
    { day: "Mon", units: 17 },
    { day: "Tue", units: 21 },
    { day: "Wed", units: 19 },
    { day: "Thu", units: 25 },
    { day: "Fri", units: 31 },
    { day: "Sat", units: 18 },
    { day: "Sun", units: 11 },
  ],
  hourlySales: [
    { hour: "08", units: 2 },
    { hour: "10", units: 4 },
    { hour: "12", units: 5 },
    { hour: "14", units: 6 },
    { hour: "16", units: 9 },
    { hour: "18", units: 4 },
    { hour: "20", units: 2 },
  ],
  products: [
    { name: "Classico" as const, share: 47, stock: 8, growth: 0 },
    { name: "Pistacchio" as const, share: 38, stock: 6, growth: 12 },
    { name: "Arance Candite" as const, share: 15, stock: 4, growth: 0 },
  ],
  payouts: [
    { date: "31 Aug", amount: 1482, status: "Paid" as const },
    { date: "31 Jul", amount: 1376, status: "Paid" as const },
    { date: "30 Jun", amount: 1224, status: "Paid" as const },
  ],
  nextPayout: "30 Sep",
  weekDelta: 18,
};

export type DemoHost = typeof demoHost;
export type ProductName = (typeof demoHost.products)[number]["name"];

export const DEMO_SALE = {
  product: "Pistacchio" as ProductName,
  amount: 15,
};

export const STORAGE_KEY = "ds-host-partner";
export const DEMO_UNLOCK_KEY = "ds-host-demo-unlocked";
