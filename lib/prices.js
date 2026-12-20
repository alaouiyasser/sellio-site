// Prices of the modular billing for the Tarifs pages, the calculator, the FAQ and the CGU. Read from the API
// (GET /api/billing/prices, public) and read again every 5 minutes (REVALIDATE_S; the price pages are
// regenerated as often), so a price changed in the founder admin reaches the site by itself, with no deploy.
// lib/content/prices.json is used when the API cannot be read (never a mix of both).
import fallback from './content/prices.json';
import { APP_URL } from './site';
import { readPrices } from './pricing';

export { dh, pct, priceTokens, fillPrices, monthlyCost } from './pricing';

const API_URL = (process.env.SELLIO_API_URL || `${APP_URL}/api`).replace(/\/$/, '');

/** Seconds between two reads of the prices (the Tarifs and FAQ pages use the same value for `revalidate`). */
export const REVALIDATE_S = 300;

let cached = null;
let cachedAt = 0;
/** Read with a 5 s limit, at most every REVALIDATE_S; the fallback file when the API is down or answers something else. */
export async function getPrices() {
  if (cached && Date.now() - cachedAt < REVALIDATE_S * 1000) return cached;
  cachedAt = Date.now();
  cached = (async () => {
    try {
      const res = await fetch(`${API_URL}/billing/prices`, { signal: AbortSignal.timeout(5000), next: { revalidate: REVALIDATE_S } });
      const body = await res.json();
      const p = res.ok && body?.success ? readPrices(body.data, fallback.siteWelcomeOrders) : null;
      if (p) return p;
      console.warn('[prices] API answer not usable: fallback prices.json');
    } catch (e) {
      console.warn(`[prices] API not reachable (${e?.message}): fallback prices.json`);
    }
    return readPrices(fallback, fallback.siteWelcomeOrders);
  })();
  return cached;
}

