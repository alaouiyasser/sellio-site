'use client';
import { useState } from 'react';
import Reveal from '../Reveal';

const FREE = 20;     // free delivered orders, once, at activation (plan Démarrage)
const PRICE = 5;     // DH per delivered order after them

export default function Calculator({ t }) {
  const cur = t.cur || 'DH';
  const [received, setReceived] = useState(80);
  const [delivered, setDelivered] = useState(50);
  const d = Math.min(delivered, received);
  const free = Math.min(FREE, d);
  const paid = Math.max(0, d - FREE);
  const total = paid * PRICE;

  const onReceived = (v) => { setReceived(v); if (delivered > v) setDelivered(v); };

  return (
    <section className="section section--white">
      <div className="container split">
        <Reveal className="split__copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
          <div className="calc__inputs">
            <label className="range">
              <span><b>{t.received}</b><output>{received}</output></span>
              <input type="range" min="1" max="300" value={received} onChange={(e) => onReceived(Number(e.target.value))} />
            </label>
            <label className="range">
              <span><b>{t.delivered}</b><output>{d}</output></span>
              <input type="range" min="0" max={received} value={d} onChange={(e) => setDelivered(Number(e.target.value))} />
            </label>
          </div>
        </Reveal>
        <Reveal delay={120} className="card calc">
          <div className="card__head"><strong>{t.example}</strong><span className="pill">{t.plan}</span></div>
          <div className="calc__row"><span>{t.received}</span><b>{received}</b></div>
          <div className="calc__row"><span>{t.rows.notDelivered} ({received - d})</span><b dir="ltr">0 {cur}</b></div>
          <div className="calc__row"><span>{t.rows.free} ({free})</span><b dir="ltr">0 {cur}</b></div>
          <div className="calc__row"><span>{t.rows.paid.replace('×', `(${paid}) ×`)}</span><b dir="ltr">{total} {cur}</b></div>
          <div className="calc__total"><span>{t.rows.total}</span><b key={total} className="calc__num" dir="ltr">{total} {cur}</b></div>
        </Reveal>
      </div>
    </section>
  );
}
