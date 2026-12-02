import Icon from '../Icon';
import Reveal from '../Reveal';
import { SIGNUP_URL } from '@/lib/site';

export default function Plans({ t, soon }) {
  return (
    <div className="plans">
      <Reveal className="plan plan--main">
        <div className="plan__top">
          <span className="pill pill--ok"><span className="dot" /> {t.badge}</span>
          <h2 className="plan__name">{t.name}</h2>
          <p className="plan__who">{t.who}</p>
        </div>
        <div className="plan__price">
          <strong>{t.price}</strong> <span>{t.priceNote}</span>
        </div>
        <p className="plan__offer">
          <mark>{t.offer[0]}</mark>, {t.offer[1]}.
        </p>
        <p className="plan__included">{t.included}</p>
        <ul className="ticks">
          {t.features.map((f) => <li key={f}><Icon name="check" size={16} stroke={3} /> {f}</li>)}
        </ul>
        <ul className="plan__conditions">
          {t.conditions.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <a href={`${SIGNUP_URL}?plan=demarrage`} className="btn btn--primary btn--lg plan__cta">
          {t.cta} <Icon name="arrowRight" size={18} />
        </a>
      </Reveal>
      <div className="plans__soon">
        {soon.plans.map((p, i) => (
          <Reveal key={p} delay={80 + i * 90} className="plan plan--soon" aria-disabled="true">
            <h3 className="plan__name">{p}</h3>
            <span className="pill">{soon.label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
