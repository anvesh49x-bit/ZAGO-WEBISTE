import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import './SeoLandingPage.css';

export function SeoLandingPage({ page, onNavigate }) {
  const handleLink = (e, href) => {
    if (href.startsWith('/') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <main id="top" className="seo-page">
      <div className="container">
        <nav className="seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={(e) => handleLink(e, '/')}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span>{page.breadcrumbLabel}</span>
        </nav>

        <header className="seo-hero">
          <span className="seo-eyebrow">{page.eyebrow}</span>
          <h1 className="seo-h1">{page.h1}</h1>
          <p className="seo-lead">{page.lead}</p>

          {page.ctas && page.ctas.length > 0 && (
            <div className="seo-cta-row">
              {page.ctas.map((cta) =>
                cta.external ? (
                  <a
                    key={cta.label}
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cta.primary ? 'seo-btn-primary' : 'seo-btn-secondary'}
                  >
                    <span>{cta.label}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    key={cta.label}
                    href={cta.href}
                    onClick={(e) => handleLink(e, cta.href)}
                    className={cta.primary ? 'seo-btn-primary' : 'seo-btn-secondary'}
                  >
                    <span>{cta.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )
              )}
            </div>
          )}
        </header>

        <section className="seo-grid" aria-label="Key features">
          {page.sections.map((sec) => (
            <article key={sec.heading} className="seo-card">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </article>
          ))}
        </section>

        {page.faqs && page.faqs.length > 0 && (
          <section className="seo-faq" aria-label="Frequently asked questions">
            <h2 className="seo-section-title">Frequently Asked Questions</h2>
            {page.faqs.map((item) => (
              <div key={item.q} className="seo-faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>
        )}

        {page.relatedLinks && page.relatedLinks.length > 0 && (
          <aside className="seo-related" aria-label="Related pages">
            <h2 className="seo-section-title">Explore More</h2>
            <div className="seo-related-links">
              {page.relatedLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLink(e, link.href)}
                  className="seo-related-link"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
