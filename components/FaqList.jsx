'use client';
import { useState } from 'react';
import Icon from './Icon';

export default function FaqList({ groups }) {
  const [g, setG] = useState(0);
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      <div className="tabs tabs--faq" role="tablist">
        {groups.map((x, i) => (
          <button key={x.name} role="tab" aria-selected={g === i} className={g === i ? 'is-on' : ''} onClick={() => { setG(i); setOpen(0); }}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="faq__list" key={g}>
        {groups[g].items.map((it, i) => {
          const on = open === i;
          return (
            <div key={it.q} className={`faq__item ${on ? 'is-open' : ''}`} style={{ '--i': i }}>
              <button className="faq__q" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                <span>{it.q}</span>
                <span className="faq__icon"><Icon name="x" size={16} stroke={2.5} /></span>
              </button>
              <div className="faq__a"><div><p>{it.a}</p></div></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
