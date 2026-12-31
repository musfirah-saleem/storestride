// StoreStride logo — the meaning, in one mark:
//   the white S is StoreStride, leaning forward like a stride;
//   the three rising bars under it are steps up — sales climbing;
//   the orange arrowhead at the top of the S is growth, breaking out.
// Navy = trust, orange = energy. Same colours as the whole site.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo-wrap${light ? ' logo-light' : ''}`}>
      <svg className="logo-mark" viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
        <defs>
          <linearGradient id="ss-tile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B6484" />
            <stop offset="55%" stopColor="#004D6D" />
            <stop offset="100%" stopColor="#022A3B" />
          </linearGradient>
          <linearGradient id="ss-arrow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#F3952D" />
            <stop offset="100%" stopColor="#FFB85C" />
          </linearGradient>
          <clipPath id="ss-clip"><rect x="1.5" y="1.5" width="45" height="45" rx="14" /></clipPath>
        </defs>
        <rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="url(#ss-tile)" />
        <g clipPath="url(#ss-clip)">
          {/* soft light in the top corner */}
          <circle cx="44" cy="2" r="20" fill="rgba(255,184,92,.28)" />
          {/* three rising steps — the stride, sales climbing */}
          <rect x="7.5" y="39" width="8.5" height="5.6" rx="2.8" fill="#2BB3A3" opacity="1" />
          <rect x="18" y="35.4" width="8.5" height="5.6" rx="2.8" fill="#F3952D" opacity="1" />
          <rect x="28.5" y="31.8" width="8.5" height="5.6" rx="2.8" fill="#FFB85C" />
        </g>
        <rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1.4" />
        {/* the S, leaning forward mid-stride */}
        <g transform="translate(24 21) skewX(-7) translate(-24 -24)">
          <path
            className="logo-s"
            d="M33 14.6c-2.1-2.7-5.2-4.1-8.7-4.1-5.2 0-9 2.8-9 6.7 0 9.2 18.2 5.5 18.2 13 0 4-4 6.9-9.4 6.9-4 0-7.5-1.7-9.7-4.6"
            fill="none"
            stroke="#fff"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        </g>
        {/* growth arrowhead breaking out of the top of the S */}
        <path d="M31.5 5.8h10.7v10.7" fill="none" stroke="url(#ss-arrow)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42.2 5.8 34 14" fill="none" stroke="url(#ss-arrow)" strokeWidth="4.6" strokeLinecap="round" />
      </svg>
      <span className="logo-word">
        Store<span className="logo-stride">Stride</span>
        <small>Amazon PPC Agency</small>
      </span>
    </span>
  );
}
