import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ZagoLogo } from './ZagoLogo';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Food', href: '#food' },
  { label: 'Drive with ZAGO', href: '#riders' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const home = window.location.pathname === '/' ? '' : '/';
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (!menuOpen && currentY > 120 && currentY > lastScrollY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const ids = ['top', 'services', 'food', 'riders', 'faq', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${
        hidden && !menuOpen ? 'is-hidden' : ''
      }`}
    >
      <div className="container header-inner">
        <a href="/" className="header-logo" aria-label="ZAGO Home">
          <ZagoLogo size="md" />
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = !home && `#${activeSection}` === item.href;
            return (
              <a
                key={item.label}
                href={home + item.href}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a href={home + "#download"} className="btn-header">
            Get the App
          </a>
          <button
            ref={toggleBtnRef}
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="mobile-nav">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={home + item.href}
                className="mobile-nav-link"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <a
              href={home + "#download"}
              className="mobile-nav-cta"
              onClick={handleNavClick}
            >
              Get the App
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
