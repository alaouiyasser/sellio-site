import ChatDemo from './ChatDemo';
import Icon from './Icon';
import { SIGNUP_URL } from '@/lib/site';

const CHIP_ICONS = ['mic', 'clock', 'truck'];

export default function Hero({ t, chat }) {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--1" /><span className="blob blob--2" /><span className="grid-dots" />
      </div>
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow eyebrow--pill load-in" style={{ '--d': '0ms' }}>
            <Icon name="message" size={15} /> {t.eyebrow}
          </span>
          <h1 className="load-in" style={{ '--d': '80ms' }}>
            {t.titleA} <span className="hero__accent">{t.titleB}</span>
          </h1>
          <p className="hero__sub load-in" style={{ '--d': '160ms' }}>{t.sub}</p>
          <div className="hero__ctas load-in" style={{ '--d': '240ms' }}>
            <a href={SIGNUP_URL} className="btn btn--primary btn--lg">
              {t.ctaMain} <Icon name="arrowRight" size={18} />
            </a>
            <a href="#demo" className="btn btn--outline btn--lg">
              <Icon name="play" size={16} /> {t.ctaDemo}
            </a>
          </div>
          <ul className="hero__chips load-in" style={{ '--d': '320ms' }}>
            {t.chips.map((c, i) => (
              <li key={c}><Icon name={CHIP_ICONS[i]} size={16} /> {c}</li>
            ))}
          </ul>
        </div>
        <div className="hero__visual load-in" style={{ '--d': '200ms' }}>
          <ChatDemo t={chat} />
        </div>
      </div>
    </section>
  );
}
