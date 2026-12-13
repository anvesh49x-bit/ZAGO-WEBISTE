import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ZagoLogo } from './ZagoLogo';
import './SplashScreen.css';

const SESSION_KEY = 'zago_splash_seen';

export function SplashScreen({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const duration = shouldReduceMotion ? 300 : 1000;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted environments
      }
      setVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [visible, shouldReduceMotion, onComplete]);

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          className="splash-screen"
          role="status"
          aria-label="ZAGO loading"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: shouldReduceMotion ? 0.15 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
        >
          <div className="splash-inner">
            <motion.div
              className="splash-logo-wrap"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ZagoLogo size="lg" />
            </motion.div>

            <motion.div
              className="splash-line"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.35,
                delay: shouldReduceMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            <motion.p
              className="splash-tagline"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.3,
                delay: shouldReduceMotion ? 0 : 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              YOUR RIDE. YOUR WAY.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
