import PageShell, { PageHead } from './PageShell';
import Reveal from './Reveal';
import { UPDATED } from '@/lib/content/fr-legal';
import { LEGAL, SUPPORT_PHONE } from '@/lib/legal-identity';

const VALUES = { ...LEGAL, phone: SUPPORT_PHONE };

/** Replaces {field} tokens with the publisher's identity; a missing field shows « À compléter ». */
function fill(text) {
  return text.split(/(\{\w+\})/g).map((part, i) => {
    const m = part.match(/^\{(\w+)\}$/);
    if (!m) return part;
    const v = VALUES[m[1]];
    return v ? <span key={i}>{v}</span> : <mark key={i} className="todo">À compléter</mark>;
  });
}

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
                {s.p.map((p) => <p key={p.slice(0, 40)}>{fill(p)}</p>)}
              </Reveal>
            ))}
            <p className="prose__sign">Sellio</p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
