// StoreStride logo — a navy tile with an "S" drawn as a stride:
// it steps up and ends in an orange arrowhead, for growth.
// Same navy + orange as the rest of the site.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo-wrap${light ? ' logo-light' : ''}`}>
      <svg className="logo-mark" viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
        <defs>
          <linearGradient id="ss-tile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A5A78" />
            <stop offset="55%" stopColor="#004D6D" />
            <stop offset="100%" stopColor="#022A3B" />
          </linearGradient>
          <linearGradient id="ss-arrow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#F3952D" />
            <stop offset="100%" stopColor="#FFB85C" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="url(#ss-tile)" />
        <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1.4" />
        {/* the S, drawn in one confident stroke */}
        <path
          className="logo-s"
          d="M32.5 15.2c-2-2.6-5-4-8.4-4-5 0-8.7 2.7-8.7 6.4 0 8.9 17.6 5.3 17.6 12.5 0 3.9-3.9 6.7-9.1 6.7-3.9 0-7.3-1.6-9.4-4.4"
          fill="none"
          stroke="#fff"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        {/* stride arrowhead breaking out of the top corner */}
        <path d="M30.5 6.5h11v11" fill="none" stroke="url(#ss-arrow)" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M41.5 6.5 33.8 14.2" fill="none" stroke="url(#ss-arrow)" strokeWidth="4.4" strokeLinecap="round" />
        {/* orange stride dot at the foot of the S */}
        <circle cx="13.2" cy="39.6" r="2.7" fill="#F3952D" />
      </svg>
      <span className="logo-word">
        Store<span className="logo-stride">Stride</span>
        <small>Amazon PPC Agency</small>
      </span>
    </span>
  );
}
