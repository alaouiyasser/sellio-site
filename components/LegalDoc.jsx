import PageShell, { PageHead } from './PageShell';
import Reveal from './Reveal';
import { UPDATED } from '@/lib/content/fr-legal';
import { LEGAL, SUPPORT_PHONE } from '@/lib/legal-identity';

const VALUES = { ...LEGAL, phone: SUPPORT_PHONE };

const tokens = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
/** A paragraph is shown only once every identity field it uses is filled in lib/legal-identity.js. */
const ready = (text) => tokens(text).every((k) => typeof VALUES[k] === 'string' && VALUES[k].trim() !== '');
const fill = (text) => text.replace(/\{(\w+)\}/g, (_, k) => VALUES[k]);

export default function LegalDoc({ doc }) {
  return (
    <PageShell>
      <PageHead title={doc.title} sub={`Dernière mise à jour : ${doc.updated || UPDATED}`} small />
      <section className="section section--top0">
        <div className="container container--prose">
          <article className="card prose">
            {doc.sections.map((s) => {
              const paras = s.p.filter(ready);
              if (!paras.length) return null;
              return (
                <Reveal as="section" key={s.h}>
                  <h2>{s.h}</h2>
                  {paras.map((p) => <p key={p.slice(0, 40)}>{fill(p)}</p>)}
                </Reveal>
              );
            })}
            <p className="prose__sign">Sellio</p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
