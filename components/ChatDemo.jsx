'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { useReducedMotion } from './hooks';

// Plays the real Sellio WhatsApp sequence in a loop:
// confirmation template -> customer taps « تأكيد الطلبية » -> confirmed message + tracking link.
const STEPS = [
  { at: 400, s: 1 },   // typing
  { at: 1600, s: 2 },  // confirmation message
  { at: 3800, s: 3 },  // button pressed
  { at: 4300, s: 4 },  // customer reply
  { at: 5000, s: 5 },  // typing
  { at: 6100, s: 6 },  // confirmed message
  { at: 6900, s: 7 },  // status card
];
const LOOP = 12500;

function Bubble({ text, side = 'in', children }) {
  return (
    <div className={`wa-bubble wa-bubble--${side}`} dir="rtl">
      <p>{text}</p>
      {children}
      <span className="wa-bubble__time" dir="ltr">
        10:42 {side === 'out' && <Icon name="checkCheck" size={14} className="wa-ticks" />}
      </span>
    </div>
  );
}

export default function ChatDemo({ t }) {
  const reduced = useReducedMotion();
  const [s, setS] = useState(0);

  useEffect(() => {
    if (reduced) { setS(7); return; }
    let timers = [];
    const run = () => {
      setS(0);
      timers = STEPS.map(({ at, s: v }) => setTimeout(() => setS(v), at));
      timers.push(setTimeout(run, LOOP));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  return (
    <div className="phone" aria-label="Exemple de conversation WhatsApp envoyée par Sellio">
      <div className="phone__notch" />
      <div className="wa">
        <div className="wa__top">
          <span className="wa__avatar"><Icon name="store" size={16} /></span>
          <div>
            <strong>{t.header}</strong>
            <small>{t.headerSub}</small>
          </div>
        </div>
        <div className="wa__body">
          {s === 1 && <div className="wa-typing"><span /><span /><span /></div>}
          {s >= 2 && (
            <div className="pop">
              <Bubble text={t.confirmation} />
              <div className="wa-buttons">
                {t.buttons.map((b, i) => (
                  <span key={b} className={`wa-btn ${i === 0 && s === 3 ? 'wa-btn--pressed' : ''}`} dir="rtl">{b}</span>
                ))}
              </div>
            </div>
          )}
          {s >= 4 && <div className="pop"><Bubble side="out" text={t.buttons[0]} /></div>}
          {s === 5 && <div className="wa-typing"><span /><span /><span /></div>}
          {s >= 6 && <div className="pop"><Bubble text={t.confirmed} /></div>}
        </div>
      </div>
      <div className={`status-card ${s >= 7 ? 'status-card--in' : ''}`}>
        <span className="status-card__icon"><Icon name="check" size={18} stroke={3} /></span>
        <div>
          <strong>{t.status}</strong>
          <small>{t.statusSub}</small>
        </div>
      </div>
    </div>
  );
}
