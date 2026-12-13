import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from 'framer-motion';
import './MarqueeStrip.css';

const MARQUEE_TEXT =
  'ZERO COMMISSION · BIKE RIDES · PARCELS · KANCHIKACHERLA · ';

export function MarqueeStrip() {
  const shouldReduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const xPercent = useTransform(baseX, (v) => `${v}%`);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const directionRef = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const vel = scrollVelocity.get();
    if (vel < -40) directionRef.current = 1;
    else if (vel > 40) directionRef.current = -1;

    // Base speed + capped velocity boost so it never blurs
    const speedBoost = Math.min(2.2, Math.abs(vel) / 500);
    const moveBy = directionRef.current * (0.032 + speedBoost * 0.04) * delta;

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        <motion.div
          className="marquee-inner"
          style={shouldReduceMotion ? undefined : { x: xPercent }}
        >
          <span className="marquee-text">{MARQUEE_TEXT}</span>
          <span className="marquee-text">{MARQUEE_TEXT}</span>
          <span className="marquee-text">{MARQUEE_TEXT}</span>
          <span className="marquee-text">{MARQUEE_TEXT}</span>
        </motion.div>
      </div>
    </div>
  );
}
