import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bike } from 'lucide-react';
import { ZagoLogo } from './ZagoLogo';
import {
  ARVEX_URL,
  INSTAGRAM_URL,
  PASSENGER_APP_URL,
  RIDER_APP_URL,
} from '../constants/links';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();
const WORDMARK_LETTERS = ['Z', 'A', 'G', 'O'];

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <ZagoLogo size="md" />
            <p className="footer-tagline">
              Your ride. Your way. Zero-commission bike rides and parcel
              delivery. Now live in Kanchikacherla.
            </p>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <span className="footer-heading">Apps</span>
              <a
                href={PASSENGER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                ZAGO Passenger
              </a>
              <a
                href={RIDER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                ZAGO Rider
              </a>
            </div>

            <div className="footer-col">
              <span className="footer-heading">Connect</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Instagram
              </a>
              <a href="mailto:support.zago@gmail.com" className="footer-link">
                support.zago@gmail.com
              </a>
              <a href="tel:+918520003931" className="footer-link">
                +91 8520003931
              </a>
            </div>

            <div className="footer-col">
              <span className="footer-heading">Explore</span>
              <a href="/passenger-app" className="footer-link">ZAGO Passenger App</a>
              <a href="/rider-app" className="footer-link">ZAGO Rider App</a>
              <a href="/kanchikacherla-bike-taxi" className="footer-link">Bike Taxi in Kanchikacherla</a>
              <a href="/food-delivery-kanchikacherla" className="footer-link">Food delivery</a>
              <a href="/about-zago" className="footer-link">About ZAGO</a>
              <a href="/blog" className="footer-link">Blog</a>
            </div>
          </div>
        </div>

        <div className="footer-wordmark-wrap" aria-label="ZAGO">
          <div className="footer-wordmark" aria-hidden="true">
            {WORDMARK_LETTERS.map((char, idx) => (
              <span key={char} className="footer-wordmark-mask">
                <motion.span
                  className="footer-wordmark-letter"
                  initial={shouldReduceMotion ? false : { y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.65,
                    delay: shouldReduceMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </div>
          {!shouldReduceMotion && (
            <motion.div
              className="footer-wordmark-bike"
              aria-hidden="true"
              initial={{ x: '-10%', opacity: 0 }}
              whileInView={{ x: '110%', opacity: [0, 1, 1, 0] }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Bike size={18} strokeWidth={2} />
            </motion.div>
          )}
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} ZAGO. All rights reserved.
          </p>
          <p className="footer-credit">
            Designed &amp; Developed by{' '}
            <a
              href={ARVEX_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              Arvex Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
