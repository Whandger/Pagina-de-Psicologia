import { useEffect, useState } from 'react';
import { NAV_ITEMS, SITE_INFO } from '../data/content';
import { CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from '../components/Icons';
import './Header.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        id="main-header"
        className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
      >
        <div className="container site-header__inner">
          <a
            id="brand-logo-link"
            href="#inicio"
            className="site-header__brand"
            aria-label={`${SITE_INFO.name} — ${SITE_INFO.role} ${SITE_INFO.crp}`}
          >
            <img
              src="/logo.png"
              alt=""
              width={36}
              height={36}
              className="site-header__logo"
              aria-hidden="true"
            />
            <span className="site-header__identity">
              <span className="site-header__name">{SITE_INFO.name}</span>
              <span className="site-header__crp">
                {SITE_INFO.role} · {SITE_INFO.crp}
              </span>
            </span>
          </a>

          <nav className="site-header__nav" aria-label="Navegação principal">
            <ul className="site-header__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="site-header__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              id="header-schedule-cta"
              href="#agendar"
              className="btn btn--primary btn--sm"
            >
              Agendar consulta
            </a>
          </nav>

          <button
            id="mobile-menu-toggle"
            type="button"
            className="site-header__menu-btn"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Menu móvel"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__head">
          <span className="site-header__identity">
            <span className="site-header__name">{SITE_INFO.name}</span>
            <span className="site-header__crp">
              {SITE_INFO.role} · {SITE_INFO.crp}
            </span>
          </span>
          <button
            id="mobile-menu-close"
            type="button"
            className="site-header__menu-btn"
            aria-label="Fechar menu"
            onClick={closeMenu}
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Links do menu móvel">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mobile-drawer__actions">
          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary mobile-drawer__cta"
            onClick={closeMenu}
          >
            <WhatsAppIcon size={18} />
            <span>Agendar pelo WhatsApp</span>
          </a>

          <a
            href={SITE_INFO.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary mobile-drawer__cta"
            onClick={closeMenu}
          >
            <InstagramIcon size={18} />
            <span>{SITE_INFO.instagramHandle}</span>
          </a>
        </div>
      </aside>
    </>
  );
}
