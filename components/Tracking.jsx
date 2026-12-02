'use client';
import Icon from './Icon';
import Reveal from './Reveal';
import { useInView } from './hooks';

const STATUS_ICONS = ['package', 'check', 'truck', 'checkCheck'];

export default function Tracking({ t }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const maxRet = Math.max(...t.rows.map((r) => r[3]));
  return (
    <section className="section section--white">
      <div className="container split split--reverse">
        <Reveal className="split__copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.text}</p>
        </Reveal>
        <div ref={ref} className={`stack ${inView ? 'is-in' : ''}`}>
          <div className="card pipeline">
            <div className="card__head"><strong>{t.orderLabel}</strong></div>
            <div className="pipeline__line"><span /></div>
            <ol className="pipeline__steps">
              {t.statuses.map((s, i) => (
                <li key={s} style={{ '--i': i }}>
                  <span className="pipeline__dot"><Icon name={STATUS_ICONS[i]} size={15} stroke={2.4} /></span>
                  <small>{s}</small>
                </li>
              ))}
            </ol>
          </div>
          <div className="card carriers">
            <div className="card__head"><strong>{t.tableTitle}</strong><span className="pill">{t.demo}</span></div>
            <table>
              <thead><tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {t.rows.map((r, i) => (
                  <tr key={r[0]} style={{ '--i': i }}>
                    <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td>
                    <td>
                      <span className="mini-bar"><span style={{ width: inView ? `${(r[3] / maxRet) * 100}%` : 0 }} /></span>
                      {String(r[3]).replace('.', ',')} %
                    </td>
                    <td>{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
