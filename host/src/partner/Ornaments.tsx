export function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 112 C8 70 18 42 46 22 C62 10 78 8 112 8"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M20 112 C20 78 30 52 52 34 C66 24 82 20 112 20"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.7"
      />
      <circle cx="46" cy="46" r="6" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M46 34 L46 58 M34 46 L58 46"
        stroke="currentColor"
        strokeWidth="0.6"
      />
      <circle cx="22" cy="88" r="2.2" fill="currentColor" />
      <circle cx="88" cy="22" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function TileMotif({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <rect x="8" y="8" width="64" height="64" rx="4" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="40" cy="40" r="16" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M40 18 L44 32 L58 32 L47 40 L51 54 L40 46 L29 54 L33 40 L22 32 L36 32 Z"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export function SkylineMotif({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 90" className={className} fill="none" aria-hidden="true">
      <path
        d="M8 78 L28 78 L28 50 L40 38 L52 50 L52 78 L72 78 L72 42 C78 28 92 26 98 42 L98 78 L118 78 L126 54 L134 78 L154 78 C160 62 176 60 182 78 L210 78 L210 46 L222 32 L234 46 L234 78 L258 78 C266 58 286 56 294 78 L312 78"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M40 78 L40 62 M222 78 L222 58" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="160" cy="24" r="10" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
