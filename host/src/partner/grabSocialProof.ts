export const GRAB_TEASE_REVIEWS = [
  {
    name: "Vera",
    tease: "The best tiramisù I have ever had. Mascarpone melting in the mouth.",
    text: "Wow, I think this is the best tiramisu I have ever had!! Mascarpone is melting in the mouth. Just so well balanced! Love it.",
    item: "Classic Tiramisù",
  },
  {
    name: "Vero",
    tease: "On par with the most exceptional ones I’ve tasted in Italy.",
    text: "A refined, beautifully-composed tiramisu on par with some of the most exceptional ones I've tasted in Italy. Would gladly recommend.",
    item: "Classic Tiramisù",
  },
  {
    name: "Mita",
    tease: "My third time ordering. Truly exceptional — among the best I’ve ever had.",
    text: "This is my third time ordering the classic tiramisu, and I must say, it never disappoints. Truly exceptional — among the best I've ever had.",
    item: "Classic Tiramisù",
  },
  {
    name: "Shuen T.",
    tease: "Love this. Third time ordering. Yummy dessert.",
    text: "Love this! Third time ordering. Yummy dessert!",
    item: "Classic Italian Tiramisù",
  },
  {
    name: "Hazel G.",
    tease: "Will definitely come back. So happy to find this in our neighbourhood.",
    text: "First time ordering but will definitely come back for more! Very happy to find such tasty tiramisu in our neighbourhood.",
    item: "Classic & Orange Liquor",
  },
  {
    name: "Rebecca",
    tease: "Ridiculously delicious. That coffee and liqueur linger.",
    text: "Ridiculously delicious. Love the strong taste of coffee and liqueur.",
    item: "Classic Tiramisù",
  },
] as const;

const SOLD_KEY = "ds-famiglia-grab-sold";

/** In-memory only: close lasts until a full page refresh. */
let teaseDismissedThisVisit = false;

/** ~1,000 portions by early June 2026, then a gentle climb (~9 a day). */
const ANCHOR_SOLD = 1000;
const ANCHOR_AT = Date.parse("2026-06-08T00:00:00+08:00");
const PER_HOUR = 0.38;

export function baselineGrabSold(now = Date.now()): number {
  const hours = Math.max(0, (now - ANCHOR_AT) / 36e5);
  return ANCHOR_SOLD + Math.floor(hours * PER_HOUR);
}

export function readStoredSold(): number {
  if (typeof window === "undefined") return baselineGrabSold();
  const stored = Number(window.localStorage.getItem(SOLD_KEY) || 0);
  return Number.isFinite(stored) ? stored : 0;
}

export function persistSold(value: number) {
  window.localStorage.setItem(SOLD_KEY, String(value));
}

export function nextLiveSold(current: number): number {
  const bump = Math.random() < 0.18 ? 2 : 1;
  return Math.max(current, baselineGrabSold()) + bump;
}

export function isTeaseHidden(): boolean {
  return teaseDismissedThisVisit;
}

export function hideTease() {
  teaseDismissedThisVisit = true;
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("ds-famiglia-grab-tease-hidden");
}
