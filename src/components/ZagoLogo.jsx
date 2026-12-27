export function ZagoLogo({ className = '', light = false }) {
  return <span className={className} style={{display:'inline-flex',alignItems:'center',gap:8,color:light?'#fff9ef':'var(--burgundy)'}}>
    <img src="/zago-icon.png" style={{borderRadius:11}} width="38" height="38" alt="" />
    <svg width="98" height="32" viewBox="0 0 118 36" role="img" aria-label="ZAGO">
      <g transform="translate(7 0) skewX(-10)" fill="currentColor" fillRule="evenodd">
        <path d="M0 3H26V9L11 26H26V33H0V27L15 10H0Z"/>
        <path d="M25 33L35 3H45L55 33H46L44.5 27H35L33 33ZM37 20H43L40 10Z"/>
        <path d="M79 7L74 13A8 8 0 1 0 73 25V22H67V16H80V29A15.5 15.5 0 1 1 79 7Z"/>
        <path d="M95 2A14 16 0 1 0 95 34A14 16 0 1 0 95 2ZM95 10A6 8 0 1 0 95 26A6 8 0 1 0 95 10Z"/>
      </g>
    </svg>
  </span>
}
