'use client';
import Icon from './Icon';
import Reveal from './Reveal';
import { useInView } from './hooks';

const FLOW_ICONS = ['message', 'lock', 'settings', 'truck'];

export default function Security({ t }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal className="section__head section__head--light">
          <span className="eyebrow eyebrow--light">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </Reveal>
        <div ref={ref} className={`flow ${inView ? 'is-in' : ''}`} aria-hidden="true">
          {t.flow.map((f, i) => (
            <div key={f} className="flow__item" style={{ '--i': i }}>
              <span className="flow__node"><Icon name={FLOW_ICONS[i]} size={22} /></span>
              <small>{f}</small>
              {i < t.flow.length - 1 && <span className="flow__wire"><span className="flow__packet" /></span>}
            </div>
          ))}
        </div>
        <div className="sec-grid">
          {t.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="sec-card">
              <span className="icon-badge icon-badge--light"><Icon name={s.icon} size={22} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
        {t.more && (
          <div className="sec-more">
            <a href="/securite" className="btn btn--outline-light">{t.more} <Icon name="arrowRight" size={16} /></a>
          </div>
        )}
      </div>
    </section>
  );
}
