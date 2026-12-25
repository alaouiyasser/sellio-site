// The privacy page says what Sellio's Meta pixel really does (components/MetaPixel.jsx, /demarrer, « Payant »).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('./content/fr-legal.js', import.meta.url), 'utf8');
const privacy = src.slice(src.indexOf('export const confidentialite'));

test('the old promises that the pixel broke are gone', () => {
  assert.doesNotMatch(privacy, /n’utilise pas de cookies publicitaires|ne les utilise pas pour faire de la publicité|Rien n’est envoyé à Meta/);
});

test('cookies, events, hashed contact details and the way to refuse are named', () => {
  for (const t of ['_fbp', '_fbc', '90 jours', '6 commandes par jour ou plus', 'événement d’achat', 'sous forme hachée', 'Pour refuser ces cookies']) assert.ok(privacy.includes(t), t);
  assert.match(privacy, /updated: '25 décembre 2026'/);
});

test('the check on real visitors is described, and the automatic button events are no longer sent', () => {
  for (const t of ['jamais ce qui est saisi', 'Turnstile Privacy Addendum', 'il ne refuse jamais une inscription', 'et une société de livraison']) assert.ok(privacy.includes(t), t);
  assert.doesNotMatch(privacy, /boutons utilisés/);
});

test('the pixel: loads for a person, sends one page view without automatic events; never for a driven browser', () => {
  const file = readFileSync(new URL('../components/MetaPixel.jsx', import.meta.url), 'utf8');
  const code = /\{`([\s\S]*?)`\}/.exec(file)[1].replaceAll('${PIXEL_ID}', '1234567890');
  const run = (navigator) => {
    const scripts = []; const window = {};
    const document = { createElement: () => ({}), getElementsByTagName: () => [{ parentNode: { insertBefore: (s) => scripts.push(s.src) } }] };
    new Function('window', 'document', 'navigator', `with (window) { ${code} }`)(new Proxy(window, { has: (t, k) => k === 'fbq' }), document, navigator);
    return { scripts, queue: (window.fbq?.queue ?? []).map((a) => [...a]) };
  };
  const phone = run({ webdriver: false, userAgent: 'Mozilla/5.0 (iPhone) Instagram 410.0' });
  assert.deepEqual(phone.scripts, ['https://connect.facebook.net/en_US/fbevents.js']);
  assert.deepEqual(phone.queue, [['set', 'autoConfig', false, '1234567890'], ['init', '1234567890'], ['track', 'PageView']]);
  for (const nav of [{ webdriver: true, userAgent: 'Mozilla/5.0' }, { webdriver: false, userAgent: 'HeadlessChrome/158' }, { webdriver: false, userAgent: 'x (compatible; meta-externalads/1.1)' }]) {
    assert.deepEqual(run(nav), { scripts: [], queue: [] });
  }
});
