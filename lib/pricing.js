// Pure pricing helpers of the modular billing (no imports): read the API's prices, format them, fill the
// {tokens} of the texts and compute the calculator. Tested in lib/pricing.test.mjs.

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/** The API answer, or null when a price is missing: then the whole fallback is used, never a mix. */
export function readPrices(data, siteWelcomeOrders) {
  const d = data && typeof data === 'object' ? data : null;
  if (!d) return null;
  const p = {
    plans: { essentiel: num(d.plans?.essentiel), site_flat: num(d.plans?.site_flat) },
    siteCommissionRate: num(d.siteCommissionRate),
    aiConfirmationPriceDh: num(d.aiConfirmationPriceDh),
    actionPriceDh: num(d.actionPriceDh),
    minRecharge: { site_commission: num(d.minRecharge?.site_commission), ai_confirmation: num(d.minRecharge?.ai_confirmation), actions: num(d.minRecharge?.actions) },
    actionCosts: { carrier_push: num(d.actionCosts?.carrier_push) },
    graceDays: num(d.graceDays),
  };
  const values = [p.plans.essentiel, p.plans.site_flat, p.siteCommissionRate, p.aiConfirmationPriceDh, p.actionPriceDh,
    p.minRecharge.site_commission, p.minRecharge.ai_confirmation, p.minRecharge.actions, p.actionCosts.carrier_push, p.graceDays];
  if (values.some((v) => v === null) || !(p.siteCommissionRate > 0 && p.siteCommissionRate < 1) || !(p.actionPriceDh > 0)) return null;
  return { ...p, team: readTeam(d.team), siteWelcomeOrders };
}

/**
 * Confirmatrice seats (founder admin: team_free_seats, team_seat_price_dh). Optional: null when the API does not
 * serve them yet, and the Tarifs page then leaves the « Confirmatrices » card out (never a made-up price).
 */
export function readTeam(t) {
  const free = num(t?.freeSeats), price = num(t?.seatPriceDh);
  if (free === null || price === null || free < 0 || price < 0 || !Number.isInteger(free)) return null;
  return { freeSeats: free, seatPriceDh: price };
}

/** « 50 DH », « 2,10 DH », « 0,20 DH » in French; Latin digits everywhere (the site writes « DH » in every language). */
export function dh(n, cur = 'DH') {
  const whole = Number.isInteger(n);
  const s = whole ? String(n) : n.toFixed(2).replace('.', ',');
  return `${s} ${cur}`;
}
/** 0.005 → « 0,5 % ». */
export const pct = (rate) => `${String(Math.round(rate * 100 * 1000) / 1000).replace('.', ',')} %`;

/** The values the texts use, by token: {essentiel}, {siteFlat}, {rate}, {ai}, {action}, … */
export function priceTokens(p, cur = 'DH') {
  const actionsFor = (amount) => Math.floor(Math.round(amount * 100) / Math.round(p.actionPriceDh * 100));
  return {
    essentiel: dh(p.plans.essentiel, cur),
    siteFlat: dh(p.plans.site_flat, cur),
    rate: pct(p.siteCommissionRate),
    ai: dh(p.aiConfirmationPriceDh, cur),
    action: dh(p.actionPriceDh, cur),
    pushCost: String(p.actionCosts.carrier_push),
    minActions: dh(p.minRecharge.actions, cur),
    minActionsCount: String(actionsFor(p.minRecharge.actions)),
    minAi: dh(p.minRecharge.ai_confirmation, cur),
    minCommission: dh(p.minRecharge.site_commission, cur),
    grace: String(p.graceDays),
    welcome: String(p.siteWelcomeOrders),
    breakEven: dh(Math.round(p.plans.site_flat / p.siteCommissionRate), cur).replace(/\B(?=(\d{3})+(?!\d))/g, ' '),
    // Confirmatrices (only when the API serves them: see readTeam).
    ...(p.team ? {
      teamFree: String(p.team.freeSeats),
      seatPrice: dh(p.team.seatPriceDh, cur),
      seatActions: String(Math.ceil(Math.round(p.team.seatPriceDh * 100) / Math.round(p.actionPriceDh * 100))),
    } : {}),
  };
}

/** Every string of `content` with its {tokens} replaced. An unknown token stays as it is, so a test catches it. */
export function fillPrices(content, tokens) {
  if (typeof content === 'string') return content.replace(/\{(\w+)\}/g, (m, k) => (k in tokens ? tokens[k] : m));
  if (Array.isArray(content)) return content.map((x) => fillPrices(x, tokens));
  if (content && typeof content === 'object') return Object.fromEntries(Object.entries(content).map(([k, v]) => [k, fillPrices(v, tokens)]));
  return content;
}

/**
 * Calculator (pure): monthly cost for a merchant. own site → Essentiel; Sellio store → the two Site plans side
 * by side (commission on the products of each store order, or the flat fee), plus AI confirmations and actions.
 */
export function monthlyCost(p, { ownSite, storeOrders = 0, basket = 0, aiConfirmed = 0, pushes = 0 }) {
  const r2 = (x) => Math.round(x * 100) / 100;
  const ai = r2(aiConfirmed * p.aiConfirmationPriceDh);
  const actions = r2(pushes * p.actionCosts.carrier_push * p.actionPriceDh);
  if (ownSite) {
    const plan = p.plans.essentiel;
    return { plan, commission: 0, ai, actions, total: r2(plan + ai + actions), best: 'essentiel' };
  }
  const commission = r2(storeOrders * basket * p.siteCommissionRate);
  const pctTotal = r2(commission + ai + actions);
  const flatTotal = r2(p.plans.site_flat + ai + actions);
  const best = pctTotal <= flatTotal ? 'site_pct' : 'site_flat';
  return { plan: best === 'site_pct' ? 0 : p.plans.site_flat, commission: best === 'site_pct' ? commission : 0, ai, actions,
    total: best === 'site_pct' ? pctTotal : flatTotal, best, pctTotal, flatTotal, breakEven: Math.round(p.plans.site_flat / p.siteCommissionRate) };
}
