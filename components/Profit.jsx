'use client';
import Icon from './Icon';
import Reveal from './Reveal';
import { useInView, useCountUp, dh } from './hooks';

function Row({ r, i, start, max, cur }) {
  const v = useCountUp(Math.abs(r.value), start, 1200 + i * 120);
  const width = `${(Math.abs(r.value) / max) * 100}%`;
  const cls = r.kind === 'result' ? 'wf__row--result' : r.kind === 'total' ? 'wf__row--total' : '';
  return (
    <div className={`wf__row ${cls}`} style={{ '--i': i }}>
      <span className="wf__label">{r.label}</span>
      <span className="wf__bar"><span style={{ width: start ? width : 0 }} /></span>
      <span className="wf__value" dir="ltr">{r.value < 0 ? '− ' : ''}{dh(v)} {cur}</span>
    </div>
  );
}

export default function Profit({ t }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const max = Math.max(...t.rows.map((r) => Math.abs(r.value)));
  return (
    <section className="section">
      <div className="container split">
        <Reveal className="split__copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.text}</p>
          <ul className="ticks">
            {t.points.map((p) => <li key={p}><Icon name="check" size={16} stroke={3} /> {p}</li>)}
          </ul>
        </Reveal>
        <div ref={ref} className={`card wf ${inView ? 'is-in' : ''}`}>
          <div className="card__head">
            <strong>{t.product}</strong>
            <span className="pill">{t.demo}</span>
          </div>
          {t.rows.map((r, i) => <Row key={r.label} r={r} i={i} start={inView} max={max} cur={t.cur || 'DH'} />)}
        </div>
      </div>
    </section>
  );
}
