import { faq as t } from '@/lib/content/fr-faq';
import PageShell, { PageHead } from '@/components/PageShell';
import FaqList from '@/components/FaqList';
import Icon from '@/components/Icon';
import { SUPPORT_WA } from '@/lib/site';

export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/faq' } };

// FAQPage structured data, from the same texts as the page.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: t.groups.flatMap((g) => g.items.map((it) => ({
    '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a },
  }))),
};

export default function Faq() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} small />
      <section className="section section--top0">
        <div className="container container--narrow">
          <FaqList groups={t.groups} />
          <div className="card faq__more">
            <div>
              <h3>{t.more.title}</h3>
              <p>{t.more.text}</p>
            </div>
            <a href={SUPPORT_WA} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <Icon name="message" size={18} /> {t.more.cta}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
