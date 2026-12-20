// Pricing of the modular billing on the site: API answer read or refused (then the fallback file), prices
// formatted, every {token} of the Tarifs and FAQ texts filled in fr / ma / ar, calculator math, nothing left
// of the old billing. Run: node --test lib/   (CI: Site checks).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import * as P from './pricing.js';

// The content files import each other without « .js » (Next resolves them): add it for Node.
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  try { return await next(spec, ctx); } catch (e) {
    if (spec.startsWith('.') && !spec.endsWith('.js') && !spec.endsWith('.json')) return next(spec + '.js', ctx);
    throw e;
  }
}`));

const fallback = JSON.parse(readFileSync(new URL('./content/prices.json', import.meta.url), 'utf8'));
const prices = P.readPrices(fallback, fallback.siteWelcomeOrders);

test('API answer: used when complete, refused (whole fallback) when a price is missing or wrong', () => {
  assert.ok(prices);
  assert.equal(prices.siteWelcomeOrders, 10);
  assert.equal(P.readPrices({ ...fallback, aiConfirmationPriceDh: undefined }, 10), null);
  assert.equal(P.readPrices({ ...fallback, siteCommissionRate: 5 }, 10), null);
  assert.equal(P.readPrices({ ...fallback, actionPriceDh: 0 }, 10), null);
  assert.equal(P.readPrices(null, 10), null);
  const api = { ...fallback, plans: { essentiel: 60, site_flat: 199, site_pct_rate: 0.006 }, siteCommissionRate: 0.006 };
  assert.equal(P.readPrices(api, 10).plans.essentiel, 60);
});

test('fallback file = launch values of billing_settings (founder decisions, Dec 2026)', () => {
  assert.deepEqual([fallback.plans.essentiel, fallback.plans.site_flat, fallback.siteCommissionRate], [50, 189, 0.005]);
  assert.deepEqual([fallback.aiConfirmationPriceDh, fallback.actionPriceDh, fallback.actionCosts.carrier_push], [2.1, 0.2, 1]);
  assert.deepEqual(fallback.minRecharge, { site_commission: 50, ai_confirmation: 50, actions: 50 });
  assert.equal(fallback.graceDays, 3);
});

test('confirmatrice seats: optional (no card without them), tokens in DH, never in actions', () => {
  assert.deepEqual(prices.team, { freeSeats: 1, seatPriceDh: 99 });
  const t = P.priceTokens(prices);
  assert.deepEqual([t.teamFree, t.seatPrice, t.seatActions], ['1', '99 DH', undefined]);
  // The site never says a place is taken from the actions balance (founder, 20 Dec 2026).
  for (const f of ['fr-tarifs', 'ar', 'ma']) {
    const src = readFileSync(new URL(`./content/${f}.js`, import.meta.url), 'utf8');
    const team = src.slice(src.indexOf("key: 'team'"), src.indexOf("key: 'team'") + 700);
    assert.doesNotMatch(team, /seatActions|solde actions|رصيد العمليات/);
  }
  assert.equal(P.readTeam(null), null);
  assert.equal(P.readTeam({ freeSeats: 1.5, seatPriceDh: 99 }), null);
  assert.equal(P.readTeam({ freeSeats: 1, seatPriceDh: -1 }), null);
  assert.deepEqual(P.readTeam({ freeSeats: 0, seatPriceDh: 0 }), { freeSeats: 0, seatPriceDh: 0 });
  // The API before its SQL serves team: null — every other price still read, the card left out.
  const noTeam = P.readPrices({ ...fallback, team: null }, 10);
  assert.ok(noTeam);
  assert.equal(noTeam.team, null);
  assert.equal(P.priceTokens(noTeam).seatPrice, undefined);
  const page = readFileSync(new URL('../components/pages/TarifsPage.jsx', import.meta.url), 'utf8');
  assert.match(page, /prices\.team \? base : \{ \.\.\.base, options: \{ \.\.\.base\.options, items: base\.options\.items\.filter\(\(o\) => o\.key !== 'team'\) \} \}/);
});

test('prices are read again every 5 minutes: no deploy needed after a change in the founder admin', () => {
  const src = readFileSync(new URL('./prices.js', import.meta.url), 'utf8');
  assert.match(src, /next: \{ revalidate: REVALIDATE_S \}/);
  assert.doesNotMatch(src, /force-cache/);
  for (const page of ['tarifs', 'ar/tarifs', 'ma/tarifs', 'faq', 'ar/faq', 'ma/faq']) {
    assert.match(readFileSync(new URL(`../app/${page}/page.jsx`, import.meta.url), 'utf8'), /export const revalidate = 300;/, page);
  }
});

test('prices as the texts show them', () => {
  const t = P.priceTokens(prices);
  assert.deepEqual(
    [t.essentiel, t.siteFlat, t.rate, t.ai, t.action, t.minActions, t.minActionsCount, t.pushCost, t.grace, t.welcome, t.breakEven],
    ['50 DH', '189 DH', '0,5 %', '2,10 DH', '0,20 DH', '50 DH', '250', '1', '3', '10', '37 800 DH'],
  );
  assert.equal(P.priceTokens(prices, 'درهم').essentiel, '50 درهم');
  assert.equal(P.fillPrices({ a: ['x {ai} y {0}'] }, t).a[0], 'x 2,10 DH y {0}');
});

test('calculator: Essentiel with own site; the cheaper Site formula for the Sellio store', () => {
  const own = P.monthlyCost(prices, { ownSite: true, aiConfirmed: 100, pushes: 100 });
  assert.deepEqual([own.best, own.plan, own.ai, own.actions, own.total], ['essentiel', 50, 210, 20, 280]);
  const small = P.monthlyCost(prices, { ownSite: false, storeOrders: 100, basket: 200, aiConfirmed: 0, pushes: 0 });
  assert.deepEqual([small.best, small.commission, small.total, small.flatTotal], ['site_pct', 100, 100, 189]);
  const big = P.monthlyCost(prices, { ownSite: false, storeOrders: 1000, basket: 200, aiConfirmed: 0, pushes: 0 });
  assert.deepEqual([big.best, big.total, big.pctTotal], ['site_flat', 189, 1000]);
  assert.equal(big.breakEven, 37800);
});

const LOCALES = async () => {
  const { tarifs } = await import('./content/fr-tarifs.js');
  const { faq } = await import('./content/fr-faq.js');
  const { ar } = await import('./content/ar.js');
  const { ma } = await import('./content/ma.js');
  return { fr: { tarifs, faq }, ar, ma };
};
const strings = (o) => (typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(strings) : o && typeof o === 'object' ? Object.values(o).flatMap(strings) : []);

test('every {token} of Tarifs and FAQ is filled in fr, ma and ar; the old billing is gone', async () => {
  const all = await LOCALES();
  const tokens = P.priceTokens(prices);
  for (const [loc, c] of Object.entries(all)) {
    for (const part of ['tarifs', 'faq']) {
      const text = strings(P.fillPrices(c[part], tokens)).join('\n');
      const left = [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).filter((k) => k !== '0');
      assert.deepEqual(left, [], `${loc} ${part}`);
      for (const old of ['5 DH', 'Démarrage', 'الانطلاقة', '20 commandes livrées', 'Croissance', 'Sur devis', '100 DH']) assert.ok(!text.includes(old), `${loc} ${part}: ${old}`);
    }
    assert.equal(c.tarifs.plans.items.length, 3, loc);
    assert.deepEqual(c.tarifs.plans.items.map((p) => p.key), ['essentiel', 'site_pct', 'site_flat'], loc);
    assert.deepEqual(c.tarifs.options.items.map((o) => o.key ?? o.icon), ['message', 'truck', 'team'], loc);
    assert.equal(c.tarifs.steps.items.length, 4, loc);
    assert.ok(c.tarifs.notes.refund, loc);
  }
});

test('CGU: prepaid balances not refundable, grace then suspension, commission basis', () => {
  const legal = readFileSync(new URL('./content/fr-legal.js', import.meta.url), 'utf8');
  assert.match(legal, /Les soldes, même non utilisés, ne sont pas remboursables\./);
  assert.match(legal, /délai de grâce indiqué sur la page Tarifs/);
  assert.match(legal, /après coupon et hors frais de livraison/);
  assert.doesNotMatch(legal, /plan Démarrage|20 premières commandes livrées/);
});
