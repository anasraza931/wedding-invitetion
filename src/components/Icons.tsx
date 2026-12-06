type IconProps = {
  className?: string;
  strokeWidth?: number;
};

const base = "shrink-0";

export function PlayIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${base} ${className}`} aria-hidden>
      <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.79-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

export function PauseIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${base} ${className}`} aria-hidden>
      <rect x="6" y="4.5" width="4" height="15" rx="1.4" />
      <rect x="14" y="4.5" width="4" height="15" rx="1.4" />
    </svg>
  );
}

export function CalendarIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M8.5 14.5h2M13.5 14.5h2M8.5 18h2M13.5 18h2" />
    </svg>
  );
}

export function GoogleIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${base} ${className}`} aria-hidden>
      <path d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1a6.2 6.2 0 1 1 0-12.4c1.8 0 3 .77 3.7 1.43l2.5-2.4A9.9 9.9 0 0 0 12 2a10 10 0 1 0 0 20c5.77 0 9.6-4.06 9.6-9.78 0-.66-.07-1.16-.16-1.66H12Z" />
    </svg>
  );
}

export function CopyIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <rect x="9" y="9" width="12" height="12" rx="2.5" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  );
}

export function CheckIcon({ className = "size-4", strokeWidth = 2 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function PinIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function CompassIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="9.2" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z" />
    </svg>
  );
}

export function ClockIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 2" />
    </svg>
  );
}

export function HeartIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="M12 20s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" />
    </svg>
  );
}

export function RingsIcon({ className = "size-5", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <circle cx="9" cy="15" r="5.4" />
      <circle cx="15.4" cy="15" r="5.4" />
      <path d="m12.6 5.2 1.5-2.4 1.6 2.4-1.6 1.7-1.5-1.7Z" />
    </svg>
  );
}

export function ChevronDown({ className = "size-5", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeft({ className = "size-5", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="m14.5 5.5-6 6.5 6 6.5" />
    </svg>
  );
}

export function ChevronRight({ className = "size-5", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="m9.5 5.5 6 6.5-6 6.5" />
    </svg>
  );
}

export function SendIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3Z" />
    </svg>
  );
}

export function UsersIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20a6.4 6.4 0 0 1 12.4 0" />
      <path d="M16.4 5.2a3.4 3.4 0 0 1 0 6.5M18 14.4a6.4 6.4 0 0 1 3.2 5.6" />
    </svg>
  );
}

export function SparkIcon({ className = "size-4", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${base} ${className}`} aria-hidden>
      <path d="M12 2.5l1.9 6.1 6.1 1.9-6.1 1.9L12 18.5l-1.9-6.1L4 10.5l6.1-1.9L12 2.5Z" />
      <path d="M19 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" opacity=".6" />
    </svg>
  );
}

