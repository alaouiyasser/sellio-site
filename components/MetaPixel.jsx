import Script from 'next/script';

// Sellio's own Meta Pixel (ads → merchants signing up): PageView on every page of the site.
// Not for browsers driven by a program, and without Meta's automatic button events (autoConfig off): Meta learns from
// the events the sign-up sends for real merchants only (25 Dec 2026).
// Inert without NEXT_PUBLIC_META_PIXEL_ID. Meta sets _fbp / _fbc on .sellioagency.com, so the signup on
// app.sellioagency.com reads the same ids and the API's server events are matched to the ad click.
const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim();

export default function MetaPixel() {
  if (!/^\d{8,20}$/.test(PIXEL_ID)) return null;
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!navigator.webdriver&&!/compatible;|headless/i.test(navigator.userAgent)&&(!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js'),fbq('set','autoConfig',false,'${PIXEL_ID}'),fbq('init','${PIXEL_ID}'),fbq('track','PageView'));`}
      </Script>
    </>
  );
}
