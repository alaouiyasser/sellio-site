import PageShell, { PageHead } from '@/components/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <PageHead title="Page introuvable" sub="Cette page n’existe pas ou a été déplacée." small />
      <section className="section section--top0"><div className="container" style={{ textAlign: 'center' }}>
        <a href="/" className="btn btn--primary btn--lg">Retour à l’accueil</a>
      </div></section>
    </PageShell>
  );
}
