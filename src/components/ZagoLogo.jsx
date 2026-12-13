import React from 'react';

/**
 * ZagoLogo
 * Clearly identified wordmark placeholder until the official ZAGO SVG/logo asset is provided.
 */
export function ZagoLogo({ className = '', size = 'md', light = false }) {
  const sizes = {
    sm: '1.125rem',
    md: '1.375rem',
    lg: 'clamp(2.5rem, 6vw, 4rem)',
  };

  return (
    <span
      className={className}
      aria-label="ZAGO"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: sizes[size] || sizes.md,
        letterSpacing: '-0.04em',
        lineHeight: 1,
        color: light ? '#FAF7F2' : '#201B1B',
        userSelect: 'none',
      }}
    >
      <span>ZAGO</span>
      <span
        aria-hidden="true"
        style={{
          width: size === 'lg' ? '0.45rem' : '0.32rem',
          height: size === 'lg' ? '0.45rem' : '0.32rem',
          borderRadius: '999px',
          backgroundColor: '#881337',
          display: 'inline-block',
          marginTop: size === 'lg' ? '0.6rem' : '0.2rem',
        }}
      />
    </span>
  );
}
