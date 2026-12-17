// Prices of the modular billing for the Tarifs pages, the calculator, the FAQ and the CGU. Read once at build
// time from the API (GET /api/billing/prices, public), so a price changed in the founder admin reaches the site
// on the next deploy; lib/content/prices.json is used when the API cannot be read (never a mix of both).
import fallback from './content/prices.json';
import { APP_URL } from './site';
import { readPrices } from './pricing';

export { dh, pct, priceTokens, fillPrices, monthlyCost } from './pricing';

const API_URL = (process.env.SELLIO_API_URL || `${APP_URL}/api`).replace(/\/$/, '');

let cached = null;
/** Build-time read with a 5 s limit; the fallback file when the API is down or answers something else. */
export async function getPrices() {
  if (cached) return cached;
  cached = (async () => {
    try {
      const res = await fetch(`${API_URL}/billing/prices`, { signal: AbortSignal.timeout(5000), cache: 'force-cache' });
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

