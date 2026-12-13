import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LINE_1 = ['YOUR', 'RIDE.'];
const LINE_2 = ['YOUR', 'WAY.'];

export function HeroHeadline() {
  const shouldReduceMotion = useReducedMotion();
  const headingRef = useRef(null);
  const letterRefs = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const heading = headingRef.current;
    if (!heading) return;

    const handleMouseMove = (e) => {
      if (rafRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        letterRefs.current.forEach((el) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(clientX - cx, clientY - cy);
          if (dist < 120) {
            const strength = 1 - dist / 120;
            el.style.transform = `translateY(${(-strength * 5).toFixed(2)}px)`;
            el.style.fontWeight = strength > 0.45 ? '800' : '700';
          } else {
            el.style.transform = 'translateY(0px)';
            el.style.fontWeight = '';
          }
        });
      });
    };

    const handleMouseLeave = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      letterRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = 'translateY(0px)';
        el.style.fontWeight = '';
      });
    };

    heading.addEventListener('mousemove', handleMouseMove, { passive: true });
    heading.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      heading.removeEventListener('mousemove', handleMouseMove);
      heading.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldReduceMotion]);

  const renderWords = (words, baseDelay, lineOffset) =>
    words.map((word, wIdx) => (
      <span key={word} className="hero-word-nowrap">
        {word.split('').map((char, cIdx) => {
          const idx = lineOffset + wIdx * 5 + cIdx;
          return (
            <span
              key={`${word}-${idx}`}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              className="hero-letter"
              aria-hidden="true"
            >
              <motion.span
                className="hero-letter-inner"
                initial={shouldReduceMotion ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.55,
                  delay: shouldReduceMotion ? 0 : baseDelay + idx * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            </span>
          );
        })}
        {wIdx < words.length - 1 && (
          <span className="hero-letter-space" aria-hidden="true">
            &nbsp;
          </span>
        )}
      </span>
    ));

  return (
    <h1 ref={headingRef} className="hero-title" aria-label="YOUR RIDE. YOUR WAY.">
      <span className="hero-line-mask">{renderWords(LINE_1, 0, 0)}</span>
      <span className="hero-line-mask">
        <span className="hero-line hero-title-accent">
          {renderWords(LINE_2, 0.14, 10)}
          <motion.span
            className="hero-underline-sweep"
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </span>
      </span>
    </h1>
  );
}
