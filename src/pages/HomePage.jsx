import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  ExternalLink,
  Mail,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { HeroMap } from '../components/HeroMap';
import { HeroHeadline } from '../components/HeroHeadline';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { FareEstimator } from '../components/FareEstimator';
import {
  BikeRideIllustration,
  ParcelDeliveryIllustration,
} from '../components/ServiceVisuals';
import {
  INSTAGRAM_URL,
  PASSENGER_APP_URL,
  RIDER_APP_URL,
} from '../constants/links';
import './HomePage.css';

const WHY_ZAGO = [
  {
    index: '01',
    title: 'SUGGESTED & ADJUSTABLE FARES',
    Icon: SlidersHorizontal,
    description:
      'View a suggested fare range, adjust your offer in ₹5 increments, or boost by ₹10, ₹20, or ₹30 while searching.',
  },
  {
    index: '02',
    title: 'DIRECT RIDER ACCEPTANCE',
    Icon: UserCheck,
    description:
      'Nearby riders receive your request and can accept or reject it directly—no counter-offers or haggling.',
  },
  {
    index: '03',
    title: '0% PLATFORM COMMISSION',
    Icon: BadgePercent,
    description:
      'Riders keep 100% of the fare and receive payment directly via Cash or direct UPI.',
  },
  {
    index: '04',
    title: 'LIVE TRACKING & RIDE PIN',
    Icon: ShieldCheck,
    description:
      'Track your assigned rider live and verify trip start with your permanent 4-digit Ride PIN.',
  },
];

const SERVICES = [
  {
    index: '01',
    title: 'BIKE RIDES',
    status: '₹7/KM · MIN ₹20',
    description:
      'Distance-based bike rides with a suggested fare range, ₹5 offer adjustments, optional ₹10/₹20/₹30 boosts, live rider tracking, and 4-digit Ride PIN verification.',
  },
  {
    index: '02',
    title: 'PARCEL DELIVERY',
    status: '₹10 + ₹7/KM · MIN ₹20',
    description:
      'Send parcels with ₹10 handling fee + ₹7/km (minimum ₹20). Enter receiver name, phone number, and an optional delivery note for nearby riders to accept.',
  },
];

const RIDER_STEPS = [
  {
    step: '01',
    title: 'Register & submit documents',
    detail:
      'Submit personal details, vehicle info, live selfie, Driving Licence, Registration Certificate, and Vehicle Insurance.',
  },
  {
    step: '02',
    title: 'Admin verification',
    detail:
      'Your application undergoes admin verification before you can access ride operations.',
  },
  {
    step: '03',
    title: 'Go online & accept requests',
    detail:
      'Receive nearby bike ride and parcel requests and accept or reject them directly.',
  },
  {
    step: '04',
    title: 'Verify & get paid directly',
    detail:
      'Start trips with the passenger’s 4-digit Ride PIN and receive Cash or direct UPI with 0% commission.',
  },
];