export function WhatsappIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${base} ${className}`} aria-hidden>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.45 5.2L2 22l5.1-1.6a9.8 9.8 0 0 0 4.94 1.32h.01c5.43 0 9.84-4.4 9.84-9.84A9.78 9.78 0 0 0 12.04 2Zm0 17.98a8.1 8.1 0 0 1-4.14-1.14l-.3-.18-3.03.95.98-2.95-.2-.31a8.06 8.06 0 0 1-1.24-4.32 8.16 8.16 0 0 1 16.3.02 8.16 8.16 0 0 1-8.37 7.93Zm4.5-6.06c-.25-.13-1.45-.72-1.68-.8-.22-.08-.39-.13-.55.12-.16.25-.63.8-.77.96-.14.17-.28.19-.53.06a6.6 6.6 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.25-.02-.39.11-.51.11-.11.25-.28.37-.43.13-.14.17-.25.25-.41.09-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35 1 2.51c.12.17 1.72 2.63 4.17 3.69.58.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.17.2-.57.2-1.06.14-1.16-.06-.11-.22-.17-.47-.3Z" />
    </svg>
  );
}

export function ShareIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <circle cx="18" cy="5" r="2.8" />
      <circle cx="6" cy="12" r="2.8" />
      <circle cx="18" cy="19" r="2.8" />
      <path d="m8.5 10.7 7-4.4M8.5 13.3l7 4.4" />
    </svg>
  );
}

export function MosqueIcon({ className = "size-5", strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="M12 2.2c2.2 1.9 3.4 3.6 3.4 5.1 0 1.4-1.1 2.3-3.4 2.3S8.6 8.7 8.6 7.3c0-1.5 1.2-3.2 3.4-5.1Z" />
      <path d="M4 21V13c0-1.6 1.3-2.6 2.6-2.6S9.2 11.4 9.2 13v8" />
      <path d="M14.8 21V13c0-1.6 1.3-2.6 2.6-2.6S20 11.4 20 13v8" />
      <path d="M9.2 21v-4.6a2.8 2.8 0 0 1 5.6 0V21M2.6 21h18.8" />
    </svg>
  );
}

export function LanternIcon({ className = "size-5", strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="M12 2v2.4M8.6 4.4h6.8" />
      <path d="M7.4 7.2h9.2l1.4 4.4-6 8.4-6-8.4 1.4-4.4Z" />
      <path d="M9.4 7.2c0-1.6 1.2-2.8 2.6-2.8s2.6 1.2 2.6 2.8M8 11.6h8" />
    </svg>
  );
}

export function CrescentIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${base} ${className}`} aria-hidden>
      <path d="M15.6 2.6a9.6 9.6 0 1 0 5.8 15.3 7.6 7.6 0 0 1-5.8-15.3Z" />
      <path d="m18.4 3.2.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
    </svg>
  );
}

export function CloseIcon({ className = "size-4", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" className={`${base} ${className}`} aria-hidden>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function MusicNoteIcon({ className = "size-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
      <path d="M9 18V6.4l10-2v11.2" />
      <circle cx="6.4" cy="18" r="2.6" />
      <circle cx="16.4" cy="15.6" r="2.6" />
    </svg>
  );
}

/* ---------- Ornamental pieces ---------- */

export function FiligreeDivider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 28" fill="none" className={`${base} ${className}`} aria-hidden>
      <path d="M4 14h64" stroke="url(#fg1)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M172 14h64" stroke="url(#fg2)" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M120 3c4.6 4.2 7.4 7.6 7.4 11S124.6 21.8 120 25c-4.6-3.2-7.4-6.6-7.4-11S115.4 7.2 120 3Z"
        stroke="#c9a86c"
        strokeWidth="1.1"
      />
      <circle cx="120" cy="14" r="2.6" fill="#6e1f2f" />
      <path
        d="M78 14c6-7 12-9 18-6-4 4-6 8-6 12-4 1-8-1-12-6ZM162 14c-6-7-12-9-18-6 4 4 6 8 6 12 4 1 8-1 12-6Z"
        stroke="#c9a86c"
        strokeWidth="1"
        fill="none"
      />
      <defs>
        <linearGradient id="fg1" x1="4" y1="14" x2="68" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c9a86c" stopOpacity="0" />
          <stop offset="1" stopColor="#c9a86c" />
        </linearGradient>
        <linearGradient id="fg2" x1="236" y1="14" x2="172" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c9a86c" stopOpacity="0" />
          <stop offset="1" stopColor="#c9a86c" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ArabesqueCorner({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`${base} ${className}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden
    >
      <g stroke="#c9a86c" strokeWidth="1.1" strokeLinecap="round">
        <path d="M4 4h44c0 26-18 44-44 44V4Z" opacity=".8" />
        <path d="M12 12h28c0 17-11 28-28 28V12Z" opacity=".55" />
        <path d="M4 62c14 0 26 12 26 26M22 70c8 0 14 6 14 14" opacity=".7" />
        <circle cx="66" cy="66" r="3" fill="#c9a86c" stroke="none" />
      </g>
    </svg>
  );
}

export function Bismillah({ className = "" }: { className?: string }) {
  return (
    <p
      className={`font-['Amiri',serif] leading-loose text-center ${className}`}
      dir="rtl"
      lang="ar"
      aria-label="Bismillah ir-Rahman ir-Raheem"
    >
      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
    </p>
  );
}
