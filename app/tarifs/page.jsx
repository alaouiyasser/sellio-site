import { fr } from '@/lib/content/fr';
import { tarifs as t } from '@/lib/content/fr-tarifs';
import Header from '@/components/Header';
import Footer, { FinalCta, FloatingSupport } from '@/components/Footer';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import VideoBlock from '@/components/VideoBlock';
import Plans from '@/components/pricing/Plans';
import Calculator from '@/components/pricing/Calculator';

export const metadata = {
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: '/tarifs' },
};

export default function Tarifs() {
  return (
    <>
      <Header t={fr.nav} />
      <main>
        <section className="hero hero--page">
          <div className="hero__bg" aria-hidden="true"><span className="blob blob--1" /><span className="grid-dots" /></div>
          <div className="container">
            <div className="section__head">
              <span className="eyebrow load-in">{t.hero.eyebrow}</span>
              <h1 className="load-in" style={{ '--d': '80ms' }}>{t.hero.title}</h1>
              <p className="load-in" style={{ '--d': '160ms' }}>{t.hero.sub}</p>
            </div>
            <Plans t={t.demarrage} soon={t.soon} />
          </div>
        </section>

        <section className="section section--tight">
          <div className="container container--narrow">
            <Reveal className="section__head"><h2>{t.video.title}</h2></Reveal>
            <Reveal delay={100}>
              <VideoBlock src="/videos/sellio-demarrage-web.mp4" poster="/videos/sellio-demarrage-poster.jpg" label={t.video.label} />
            </Reveal>
          </div>
        </section>

        <Calculator t={t.calc} />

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
          </div>
        </section>

        <FinalCta t={t.cta} />
      </main>
      <Footer t={fr.footer} nav={fr.nav} />
      <FloatingSupport label={fr.floating} />
    </>
  );
}
