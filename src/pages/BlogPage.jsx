import React from 'react';
import { BLOG_POSTS } from '../data/blogPosts';
import './SeoLandingPage.css';

export function BlogPage({ slug, onNavigate }) {
  const handleLink = (e, href) => {
    if (href.startsWith('/') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  if (slug) {
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (!post) {
      return (
        <main id="top" className="seo-page">
          <div className="container">
            <h1 className="seo-h1">Article Not Found</h1>
            <p className="seo-lead">
              The requested article could not be found on ZAGO Rides.
            </p>
            <a
              href="/blog"
              onClick={(e) => handleLink(e, '/blog')}
              className="seo-btn-primary"
            >
              Back to Blog
            </a>
          </div>
        </main>
      );
    }

    return (
      <main id="top" className="seo-page">
        <div className="container">
          <nav className="seo-breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => handleLink(e, '/')}>
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/blog" onClick={(e) => handleLink(e, '/blog')}>
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span>{post.h1}</span>
          </nav>

          <header className="seo-hero">
            <span className="seo-eyebrow">ZAGO RIDES BLOG</span>
            <h1 className="seo-h1">{post.h1}</h1>
            <p className="blog-meta">
              By {post.author} · Published {post.publishedDate} · Updated{' '}
              {post.updatedDate}
            </p>
            <p className="seo-lead">{post.excerpt}</p>
          </header>

          <article className="blog-article-body">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </section>
            ))}
          </article>

          {post.relatedLinks && post.relatedLinks.length > 0 && (
            <aside className="seo-related" aria-label="Related links">
              <h2 className="seo-section-title">Related Resources</h2>
              <div className="seo-related-links">
                {post.relatedLinks.map((link) => (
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

  return (
    <main id="top" className="seo-page">
      <div className="container">
        <nav className="seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={(e) => handleLink(e, '/')}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span>Blog</span>
        </nav>

        <header className="seo-hero">
          <span className="seo-eyebrow">ZAGO RIDES GUIDES</span>
          <h1 className="seo-h1">ZAGO Rides Blog</h1>
          <p className="seo-lead">
            Guides on booking bike taxi rides in Kanchikacherla, understanding
            fare selection, 4-digit Ride PIN verification, and riding with 0%
            platform commission.
          </p>
        </header>

        <section className="seo-grid" aria-label="Blog articles">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="seo-card">
              <h2>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleLink(e, `/blog/${post.slug}`)}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  {post.h1}
                </a>
              </h2>
              <p style={{ marginBottom: '1rem' }}>{post.excerpt}</p>
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => handleLink(e, `/blog/${post.slug}`)}
                className="seo-related-link"
              >
                Read article
              </a>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
