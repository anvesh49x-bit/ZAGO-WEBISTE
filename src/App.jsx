import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { JourneyRoute } from './components/JourneyRoute';
import { CursorDot } from './components/CursorDot';
import { HomePage } from './pages/HomePage';
import { Footer } from './components/Footer';
import { SEO_PAGES } from './data/seoPages';
import { BLOG_POSTS } from './data/blogPosts';

const SeoLandingPage = lazy(() =>
  import('./pages/SeoLandingPage').then((m) => ({ default: m.SeoLandingPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);

const BASE_URL = 'https://www.zagorides.in';
const HOME_TITLE = 'ZAGO Rides – Bike Taxi & Ride Booking in Kanchikacherla';
const HOME_DESC =
  'Book bike taxi rides with ZAGO in Kanchikacherla, Andhra Pradesh. Choose your fare, connect directly with riders and track your ride.';

function normalizePath(p) {
  if (!p || p === '/') return '/';
  return p.endsWith('/') ? p.slice(0, -1) : p;
}

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    if (next === pathname) return;
    window.history.pushState({}, '', next);
    setPathname(next);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let title = HOME_TITLE;
    let desc = HOME_DESC;
    let canonical = `${BASE_URL}/`;

    if (SEO_PAGES[pathname]) {
      title = SEO_PAGES[pathname].title;
      desc = SEO_PAGES[pathname].metaDescription;
      canonical = `${BASE_URL}${pathname}`;
    } else if (pathname === '/blog') {
      title = 'ZAGO Rides Blog – Bike Taxi Guides & Rider Tips';
      desc =
        'Read guides on booking bike taxi rides in Kanchikacherla, fare selection, 4-digit Ride PIN verification, and 0% commission riding with ZAGO Rides.';
      canonical = `${BASE_URL}/blog`;
    } else if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '');
      const post = BLOG_POSTS.find((p) => p.slug === slug);
      if (post) {
        title = post.title;
        desc = post.metaDescription;
        canonical = `${BASE_URL}/blog/${post.slug}`;
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) linkCanonical.setAttribute('href', canonical);
  }, [pathname]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80 });
      if (link.classList.contains('skip-link')) {
        target.focus({ preventScroll: true });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  return (
    <>
      <a href="#top" className="skip-link">
        Skip to content
      </a>
      <motion.div
        className="mobile-scroll-progress"
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2.5px',
          backgroundColor: 'var(--burgundy)',
          transformOrigin: '0% 50%',
          scaleX: scrollYProgress,
          zIndex: 1100,
          pointerEvents: 'none',
        }}
      />
      <CursorDot />
      <SplashScreen />
      <Header />
      {pathname === '/' && <JourneyRoute />}
      {pathname === '/' ? (
        <HomePage />
      ) : pathname.startsWith('/blog') ? (
        <Suspense fallback={<main style={{ minHeight: '75vh' }} />}>
          <BlogPage
            slug={pathname === '/blog' ? null : pathname.replace('/blog/', '')}
            onNavigate={navigate}
          />
        </Suspense>
      ) : SEO_PAGES[pathname] ? (
        <Suspense fallback={<main style={{ minHeight: '75vh' }} />}>
          <SeoLandingPage page={SEO_PAGES[pathname]} onNavigate={navigate} />
        </Suspense>
      ) : (
        <HomePage />
      )}
      <Footer />
    </>
  );
}
