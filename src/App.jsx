import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { JourneyRoute } from './components/JourneyRoute';
import { CursorDot } from './components/CursorDot';
import { HomePage } from './pages/HomePage';
import { Footer } from './components/Footer';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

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
      <JourneyRoute />
      <HomePage />
      <Footer />
    </>
  );
}
