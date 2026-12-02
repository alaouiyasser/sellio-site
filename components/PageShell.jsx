import { fr } from '@/lib/content/fr';
import Header from './Header';
import Footer, { FloatingSupport } from './Footer';

/** Header + footer + support button shared by every page. */
export default function PageShell({ children }) {
  return (
    <>
      <Header t={fr.nav} />
      <main>{children}</main>
      <Footer t={fr.footer} nav={fr.nav} />
      <FloatingSupport label={fr.floating} />
    </>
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