const FAQS = [
  {
    q: 'Where is ZAGO available?',
    a: 'ZAGO is currently live in Kanchikacherla, Andhra Pradesh. We are expanding to Vijayawada and other cities soon. Both pickup and drop locations must be within the supported service area.',
  },
  {
    q: 'How does pricing work for bike rides and parcels?',
    a: 'Bike rides are priced at ₹7/km with a ₹20 minimum fare. Parcel delivery is ₹10 handling fee + ₹7/km with a ₹20 minimum fare. You receive a suggested fare range, can adjust your offer in ₹5 increments, and can optionally boost by ₹10, ₹20, or ₹30 while searching.',
  },
  {
    q: 'Can riders send counter-offers?',
    a: 'No. Riders receive nearby ride or parcel requests and can either accept or reject them. Counter-offers are not part of the platform.',
  },
  {
    q: 'How do I pay for my ride or parcel?',
    a: 'Pay your rider directly using Cash or direct UPI. ZAGO charges 0% platform commission and does not use an online payment gateway or in-app wallet.',
  },
  {
    q: 'How is trip start verified?',
    a: 'Every passenger has a permanent 4-digit Ride PIN used to verify the start of the trip with the assigned rider.',
  },
  {
    q: 'What documents are required to become a ZAGO Rider?',
    a: 'Riders submit personal details, vehicle information, a live selfie, Driving Licence, Registration Certificate, and Vehicle Insurance. All applications undergo admin verification before riders can go online.',
  },
];

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const rawSkew = useTransform(scrollVelocity, [-2000, 0, 2000], [-2, 0, 2]);
  const rawScaleY = useTransform(scrollVelocity, [-2000, 0, 2000], [1.02, 1, 1.02]);
  const headingSkew = useSpring(rawSkew, { stiffness: 200, damping: 28 });
  const headingScaleY = useSpring(rawScaleY, { stiffness: 200, damping: 28 });
  const numeralY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const isDesktop =
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 1024px)').matches;
  const [notifyCity, setNotifyCity] = useState('');
  const [notifyError, setNotifyError] = useState('');
  const [activeService, setActiveService] = useState(0);
  const serviceRowRefs = useRef([]);
  const riderTimelineRef = useRef(null);
  const { scrollYProgress: riderProgress } = useScroll({
    target: riderTimelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const riderLineScale = useTransform(riderProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const fine =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;
    if (shouldReduceMotion || !isDesktop || !fine) return;
    const rows = serviceRowRefs.current.filter(Boolean);
    if (!rows.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-service-idx'));
            if (!Number.isNaN(idx)) setActiveService(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [shouldReduceMotion, isDesktop]);

  const handleNotifyWhatsApp = () => {
    const trimmed = notifyCity.trim();
    if (trimmed.length < 2) {
      setNotifyError('Please enter your city name.');
      return;
    }
    setNotifyError('');
    const text = encodeURIComponent(
      `Hi ZAGO, please notify me when you reach my city: ${trimmed}`
    );
    window.open(`https://wa.me/918520003931?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    const trimmed = notifyCity.trim();
    if (trimmed.length < 2) {
      setNotifyError('Please enter your city name.');
      return;
    }
    setNotifyError('');
    const subject = encodeURIComponent(`Notify me when ZAGO reaches ${trimmed}`);
    const body = encodeURIComponent(
      `Hi ZAGO team,\n\nPlease notify me when ZAGO launches in ${trimmed}.\n`
    );
    window.location.href = `mailto:support.zago@gmail.com?subject=${subject}&body=${body}`;
  };

  const isFinePointer =
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const cardRafRef = useRef(null);

  const handleCardTilt = (e) => {
    if (shouldReduceMotion || !isFinePointer) return;
    const card = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (cardRafRef.current) return;
    cardRafRef.current = requestAnimationFrame(() => {
      cardRafRef.current = null;
      const rect = card.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 12).toFixed(2);
      const rotateX = (-y * 12).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      card.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    });
  };

  const resetCardTilt = (e) => {
    e.currentTarget.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  const hasObserver = typeof IntersectionObserver !== 'undefined';

  const revealProps =
    shouldReduceMotion || !hasObserver
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        };

  const headingRevealProps =
    shouldReduceMotion || !hasObserver
      ? {}
      : {
          initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          whileInView: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
        };

  const headingVelocityStyle =
    !shouldReduceMotion && isDesktop && isFinePointer
      ? { skewY: headingSkew, scaleY: headingScaleY }
      : undefined;

  const hairlineProps =
    shouldReduceMotion || !hasObserver
      ? {}
      : {
          initial: { scaleX: 0 },
          whileInView: { scaleX: 1 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <main id="top" tabIndex={-1}>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="hero-eyebrow">
              ZAGO — BIKE RIDES &amp; PARCEL DELIVERY
            </p>
            <HeroHeadline />
            <p className="hero-subtitle">
              A zero-platform-commission bike ride-booking and parcel-delivery
              platform, now live in Kanchikacherla. Vijayawada and more cities
              coming soon.
            </p>
            <motion.div
              className="hero-actions"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href={PASSENGER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Download Passenger App</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#riders" className="btn-secondary">
                <span>Become a ZAGO Rider</span>
              </a>
            </motion.div>

            <form
              className="hero-notify-form"
              onSubmit={handleNotifySubmit}
              noValidate
            >
              <label htmlFor="notify-city-input" className="sr-only">
                Notify me when ZAGO reaches your city
              </label>
              <div className="hero-notify-row">
                <input
                  id="notify-city-input"
                  type="text"
                  value={notifyCity}
                  onChange={(e) => {
                    setNotifyCity(e.target.value);
                    if (notifyError) setNotifyError('');
                  }}
                  placeholder="Your city"
                  className="hero-notify-input"
                  aria-invalid={Boolean(notifyError)}
                />
                <div className="hero-notify-actions">
                  <button type="submit" className="hero-notify-btn">
                    Notify me
                  </button>
                  <button
                    type="button"
                    onClick={handleNotifyWhatsApp}
                    className="hero-notify-btn"
                  >
                    Notify via WhatsApp
                  </button>
                </div>
              </div>
              {notifyError && (
                <p className="hero-notify-error" role="alert">
                  {notifyError}
                </p>
              )}
            </form>
          </div>

          <div className="hero-media">
            <HeroMap />
          </div>
        </div>

        <div className="container">
          <p className="hero-trust-strip">
            Zero platform commission · Bike rides &amp; parcels · Now in
            Kanchikacherla
          </p>
        </div>
      </section>

      <MarqueeStrip />

      {/* WHY ZAGO / ABOUT */}
      <section id="about" className="why-section">
        <div className="container">
          <motion.div className="why-header" {...headingRevealProps}>
            <span className="section-kicker">01 / WHY ZAGO</span>
            <motion.h2 className="why-title" style={headingVelocityStyle}>
              GETTING THERE SHOULD FEEL SIMPLE.
            </motion.h2>
            <p className="why-lead">
              Built around clarity and mutual respect—for both passengers and
              riders.
            </p>
          </motion.div>

          <div className="why-grid">
            {WHY_ZAGO.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.article
                  key={item.index}
                  className="why-item"
                  onMouseMove={handleCardTilt}
                  onMouseLeave={resetCardTilt}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="why-item-top">
                    <motion.span
                      className="why-index"
                      style={
                        !shouldReduceMotion && isDesktop
                          ? { y: numeralY }
                          : undefined
                      }
                    >
                      {item.index}
                    </motion.span>
                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      color="var(--burgundy)"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="why-item-title">{item.title}</h3>
                  <p className="why-item-desc">{item.description}</p>
                </motion.article>
              );
            })}
          </div>

          <FareEstimator />
        </div>
      </section>

      {/* OUR SERVICES */}
      <motion.div className="hairline-divider" aria-hidden="true" {...hairlineProps} />
      <section id="services" className="services-section">
        <div className="container">
          <motion.div className="section-header" {...headingRevealProps}>
            <span className="section-kicker">02 / OUR SERVICES</span>
            <motion.h2 className="section-heading" style={headingVelocityStyle}>
              BUILT FOR HOW INDIA MOVES.
            </motion.h2>
          </motion.div>

          <div className="services-layout">
            <div className="services-list">
              {SERVICES.map((service, idx) => {
                const isActive = activeService === idx;
                return (
                  <motion.article
                    key={service.index}
                    ref={(el) => {
                      serviceRowRefs.current[idx] = el;
                    }}
                    data-service-idx={idx}
                    className={`service-row ${isActive ? 'is-active' : 'is-dimmed'}`}
                    {...revealProps}
                  >
                    <div className="service-mobile-visual">
                      {idx === 0 ? (
                        <BikeRideIllustration />
                      ) : (
                        <ParcelDeliveryIllustration />
                      )}
                    </div>
                    <motion.span
                      className="service-index"
                      style={
                        !shouldReduceMotion && isDesktop
                          ? { y: numeralY }
                          : undefined
                      }
                    >
                      {service.index}
                    </motion.span>
                    <div className="service-title-wrap">
                      <h3 className="service-title">{service.title}</h3>
                      {service.status && (
                        <span className="service-status">{service.status}</span>
                      )}
                    </div>
                    <p className="service-desc">{service.description}</p>
                  </motion.article>
                );
              })}
            </div>

            <div className="services-sticky-col" aria-hidden="true">
              <div className="services-sticky-visual">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeService}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? undefined : { opacity: 0, y: -10 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {activeService === 0 ? (
                      <BikeRideIllustration />
                    ) : (
                      <ParcelDeliveryIllustration />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOR RIDERS SECTION */}
      <section id="riders" className="riders-section">
        <div className="container riders-grid">
          <motion.div className="riders-content" {...revealProps}>
            <span className="section-kicker section-kicker-light">
              03 / DRIVE WITH ZAGO
            </span>
            <motion.h2 className="riders-title" style={headingVelocityStyle}>
              YOUR BIKE. YOUR EARNING.
            </motion.h2>
            <p className="riders-copy">
              Register as a rider, submit your vehicle and identity documents
              for admin verification, go online, and accept nearby bike ride and
              parcel requests. Receive payments directly via Cash or UPI with
              0% platform commission.
            </p>
            <a
              href={RIDER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light"
            >
              <span>Download ZAGO Rider App</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="riders-stats" {...revealProps}>
            <div className="stat-block">
              <span className="stat-label">0% COMMISSION</span>
              <p className="stat-value">Keep what you earn on every ride</p>
            </div>
            <div className="stat-block">
              <span className="stat-label">DIRECT PAYMENTS</span>
              <p className="stat-value">Cash or direct UPI from passengers</p>
            </div>
            <div className="stat-block">
              <span className="stat-label">ADMIN VERIFIED</span>
              <p className="stat-value">
                DL, RC, Insurance &amp; live selfie check
              </p>
            </div>
          </motion.div>
        </div>

        <div className="container">
          <div className="rider-timeline" ref={riderTimelineRef}>
            <div className="rider-timeline-track" aria-hidden="true">
              <motion.div
                className="rider-timeline-fill"
                style={
                  shouldReduceMotion
                    ? { scaleY: 1 }
                    : { scaleY: riderLineScale }
                }
              />
            </div>
            <div className="rider-timeline-steps">
              {RIDER_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  className="rider-timeline-step"
                  initial={
                    shouldReduceMotion
                      ? false
                      : isDesktop
                      ? { opacity: 0, x: idx % 2 === 0 ? -18 : 18 }
                      : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="rider-timeline-dot" aria-hidden="true" />
                  <span className="rider-timeline-num">{item.step}</span>
                  <h3 className="rider-timeline-title">{item.title}</h3>
                  <p className="rider-timeline-detail">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APP DOWNLOADS SECTION */}
      <motion.div className="hairline-divider" aria-hidden="true" {...hairlineProps} />
      <section id="download" className="download-section">
        <div className="container">
          <motion.div className="download-header" {...headingRevealProps}>
            <span className="section-kicker">04 / APP DOWNLOADS</span>
            <motion.h2 className="download-title" style={headingVelocityStyle}>
              READY WHEN YOU ARE.
            </motion.h2>
          </motion.div>

          <div className="download-grid">
            {/* ZAGO Passenger */}
            <motion.div className="download-panel" {...revealProps}>
              <div className="download-panel-top">
                <span className="download-role">ZAGO PASSENGER</span>
                <h3 className="download-panel-title">Book your ride</h3>
                <p className="download-panel-copy">
                  Book bike rides or send parcels. Select your pickup and
                  destination, view a suggested fare, adjust your offer, track
                  your rider live, and verify your ride using your permanent
                  4-digit Ride PIN.
                </p>
              </div>

              <div className="download-panel-actions">
                <a
                  href={PASSENGER_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Smartphone size={18} aria-hidden="true" />
                  <span>Get ZAGO Passenger on Google Play</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* ZAGO Rider */}
            <motion.div className="download-panel" {...revealProps}>
              <div className="download-panel-top">
                <span className="download-role">ZAGO RIDER</span>
                <h3 className="download-panel-title">Earn on every trip</h3>
                <p className="download-panel-copy">
                  Register as a rider, submit your vehicle and identity
                  documents for verification, go online and accept nearby bike
                  ride and parcel requests. Navigate to passengers, complete
                  verified rides and receive payments directly.
                </p>
              </div>

              <div className="download-panel-actions">
                <a
                  href={RIDER_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-dark"
                >
                  <Smartphone size={18} aria-hidden="true" />
                  <span>Get ZAGO Rider on Google Play</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <motion.div className="hairline-divider" aria-hidden="true" {...hairlineProps} />
      <section id="faq" className="faq-section">
        <div className="container">
          <motion.div className="section-header" {...headingRevealProps}>
            <span className="section-kicker">05 / FAQ</span>
            <motion.h2 className="section-heading" style={headingVelocityStyle}>
              FREQUENTLY ASKED QUESTIONS.
            </motion.h2>
          </motion.div>

          <div className="faq-list">
            {FAQS.map((item) => (
              <motion.article
                key={item.q}
                className="faq-item"
                {...revealProps}
              >
                <h3 className="faq-question">{item.q}</h3>
                <p className="faq-answer">{item.a}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <motion.div className="hairline-divider" aria-hidden="true" {...hairlineProps} />
      <section id="contact" className="contact-section">
        <div className="container contact-grid">
          <motion.div className="contact-intro" {...revealProps}>
            <span className="section-kicker">06 / CONTACT</span>
            <motion.h2 className="contact-title" style={headingVelocityStyle}>
              REACH OUT TO ZAGO.
            </motion.h2>
            <p className="contact-copy">
              Questions about rides, rider onboarding, or support? Connect with
              our team directly.
            </p>
          </motion.div>

          <motion.div className="contact-links" {...revealProps}>
            <a href="mailto:support.zago@gmail.com" className="contact-row">
              <span className="contact-label">
                <Mail size={16} aria-hidden="true" />
                <span>EMAIL SUPPORT</span>
              </span>
              <span className="contact-value">support.zago@gmail.com</span>
            </a>

            <a href="tel:+918520003931" className="contact-row">
              <span className="contact-label">
                <Phone size={16} aria-hidden="true" />
                <span>PHONE SUPPORT</span>
              </span>
              <span className="contact-value">+91 8520003931</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row"
            >
              <span className="contact-label">
                <ExternalLink size={16} aria-hidden="true" />
                <span>INSTAGRAM</span>
              </span>
              <span className="contact-value">@zago.app</span>
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
