import Logo from './Logo';
import Icon from './Icon';
import { SUPPORT_WA } from '@/lib/site';
import SignupLink from './SignupLink';
import { link } from '@/lib/i18n';

export function FinalCta({ t }) {
  return (
    <section className="final">
      <div className="container final__box">
        <span className="final__glow" aria-hidden="true" />
        <h2>{t.title}</h2>
        <p>{t.sub}</p>
        <div className="hero__ctas hero__ctas--center">
          <SignupLink className="btn btn--yellow btn--lg">{t.main} <Icon name="arrowRight" size={18} /></SignupLink>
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

export default function Footer({ t, nav, locale = 'fr' }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <span dir="ltr"><Logo light size={24} /></span>
          <p>{t.tagline}</p>
        </div>
        <div>
          <h4>{t.product}</h4>
          <a href={link(locale, '', '#fonctionnalites')}>{nav.features}</a>
          <a href={link(locale, '', '#boutique')}>{nav.store}</a>
          <a href={link(locale, '/tarifs')}>{nav.pricing}</a>
        </div>
        <div>
          <h4>{t.help}</h4>
          <a href={link(locale, '/faq')}>{nav.faq}</a>
          <a href={SUPPORT_WA} target="_blank" rel="noopener noreferrer">{t.contact}</a>
          <SignupLink>{nav.signup}</SignupLink>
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
