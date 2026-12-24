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
  assert.match(privacy, /updated: '24 décembre 2026'/);
});
