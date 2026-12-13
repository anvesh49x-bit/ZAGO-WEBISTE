import React, { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { Bike } from 'lucide-react';
import './JourneyRoute.css';

const SECTIONS = [
  { id: 'about', label: '01' },
  { id: 'services', label: '02' },
  { id: 'riders', label: '03' },
  { id: 'download', label: '04' },
  { id: 'faq', label: '05' },
  { id: 'contact', label: '06' },
];

export function JourneyRoute() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const scrollVelocity = useVelocity(scrollYProgress);
  const bikeTilt = useTransform(scrollVelocity, [-1.5, 0, 1.5], [-14, 0, 14]);
  const smoothTilt = useSpring(bikeTilt, { stiffness: 220, damping: 24 });
  const bikeTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const idx = Math.min(
        SECTIONS.length - 1,
        Math.max(0, Math.floor(v * SECTIONS.length))
      );
      setActiveIdx(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  if (shouldReduceMotion) return null;

  return (
    <aside className="journey-route" aria-hidden="true">
      <div className="journey-rail">
        <svg
          viewBox="0 0 24 400"
          preserveAspectRatio="none"
          className="journey-svg"
          fill="none"
        >
          <path
            d="M12 0 C 18 65, 6 135, 12 200 C 18 265, 6 335, 12 400"
            stroke="var(--border-hairline)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M12 0 C 18 65, 6 135, 12 200 C 18 265, 6 335, 12 400"
            stroke="var(--burgundy)"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        <div className="journey-nodes">
          {SECTIONS.map((sec, idx) => {
            const isLit = idx <= activeIdx;
            return (
              <div
                key={sec.id}
                className={`journey-node ${isLit ? 'is-lit' : ''}`}
              >
                <span className="journey-node-dot" />
                <span className="journey-node-num">{sec.label}</span>
              </div>
            );
          })}
        </div>

        <motion.div
          className="journey-bike"
          style={{
            top: bikeTop,
            rotate: smoothTilt,
          }}
        >
          <Bike size={14} strokeWidth={2} />
        </motion.div>
      </div>
    </aside>
  );
}
