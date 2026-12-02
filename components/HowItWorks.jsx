'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { PLATFORMS } from './Marquee';

function ScreenConnect({ t }) {
  return (
    <div className="screen">
      <p className="screen__title">{t.connectTitle}</p>
      {[...PLATFORMS, { name: t.sellioStore, icon: 'store' }].map((p, i) => (
        <div key={p.name} className="screen__row" style={{ '--i': i }}>
          {p.src ? <img src={p.src} alt="" width="28" height="28" /> : <span className="mini-icon"><Icon name={p.icon} size={16} /></span>}
          <span>{p.name}</span>
          {i === 0 && <em className="pill pill--ok"><Icon name="check" size={12} stroke={3} /> {t.connected}</em>}
        </div>
      ))}
    </div>
  );
}

function ScreenMessage({ chat }) {
  return (
    <div className="screen screen--wa">
      <div className="wa-bubble wa-bubble--in" dir="rtl"><p>{chat.confirmation}</p></div>
      <div className="wa-buttons">{chat.buttons.map((b) => <span key={b} className="wa-btn" dir="rtl">{b}</span>)}</div>
    </div>
  );
}

function ScreenShip({ t }) {
  return (
    <div className="screen">
      <p className="screen__title">{t.shipTitle}</p>
      {t.modes.map((m, i) => (
        <div key={m.name} className={`screen__mode ${i === 0 ? 'is-on' : ''}`} style={{ '--i': i }}>
          <span className="radio" />
          <div><strong>{m.name}</strong><small>{m.text}</small></div>
        </div>
      ))}
      <div className="truck-lane"><Icon name="truck" size={26} className="truck-lane__truck" /></div>
    </div>
  );
}

function ScreenTrack({ chat }) {
  return (
    <div className="screen screen--wa">
      <div className="wa-bubble wa-bubble--in" dir="rtl"><p>{chat.shipped}</p></div>
    </div>
  );
}

export default function HowItWorks({ t, chat }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const screens = [
    <ScreenConnect key="c" t={t} />, <ScreenMessage key="m" chat={chat} />,
    <ScreenShip key="s" t={t} />, <ScreenTrack key="t" chat={chat} />,
  ];

  return (
    <section className="section section--white" id="fonctionnalites">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </Reveal>
        <div className="how">
          <ol className="how__steps">
            {t.steps.map((s, i) => (
              <li
                key={s.title} data-i={i} ref={(el) => (refs.current[i] = el)}
                className={`how__step ${active === i ? 'is-active' : ''} ${active > i ? 'is-done' : ''}`}
              >
                <span className="how__num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="how__mobile-screen">{screens[i]}</div>
                </div>
              </li>
            ))}
          </ol>
          <div className="how__sticky">
            <div className="phone phone--small">
              <div className="phone__notch" />
              {screens.map((sc, i) => (
                <div key={i} className={`how__screen ${active === i ? 'is-active' : ''}`}>{sc}</div>
              ))}
            </div>
            <div className="how__progress"><span style={{ height: `${((active + 1) / 4) * 100}%` }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
