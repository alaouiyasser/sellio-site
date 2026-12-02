'use client';
import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { PLATFORMS } from './Marquee';
import { SIGNUP_URL } from '@/lib/site';

const NICHES = ['Parfums', 'Mode', 'Montres et bijoux', 'Beauté', 'Maison', 'Pièces auto'];

function SiteVisual() {
  return (
    <div className="paths__visual">
      <div className="hub">
        {PLATFORMS.map((p, i) => (
          <div key={p.name} className="hub__node" style={{ '--i': i }}>
            <img src={p.src} alt={p.name} width="34" height="34" />
          </div>
        ))}
        <svg className="hub__lines" viewBox="0 0 300 200" aria-hidden="true">
          <path d="M60 40 C150 40 150 100 240 100" /><path d="M60 100 L240 100" /><path d="M60 160 C150 160 150 100 240 100" />
        </svg>
        <div className="hub__center"><Icon name="settings" size={26} stroke={2.4} /></div>
      </div>
    </div>
  );
}

function StoreVisual() {
  return (
    <div className="paths__visual">
      <div className="browser">
        <div className="browser__bar"><span /><span /><span /></div>
        <div className="browser__body">
          <div className="sk sk--hero"><Icon name="image" size={26} /></div>
          <div className="niches">{NICHES.map((n, i) => <span key={n} style={{ '--i': i }}>{n}</span>)}</div>
          <div className="sk-grid">{[0, 1, 2].map((i) => <div key={i} className="sk sk--card" style={{ '--i': i }} />)}</div>
        </div>
      </div>
    </div>
  );
}

export default function Paths({ t }) {
  const [tab, setTab] = useState(0);
  const block = tab === 0 ? t.withSite : t.noSite;
  return (
    <section className="section" id="boutique">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </Reveal>
        <Reveal className="tabs" delay={80} role="tablist">
          {t.tabs.map((label, i) => (
            <button key={label} role="tab" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}>
              <Icon name={i === 0 ? 'link' : 'store'} size={16} /> {label}
            </button>
          ))}
        </Reveal>
        <div className="card paths" key={tab}>
          <div className="paths__copy">
            <h3>{block.title}</h3>
            <p>{block.text}</p>
            <ul className="ticks">{block.points.map((p) => <li key={p}><Icon name="check" size={16} stroke={3} /> {p}</li>)}</ul>
            <a href={SIGNUP_URL} className="btn btn--primary">{tab === 0 ? 'Connecter mon site' : 'Créer ma boutique'} <Icon name="arrowRight" size={16} /></a>
          </div>
          {tab === 0 ? <SiteVisual /> : <StoreVisual />}
        </div>
      </div>
    </section>
  );
}
