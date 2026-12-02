import { CONTENT, LOCALES } from '@/lib/i18n';
import Header from './Header';
import Footer, { FloatingSupport } from './Footer';

/** Header + footer + support button shared by every page, in the page's language and direction. */
export default function PageShell({ locale = 'fr', path = '', children }) {
  const h = CONTENT[locale].home;
  const L = LOCALES[locale];
  return (
    <div lang={L.lang} dir={L.dir} className={`site site--${L.dir}`}>
      <Header t={h.nav} locale={locale} path={path} />
      <main>{children}</main>
      <Footer t={h.footer} nav={h.nav} locale={locale} />
      <FloatingSupport label={h.floating} />
    </div>
  );
}

export function PageHead({ eyebrow, title, sub, small }) {
  return (
    <section className={`hero hero--page ${small ? 'hero--small' : ''}`}>
      <div className="hero__bg" aria-hidden="true"><span className="blob blob--1" /><span className="grid-dots" /></div>
      <div className="container">
        <div className="section__head">
          {eyebrow && <span className="eyebrow load-in">{eyebrow}</span>}
          <h1 className="load-in" style={{ '--d': '80ms' }}>{title}</h1>
          {sub && <p className="load-in" style={{ '--d': '160ms' }}>{sub}</p>}
        </div>
      </div>
    </section>
  );
}
