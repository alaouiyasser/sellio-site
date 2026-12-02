import { securite as t } from '@/lib/content/fr-legal';
import { fr } from '@/lib/content/fr';
import PageShell, { PageHead } from '@/components/PageShell';
import Security from '@/components/Security';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';

export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/securite' } };

export default function Securite() {
  return (
    <PageShell>
      <PageHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} small />
      <Security t={{ ...fr.security, more: null }} />
      <section className="section">
        <div className="container">
          <div className="sec-blocks">
            {t.blocks.map((b, i) => (
              <Reveal key={b.title} delay={(i % 2) * 100} className="bento__card">
                <span className="icon-badge icon-badge--anim"><Icon name={b.icon} size={22} /></span>
                <h3>{b.title}</h3>
                <ul className="ticks ticks--small">
                  {b.points.map((p) => <li key={p.slice(0, 40)}><Icon name="check" size={14} stroke={3} /> {p}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
