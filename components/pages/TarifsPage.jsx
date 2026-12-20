import { CONTENT } from '@/lib/i18n';
import PageShell from '../PageShell';
import { FinalCta } from '../Footer';
import Reveal from '../Reveal';
import Icon from '../Icon';
import Plans, { Options } from '../pricing/Plans';
import Calculator from '../pricing/Calculator';
import { getPrices, priceTokens, fillPrices } from '@/lib/prices';

/** Prices come from the API (lib/prices.js, read again every 5 minutes) and are put in every text of the page. */
export async function tarifsContent(locale) {
  const prices = await getPrices();
  const base = CONTENT[locale].tarifs;
  // « Confirmatrices » only with the seat prices the API serves (never an invented price).
  const t = prices.team ? base : { ...base, options: { ...base.options, items: base.options.items.filter((o) => o.key !== 'team') } };
  return { prices, t: fillPrices(t, priceTokens(prices, t.calc.cur || 'DH')) };
}

export default async function TarifsPage({ locale = 'fr' }) {
  const { prices, t } = await tarifsContent(locale);
  return (
    <PageShell locale={locale} path="/tarifs">
        <section className="hero hero--page">
          <div className="hero__bg" aria-hidden="true"><span className="blob blob--1" /><span className="grid-dots" /></div>
          <div className="container">
            <div className="section__head">
              <span className="eyebrow load-in">{t.hero.eyebrow}</span>
              <h1 className="load-in" style={{ '--d': '80ms' }}>{t.hero.title}</h1>
              <p className="load-in" style={{ '--d': '160ms' }}>{t.hero.sub}</p>
            </div>
            <Plans t={t.plans} />
          </div>
        </section>

        <Options t={t.options} />

        <Calculator t={t.calc} prices={prices} />

        <section className="section">
          <div className="container">
            <Reveal className="section__head">
              <span className="eyebrow">{t.steps.eyebrow}</span>
              <h2>{t.steps.title}</h2>
            </Reveal>
            <ol className="steps4">
              {t.steps.items.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 110} className="steps4__item">
                  <span className="how__num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--white">
          <div className="container">
            <Reveal className="section__head"><h2>{t.notes.title}</h2></Reveal>
            <div className="notes">
              {t.notes.items.map((n, i) => (
                <Reveal key={n.title} delay={(i % 2) * 100} className="bento__card">
                  <span className="icon-badge icon-badge--anim"><Icon name={n.icon} size={22} /></span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal><p className="notes__refund">{t.notes.refund}</p></Reveal>
          </div>
        </section>

        <FinalCta t={t.cta} />
    </PageShell>
  );
}
