'use client';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { LOGIN_URL } from '@/lib/site';
import SignupLink from './SignupLink';
import { LOCALES, link } from '@/lib/i18n';

export default function Header({ t, locale = 'fr', path = '' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const links = [
    { href: link(locale, '', '#fonctionnalites'), label: t.features },
    { href: link(locale, '', '#boutique'), label: t.store },
    { href: link(locale, '/tarifs'), label: t.pricing },
    { href: link(locale, '/faq'), label: t.faq },
  ];
  const langs = Object.entries(LOCALES).map(([k, L]) => ({ k, label: L.label, href: link(k, path) }));

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__row">
        <a href={link(locale)} className="header__logo" aria-label="Sellio" dir="ltr"><Logo size={24} /></a>
        <nav className="header__nav" aria-label="Menu">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="header__actions">
          <div className="langs" aria-label="Langue">
            {langs.map((l) => (
              <a key={l.k} href={l.href} lang={LOCALES[l.k].lang} className={l.k === locale ? 'is-on' : ''} aria-current={l.k === locale ? 'true' : undefined}>{l.label}</a>
            ))}
          </div>
          <a href={LOGIN_URL} className="btn btn--ghost btn--sm">{t.login}</a>
          <SignupLink className="btn btn--primary btn--sm">{t.signup}</SignupLink>
          <button className="header__burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      <div className="header__mobile">
        {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a href={LOGIN_URL}>{t.login}</a>
        <div className="langs langs--mobile">
          {langs.map((l) => <a key={l.k} href={l.href} className={l.k === locale ? 'is-on' : ''}>{l.label}</a>)}
        </div>
        <SignupLink className="btn btn--primary">{t.signup}</SignupLink>
      </div>
    </header>
  );
}
