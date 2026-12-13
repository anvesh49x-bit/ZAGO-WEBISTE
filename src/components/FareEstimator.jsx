import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import './FareEstimator.css';

export function FareEstimator() {
  const shouldReduceMotion = useReducedMotion();
  const [mode, setMode] = useState('bike');
  const [km, setKm] = useState(5);

  const fare = mode === 'bike' ? Math.max(20, 7 * km) : Math.max(20, 10 + 7 * km);

  return (
    <div className="fare-estimator">
      <div className="fare-estimator-top">
        <div>
          <span className="fare-estimator-label">ESTIMATED SUGGESTED FARE</span>
          <p className="fare-estimator-note">
            Final fare is shown in the app before you confirm
          </p>
        </div>

        <div className="fare-tabs" role="tablist" aria-label="Service type">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'bike'}
            className={`fare-tab ${mode === 'bike' ? 'is-active' : ''}`}
            onClick={() => setMode('bike')}
          >
            Bike ride
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'parcel'}
            className={`fare-tab ${mode === 'parcel' ? 'is-active' : ''}`}
            onClick={() => setMode('parcel')}
          >
            Parcel
          </button>
        </div>
      </div>

      <div className="fare-estimator-body">
        <div className="fare-slider-wrap">
          <div className="fare-slider-header">
            <label htmlFor="fare-distance-slider" className="fare-slider-label">
              Distance
            </label>
            <span className="fare-km-value">{km} km</span>
          </div>
          <input
            id="fare-distance-slider"
            type="range"
            min={1}
            max={25}
            step={1}
            value={km}
            onChange={(e) => setKm(Number(e.target.value))}
            aria-label="Trip distance in kilometres"
            className="fare-slider"
          />
          <div className="fare-slider-ticks" aria-hidden="true">
            <span>1 km</span>
            <span>25 km</span>
          </div>
        </div>

        <div className="fare-output">
          <span className="sr-only" aria-live="polite">
            Estimated suggested fare: {fare} rupees
          </span>
          <span className="fare-amount" aria-hidden="true">
            <span>&#8377;</span>
            {String(fare)
              .split('')
              .map((digit, i) => (
                <span key={`pos-${i}`} className="fare-digit-slot">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={`${i}-${digit}`}
                      className="fare-digit"
                      initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {digit}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ))}
          </span>
        </div>
      </div>
    </div>
  );
}
