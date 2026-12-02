import { fr as t } from '@/lib/content/fr';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Problems from '@/components/Problems';
import HowItWorks from '@/components/HowItWorks';
import Profit from '@/components/Profit';
import Tracking from '@/components/Tracking';
import Paths from '@/components/Paths';
import Features from '@/components/Features';
import Security from '@/components/Security';
import Footer, { FinalCta, FloatingSupport } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header t={t.nav} />
      <main>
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
      </main>
      <Footer t={t.footer} nav={t.nav} />
      <FloatingSupport label={t.floating} />
    </>
  );
}
