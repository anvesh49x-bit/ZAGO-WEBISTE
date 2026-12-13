import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import './CursorDot.css';

export function CursorDot() {
  const shouldReduceMotion = useReducedMotion();
  const dotRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const dot = dotRef.current;
    if (!dot) return;

    let mx = -100;
    let my = -100;
    let hovering = false;

    const update = () => {
      rafRef.current = null;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) scale(${
        hovering ? 2.1 : 1
      })`;
      dot.style.opacity = '1';
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target;
      hovering = Boolean(target?.closest?.('a, button'));
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(update);
      }
    };

    const onLeave = () => {
      dot.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
