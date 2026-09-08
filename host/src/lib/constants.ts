/** Average sale value across mono, flavoured, sharing and tray products (SGD). */
export const BLENDED_BASKET = 18.95;

/** Host revenue share per sale. */
export const HOST_SHARE = 0.2;

export const CALCULATOR_MIN_ITEMS = 5;
export const CALCULATOR_MAX_ITEMS = 30;
export const CALCULATOR_DEFAULT_ITEMS = 14;

export function calculateHostEarnings(itemsPerDay: number) {
  const monthly = Math.round(itemsPerDay * 30 * BLENDED_BASKET * HOST_SHARE);
  const yearly = monthly * 12;
  return { monthly, yearly };
}

/** Site origin — used for metadataBase (no /host suffix). */
export const SITE_ROOT =
  process.env.NEXT_PUBLIC_SITE_ROOT ?? "https://www.tiramisusg.com";

/** Canonical host landing page URL. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? `${SITE_ROOT}/host/`;

/** Path-only canonical for Next metadata (resolved against SITE_ROOT). */
export const HOST_CANONICAL_PATH = "/host/";

/** Path-only OG image (resolved against SITE_ROOT). */
export const HOST_OG_IMAGE_PATH = "/host/og-host.jpg";
