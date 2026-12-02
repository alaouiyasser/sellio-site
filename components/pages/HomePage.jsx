import { CONTENT } from '@/lib/i18n';
import PageShell from '../PageShell';
import Hero from '../Hero';
import Marquee from '../Marquee';
import Problems from '../Problems';
import HowItWorks from '../HowItWorks';
import Profit from '../Profit';
import Tracking from '../Tracking';
import Paths from '../Paths';
import Features from '../Features';
import Security from '../Security';
import { FinalCta } from '../Footer';

export default function HomePage({ locale = 'fr' }) {
  const t = CONTENT[locale].home;
  return (
    <PageShell locale={locale}>
      <Hero t={t.hero} chat={t.chat} />
      <Marquee t={t.marquee} />
      <Problems t={t.problems} />
      <HowItWorks t={t.how} chat={t.chat} />
      <Profit t={t.profit} />
      <Tracking t={t.tracking} />
      <Paths t={t.paths} />
      <Features t={t.features} />
      <Security t={t.security} />
      <FinalCta t={t.cta} />
    </PageShell>
  );
}
