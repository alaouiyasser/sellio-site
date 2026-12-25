// The site describes what Sellio really does when a customer does not answer (25 Dec 2026): with modular billing on,
// nothing is cancelled automatically. After the 2 h reminder, 24 h after the message the order goes to « Injoignable »
// (sellio/apps/api/src/workers/reminder.worker.ts, AUTO_CANCEL → moveToUnreachable) and the merchant calls.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
const FILES = ['./content/fr.js', './content/fr-faq.js', './content/ar.js', './content/ma.js', './content/fr-tarifs.js']

test('no page promises an automatic cancellation of unanswered orders', () => {
  for (const f of FILES) {
    const s = read(f)
    assert.doesNotMatch(s, /annul[ée]e? automatiquement|annulation 24|يُلغى تلقائ|إلغاء بعد 24|كتتلغى أوتوماتيكيا|annulation 24 ساعة/, f)
  }
  for (const f of ['./content/fr.js', './content/fr-faq.js']) assert.match(read(f), /« Injoignable »/, f)
  assert.match(read('./content/ar.js'), /« لا يجيب »/)
  assert.match(read('./content/ma.js'), /« Injoignable »/)
})
