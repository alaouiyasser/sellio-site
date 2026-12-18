import Icon from '../Icon';
import Reveal from '../Reveal';
import SignupLink from '../SignupLink';

/** The three formulas (Essentiel, Site au pourcentage, Site forfait), texts already filled with the prices. */
export default function Plans({ t }) {
  return (
    <div className="plans plans--three">
      {t.items.map((p, i) => (
        <Reveal key={p.key} delay={i * 90} className={`plan ${p.key === 'site_pct' ? 'plan--main' : 'plan--side'}`}>
          <div className="plan__top">
            <h2 className="plan__name">{p.name}</h2>
            <p className="plan__who">{p.who}</p>
          </div>
          <div className="plan__price">
            <strong dir="ltr">{p.price}</strong> <span>{p.per}</span>
          </div>
          {p.offer && <p className="plan__offer"><mark>{p.offer}</mark></p>}
          <ul className="ticks">
            {p.points.map((f) => <li key={f}><Icon name="check" size={16} stroke={3} /> {f}</li>)}
          </ul>
          <SignupLink className={`btn ${p.key === 'site_pct' ? 'btn--primary' : 'btn--outline'} btn--lg plan__cta`}>
            {p.cta} <Icon name="arrowRight" size={18} />
          </SignupLink>
        </Reveal>
      ))}
    </div>
  );
}

/** The two pay-as-you-go options (AI confirmation, actions) and what happens without the AI. */
export function Options({ t }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </Reveal>
        <div className="options">
          {t.items.map((o, i) => (
            <Reveal key={o.name} delay={i * 100} className="bento__card option">
              <span className="icon-badge icon-badge--anim"><Icon name={o.icon} size={22} /></span>
              <h3>{o.name}</h3>
              <div className="option__price"><strong dir="ltr">{o.price}</strong> <span>{o.per}</span></div>
              <p>{o.text}</p>
              <p className="option__note">{o.note}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}><p className="options__manual">{t.manual}</p></Reveal>
      </div>
    </section>
  );
}
