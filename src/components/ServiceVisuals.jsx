import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function BikeRideIllustration() {
  const shouldReduceMotion = useReducedMotion();
  const drawProps = shouldReduceMotion
    ? {}
    : {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="service-svg"
      role="img"
      aria-label="Minimal illustration of a rider on a bike along a curved route"
    >
      {/* Curved route */}
      <motion.path
        d="M32 178 C 92 178, 128 142, 188 144 C 236 146, 266 124, 288 106"
        stroke="var(--border-burgundy)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 5"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Amber destination dot */}
      <circle cx="288" cy="106" r="5" fill="#E8A33D" />

      {/* Rear & front wheels */}
      <motion.circle
        cx="118"
        cy="134"
        r="20"
        stroke="var(--burgundy)"
        strokeWidth="2"
        {...drawProps}
      />
      <motion.circle
        cx="198"
        cy="134"
        r="20"
        stroke="var(--burgundy)"
        strokeWidth="2"
        {...drawProps}
      />

      {/* Bike frame */}
      <motion.path
        d="M118 134 L148 98 L184 98 L198 134 M148 98 L158 134 L118 134 M184 98 L176 80 L190 80"
        stroke="var(--burgundy)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...drawProps}
      />

      {/* Rider */}
      <motion.circle
        cx="154"
        cy="62"
        r="9"
        stroke="var(--burgundy)"
        strokeWidth="2"
        {...drawProps}
      />
      <motion.path
        d="M150 72 L144 98 M150 78 L174 86"
        stroke="var(--burgundy)"
        strokeWidth="2"
        strokeLinecap="round"
        {...drawProps}
      />
    </svg>
  );
}

export function ParcelDeliveryIllustration() {
  const shouldReduceMotion = useReducedMotion();
  const drawProps = shouldReduceMotion
    ? {}
    : {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="service-svg"
      role="img"
      aria-label="Minimal illustration of a parcel box on a bike rack with tracking dot"
    >
      {/* Ground line */}
      <motion.path
        d="M44 174 L276 174"
        stroke="var(--border-hairline)"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...drawProps}
      />

      {/* Bike rack */}
      <motion.path
        d="M96 142 L224 142 M116 142 L106 174 M204 142 L214 174"
        stroke="var(--burgundy)"
        strokeWidth="2"
        strokeLinecap="round"
        {...drawProps}
      />

      {/* Parcel box */}
      <motion.rect
        x="114"
        y="74"
        width="92"
        height="68"
        rx="4"
        stroke="var(--burgundy)"
        strokeWidth="2"
        fill="var(--bg-cream)"
        {...drawProps}
      />
      <motion.path
        d="M150 74 L150 98 L170 98 L170 74"
        stroke="var(--burgundy)"
        strokeWidth="2"
        strokeLinejoin="round"
        {...drawProps}
      />

      {/* Tracking dot (amber) */}
      <circle cx="222" cy="64" r="6" fill="#E8A33D" />
      <motion.circle
        cx="222"
        cy="64"
        r="12"
        stroke="#E8A33D"
        strokeWidth="1.25"
        initial={shouldReduceMotion ? { opacity: 0.4 } : { scale: 0.6, opacity: 0.8 }}
        animate={shouldReduceMotion ? { opacity: 0.4 } : { scale: 1.35, opacity: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
