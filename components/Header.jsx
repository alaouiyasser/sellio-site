'use client';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { SIGNUP_URL, LOGIN_URL } from '@/lib/site';

export default function Header({ t }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const links = [
    { href: '/#fonctionnalites', label: t.features },
    { href: '/#boutique', label: t.store },
    { href: '/tarifs', label: t.pricing },
    { href: '/faq', label: t.faq },
  ];

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__row">
        <a href="/" className="header__logo" aria-label="Sellio, accueil"><Logo size={24} /></a>
        <nav className="header__nav" aria-label="Navigation principale">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="header__actions">
          <a href={LOGIN_URL} className="btn btn--ghost btn--sm">{t.login}</a>
          <a href={SIGNUP_URL} className="btn btn--primary btn--sm">{t.signup}</a>
          <button className="header__burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      <div className="header__mobile">
        {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a href={LOGIN_URL}>{t.login}</a>
        <a href={SIGNUP_URL} className="btn btn--primary">{t.signup}</a>
      </div>
    </header>
  );
}
