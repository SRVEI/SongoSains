import { useId } from "react";

export default function Logo({ dark = false, className = "" }) {
  // ID unik supaya gradasi tidak bentrok antara Navbar dan Footer.
  const id = useId();
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-ring`} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22e6ff"/>
            <stop offset="0.5" stopColor="#a855f7"/>
            <stop offset="1" stopColor="#ff4bd8"/>
          </linearGradient>
          <radialGradient id={`${id}-ball`} cx="0.35" cy="0.3" r="0.8">
            <stop stopColor="#3b2d6b"/>
            <stop offset="1" stopColor="#07060f"/>
          </radialGradient>
        </defs>
        <circle cx="24" cy="26" r="19" fill="#3b2d6b"/>
        <circle cx="24" cy="24" r="19" fill={`url(#${id}-ball)`} stroke={`url(#${id}-ring)`} strokeWidth="4"/>
        <path d="M10.5 18A15 15 0 0 1 22 9.2" stroke="#e9e6ff" strokeWidth="1.6" strokeLinecap="round" opacity="0.7"/>
        <path d="M29.5 20.5a6 6 0 1 1-12 0a6 6 0 1 1 12 0M29.5 20.5V27c0 5-3.5 8-9.5 7.5" stroke="#39ff88" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
        <path d="M41.5 1L43.18 5.32L47.5 7L43.18 8.68L41.5 13L39.82 8.68L35.5 7L39.82 5.32Z" fill="#39ff88"/>
        <path d="M6 34.5L7.26 37.74L10.5 39L7.26 40.26L6 43.5L4.74 40.26L1.5 39L4.74 37.74Z" fill="#22e6ff"/>
        <path d="M7 4.5L7.98 7.02L10.5 8L7.98 8.98L7 11.5L6.02 8.98L3.5 8L6.02 7.02Z" fill="#ff4bd8"/>
      </svg>
      <span className="text-2xl font-medium tracking-tight">SongoSains</span>
    </span>
  );
}
