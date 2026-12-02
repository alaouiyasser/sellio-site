import Logo from './Logo';
import Icon from './Icon';
import { SIGNUP_URL, SUPPORT_WA } from '@/lib/site';

export function FinalCta({ t }) {
  return (
    <section className="final">
      <div className="container final__box">
        <span className="final__glow" aria-hidden="true" />
        <h2>{t.title}</h2>
        <p>{t.sub}</p>
        <div className="hero__ctas hero__ctas--center">
          <a href={SIGNUP_URL} className="btn btn--yellow btn--lg">{t.main} <Icon name="arrowRight" size={18} /></a>
          <a href={SUPPORT_WA} className="btn btn--outline-light btn--lg" target="_blank" rel="noopener noreferrer">
            <Icon name="message" size={18} /> {t.support}
          </a>
        </div>
      </div>
    </section>
  );
}

export function FloatingSupport({ label }) {
  return (
    <a href={SUPPORT_WA} className="float-wa" target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon name="message" size={24} />
      <span>{label}</span>
    </a>
  );
}

export default function Footer({ t, nav }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light size={24} />
          <p>{t.tagline}</p>
        </div>
        <div>
          <h4>{t.product}</h4>
          <a href="/#fonctionnalites">{nav.features}</a>
          <a href="/#boutique">{nav.store}</a>
          <a href="/tarifs">{nav.pricing}</a>
        </div>
        <div>
          <h4>{t.help}</h4>
          <a href="/faq">{nav.faq}</a>
          <a href={SUPPORT_WA} target="_blank" rel="noopener noreferrer">{t.contact}</a>
          <a href={SIGNUP_URL}>{nav.signup}</a>
        </div>
        <div>
          <h4>{t.legal}</h4>
          <a href="/securite">{t.security}</a>
          <a href="/cgu">{t.terms}</a>
          <a href="/confidentialite">{t.privacy}</a>
        </div>
      </div>
      <div className="container footer__bottom">© {new Date().getFullYear()} {t.rights}</div>
    </footer>
  );
}
