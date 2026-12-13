import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bike } from 'lucide-react';
import './HeroMap.css';

const NEUTRAL_PINS = [
  { id: 'p1', cx: 118, cy: 148, delay: 0.25, label: 'Pickup' },
  { id: 'p2', cx: 196, cy: 112, delay: 0.4, label: 'En route' },
  { id: 'p3', cx: 262, cy: 176, delay: 0.55, label: 'Drop' },
  { id: 'p4', cx: 164, cy: 232, delay: 0.7, label: 'Zone' },
];

export function HeroMap() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hoveredPin, setHoveredPin] = useState(null);
  const isTouch =
    typeof window !== 'undefined' &&
    !window.matchMedia('(pointer: fine)').matches;

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setParallax({
        x: Math.max(-12, Math.min(12, relX * 12)),
        y: Math.max(-12, Math.min(12, relY * 12)),
      });
    };

    const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

    const el = containerRef.current;
    el?.addEventListener('mousemove', handleMouseMove, { passive: true });
    el?.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el?.removeEventListener('mousemove', handleMouseMove);
      el?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div ref={containerRef} className="hero-map-frame">
      {/* <!-- REAL RIDER PHOTO SLOT -->
      <img
        src="/hero-rider.webp"
        alt="ZAGO rider in Kanchikacherla on a commuter motorcycle"
        width="640"
        height="480"
        className="hero-image"
        loading="lazy"
      />
      */}

      <div
        className="hero-map-layer"
        style={
          shouldReduceMotion
            ? undefined
            : {
                transform: `translate3d(${parallax.x * 0.5}px, ${parallax.y * 0.5}px, 0)`,
              }
        }
      >
        <svg
          viewBox="0 0 420 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hero-map-svg"
          role="img"
          aria-label="Schematic service map of Kanchikacherla with active bike route, and Vijayawada and more cities coming soon"
        >
          {/* Kanchikacherla schematic zone */}
          <rect
            x="24"
            y="24"
            width="284"
            height="276"
            rx="4"
            fill="var(--bg-cream)"
            stroke="var(--border-hairline)"
            strokeWidth="1.25"
          />

          {/* Abstract hand-drawn road lines inside Kanchikacherla */}
          <path
            d="M42 96 Q 130 82, 290 108"
            stroke="var(--border-hairline)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M46 198 Q 165 212, 292 184"
            stroke="var(--border-hairline)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M148 42 Q 156 160, 140 282"
            stroke="var(--border-hairline)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M236 44 Q 222 172, 248 280"
            stroke="var(--border-hairline)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Active zone label */}
          <text
            x="40"
            y="52"
            fill="var(--burgundy)"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.14em"
            fontFamily="var(--font-display)"
          >
            KANCHIKACHERLA · LIVE
          </text>

          {/* Curved active route that draws itself */}
          <motion.path
            d="M118 148 C 145 102, 172 104, 196 112 C 232 124, 246 146, 262 176 C 244 218, 196 238, 164 232"
            stroke="var(--burgundy)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          {/* Neutral pins (pulse once on reveal, lift & label on hover) */}
          {NEUTRAL_PINS.map((pin) => {
            const isHovered = hoveredPin === pin.id;
            const showLabel = isTouch || isHovered;
            return (
              <g
                key={pin.id}
                style={{ cursor: isTouch ? 'default' : 'pointer' }}
                onMouseEnter={() => !isTouch && setHoveredPin(pin.id)}
                onMouseLeave={() => !isTouch && setHoveredPin(null)}
              >
                {!shouldReduceMotion && (
                  <motion.circle
                    cx={pin.cx}
                    cy={pin.cy}
                    r="12"
                    stroke="var(--burgundy)"
                    strokeWidth="1.25"
                    fill="none"
                    initial={{ scale: 0.4, opacity: 0.75 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: pin.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                )}
                <motion.circle
                  cx={pin.cx}
                  cy={pin.cy}
                  r="5"
                  fill="var(--bg-cream)"
                  stroke="var(--burgundy)"
                  strokeWidth="2.25"
                  initial={shouldReduceMotion ? { scale: 1 } : { scale: 0 }}
                  animate={{
                    scale: 1,
                    y: isHovered && !shouldReduceMotion ? -3 : 0,
                  }}
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : pin.delay,
                  }}
                />
                {showLabel && (
                  <text
                    x={pin.cx}
                    y={pin.cy - 11}
                    textAnchor="middle"
                    fill="var(--burgundy)"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-display)"
                  >
                    {pin.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Dotted inactive line to Vijayawada & More cities */}
          <path
            d="M286 154 C 318 146, 336 128, 356 112"
            stroke="var(--text-secondary)"
            strokeWidth="1.25"
            strokeDasharray="4 5"
            opacity="0.48"
          />
          <path
            d="M286 172 C 322 184, 342 204, 362 224"
            stroke="var(--text-secondary)"
            strokeWidth="1.25"
            strokeDasharray="4 5"
            opacity="0.48"
          />

          {/* Vijayawada (Coming soon) */}
          <g opacity="0.52">
            <circle
              cx="360"
              cy="108"
              r="4.5"
              fill="var(--bg-cream-alt)"
              stroke="var(--text-secondary)"
              strokeWidth="1.5"
            />
            <text
              x="360"
              y="92"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-display)"
            >
              Vijayawada
            </text>
            <text
              x="360"
              y="124"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="8"
              letterSpacing="0.06em"
            >
              COMING SOON
            </text>
          </g>

          {/* More cities (Coming soon) */}
          <g opacity="0.52">
            <circle
              cx="364"
              cy="228"
              r="4.5"
              fill="var(--bg-cream-alt)"
              stroke="var(--text-secondary)"
              strokeWidth="1.5"
            />
            <text
              x="364"
              y="212"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-display)"
            >
              More cities
            </text>
            <text
              x="364"
              y="244"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="8"
              letterSpacing="0.06em"
            >
              COMING SOON
            </text>
          </g>
        </svg>

        {/* Bike icon drives its route once on load */}
        <motion.div
          className="hero-map-bike"
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  left: ['28%', '46%', '62%', '39%'],
                  top: ['43%', '33%', '52%', '68%'],
                }
          }
          transition={{
            duration: 2.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Bike size={15} strokeWidth={2} />
        </motion.div>
      </div>

      {/* Floating chip */}
      <div
        className="hero-map-chip"
        style={
          shouldReduceMotion
            ? undefined
            : {
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              }
        }
      >
        <span className="hero-map-chip-dot" aria-hidden="true" />
        <span>0% commission. Always.</span>
      </div>
    </div>
  );
}
