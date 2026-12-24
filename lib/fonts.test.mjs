// The build must not depend on Google Fonts (see app/fonts.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const app = new URL('../app/', import.meta.url);
const read = (f) => readFileSync(new URL(f, app), 'utf8');

test('no page imports next/font/google', () => {
  for (const f of readdirSync(app, { recursive: true }).filter((x) => /\.(jsx?|tsx?)$/.test(x))) {
    assert.doesNotMatch(read(f), /from ['"]next\/font\/google['"]/, f);
  }
});

test('every font file named in app/fonts.js is in the repo, and none is left over', () => {
  const named = [...read('fonts.js').matchAll(/'\.\/fonts\/([^']+)'/g)].map((m) => m[1]).sort();
  assert.ok(named.length > 0);
  for (const f of named) assert.ok(existsSync(new URL(`fonts/${f}`, app)), f);
  assert.deepEqual(readdirSync(new URL('fonts/', app)).filter((f) => f.endsWith('.woff2')).sort(), named);
});
