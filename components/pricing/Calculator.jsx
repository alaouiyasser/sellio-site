'use client';
import { useState } from 'react';
import Reveal from '../Reveal';
import { dh, monthlyCost } from '@/lib/pricing';

/**
 * Monthly cost (modular billing): own site → Essentiel; Sellio store → the cheaper Site formula, with the other
 * one shown too. Plus AI confirmations and actions. Prices come from the page (the API at build time).
 */
export default function Calculator({ t, prices }) {
  const cur = t.cur || 'DH';
  const [ownSite, setOwnSite] = useState(false);
  const [storeOrders, setStoreOrders] = useState(300);
  const [basket, setBasket] = useState(200);
  const [aiConfirmed, setAiConfirmed] = useState(150);
  const [pushes, setPushes] = useState(150);
  const c = monthlyCost(prices, { ownSite, storeOrders, basket, aiConfirmed, pushes });
  const money = (n) => dh(Math.round(n * 100) / 100, cur);

  const range = (label, value, set, min, max, step = 1) => (
    <label className="range">
      <span><b>{label}</b><output>{value}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );

  return (
    <section className="section section--white">
      <div className="container split">
        <Reveal className="split__copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
          <div className="seg" role="group">
            <button type="button" aria-pressed={!ownSite} className={`seg__btn ${!ownSite ? 'is-on' : ''}`} onClick={() => setOwnSite(false)}>{t.store}</button>
            <button type="button" aria-pressed={ownSite} className={`seg__btn ${ownSite ? 'is-on' : ''}`} onClick={() => setOwnSite(true)}>{t.ownSite}</button>
          </div>
          <div className="calc__inputs">
            {!ownSite && range(t.storeOrders, storeOrders, setStoreOrders, 0, 3000, 10)}
            {!ownSite && range(t.basket, basket, setBasket, 50, 1000, 10)}
            {range(t.aiConfirmed, aiConfirmed, setAiConfirmed, 0, 3000, 10)}
            {range(t.pushes, pushes, setPushes, 0, 3000, 10)}
          </div>
        </Reveal>
        <Reveal delay={120} className="card calc">
          <div className="card__head"><strong>{t.example}</strong><span className="pill">{ownSite ? t.rows.essentiel : c.best === 'site_pct' ? t.rows.sitePct : t.rows.siteFlat}</span></div>
          {ownSite && <div className="calc__row"><span>{t.rows.essentiel}</span><b dir="ltr">{money(c.plan)}</b></div>}
          {!ownSite && c.best === 'site_pct' && <div className="calc__row"><span>{t.rows.sitePct}</span><b dir="ltr">{money(c.commission)}</b></div>}
          {!ownSite && c.best === 'site_flat' && <div className="calc__row"><span>{t.rows.siteFlat}</span><b dir="ltr">{money(c.plan)}</b></div>}
          <div className="calc__row"><span>{t.rows.ai} ({aiConfirmed})</span><b dir="ltr">{money(c.ai)}</b></div>
          <div className="calc__row"><span>{t.rows.actions} ({pushes})</span><b dir="ltr">{money(c.actions)}</b></div>
          <div className="calc__total"><span>{t.rows.total}</span><b key={c.total} className="calc__num" dir="ltr">{money(c.total)}</b></div>
          {!ownSite && (
            <p className="calc__note">
              {t.best} : <b>{c.best === 'site_pct' ? t.rows.sitePct : t.rows.siteFlat}</b>.{' '}
              {t.other.replace('{0}', money(c.best === 'site_pct' ? c.flatTotal : c.pctTotal))}. {t.welcomeNote}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
