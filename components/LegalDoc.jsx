import PageShell, { PageHead } from './PageShell';
import Reveal from './Reveal';
import { UPDATED } from '@/lib/content/fr-legal';

export default function LegalDoc({ doc }) {
  return (
    <PageShell>
      <PageHead title={doc.title} sub={`Dernière mise à jour : ${UPDATED}`} small />
      <section className="section section--top0">
        <div className="container container--prose">
          <article className="card prose">
            {doc.sections.map((s) => (
              <Reveal as="section" key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              </Reveal>
            ))}
            <p className="prose__sign">Sellio</p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
