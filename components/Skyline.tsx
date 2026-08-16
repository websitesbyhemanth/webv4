export default function Skyline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 140"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skylineFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f6fed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2f6fed" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 140 L0 90 L40 90 L40 50 L80 50 L80 100 L120 100 L120 30 L150 10 L180 30 L180 70 L220 70 L220 60 L260 60 L260 110 L300 110 L300 40 L330 40 L330 90 L370 90 L370 55 L410 55 L410 100 L450 100 L450 20 L480 5 L510 20 L510 80 L550 80 L550 65 L590 65 L590 105 L630 105 L630 45 L660 45 L660 95 L700 95 L700 15 L730 0 L760 15 L760 60 L800 60 L800 100 L840 100 L840 35 L880 35 L880 90 L920 90 L920 55 L960 55 L960 110 L1000 110 L1000 25 L1030 10 L1060 25 L1060 75 L1100 75 L1100 60 L1140 60 L1140 100 L1200 100 L1200 140 Z"
        fill="url(#skylineFill)"
        stroke="#5b8cff"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
    </svg>
  );
}
