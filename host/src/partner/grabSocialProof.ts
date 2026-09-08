export const GRAB_TEASE_REVIEWS = [
  {
    name: "Vera",
    text: "The best tiramisù I have ever had. Mascarpone melting in the mouth.",
    item: "Classic Tiramisù",
  },
  {
    name: "Vero",
    text: "On par with the most exceptional ones I’ve tasted in Italy.",
    item: "Classic Tiramisù",
  },
  {
    name: "Mita",
    text: "My third time ordering. Truly exceptional — among the best I’ve ever had.",
    item: "Classic Tiramisù",
  },
  {
    name: "Shuen T.",
    text: "Love this. Third time ordering. Yummy dessert.",
    item: "Classic Italian Tiramisù",
  },
  {
    name: "Hazel G.",
    text: "Will definitely come back. So happy to find this in our neighbourhood.",
    item: "Classic & Orange Liquor",
  },
  {
    name: "Rebecca",
    text: "Ridiculously delicious. That coffee and liqueur linger.",
    item: "Classic Tiramisù",
  },
] as const;

const SOLD_KEY = "ds-famiglia-grab-sold";
const HIDDEN_KEY = "ds-famiglia-grab-tease-hidden";
const HIDE_FOR_MS = 18 * 60 * 60 * 1000;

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
  if (typeof window === "undefined") return true;
  const hiddenAt = Number(window.localStorage.getItem(HIDDEN_KEY) || 0);
  if (!hiddenAt) return false;
  return Date.now() - hiddenAt < HIDE_FOR_MS;
}

export function hideTease() {
  window.localStorage.setItem(HIDDEN_KEY, String(Date.now()));
}
