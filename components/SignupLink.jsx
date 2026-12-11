'use client';
// Link to the signup quiz (app.sellioagency.com/demarrer) that carries the ad attribution of the visit:
// utm_* and fbclid of the landing URL, kept for the visit (sessionStorage) while the visitor browses the site.
// Without them it is a plain link (also before hydration).
import { useEffect, useState } from 'react';
import { SIGNUP_URL } from '@/lib/site';

const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
const STORE = 'sellio_attribution';

export function attributionQuery(search, stored) {
  const q = new URLSearchParams(search);
  const fromUrl = new URLSearchParams();
  for (const k of KEYS) { const v = (q.get(k) || '').trim(); if (v) fromUrl.set(k, v.slice(0, k === 'fbclid' ? 500 : 200)); }
  return fromUrl.toString() || stored || '';
}

export default function SignupLink({ href = SIGNUP_URL, children, ...props }) {
  const [url, setUrl] = useState(href);
  useEffect(() => {
    let stored = '';
    try { stored = sessionStorage.getItem(STORE) || ''; } catch {}
    const qs = attributionQuery(window.location.search, stored);
    if (!qs) return;
    try { sessionStorage.setItem(STORE, qs); } catch {}
    setUrl(`${href}${href.includes('?') ? '&' : '?'}${qs}`);
  }, [href]);
  return <a href={url} {...props}>{children}</a>;
}
