import { useId } from "react";

export default function Logo({ dark = false, className = "" }) {
  // ID unik supaya mask tidak bentrok antara Navbar dan Footer.
  const id = useId();
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <mask id={`${id}-planet`} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff"/>
          <path d="M28.5 19a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0M28.5 19v4c0 4-3 6.3-7.5 5.7" fill="none" stroke="#000" strokeWidth="3.4" strokeLinecap="round"/>
          <path d="M1.68 34.56A23 7 -14 0 0 46.32 23.44" fill="none" stroke="#000" strokeWidth="6"/>
        </mask>
        <mask id={`${id}-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff"/>
          <circle cx="24" cy="24" r="17" fill="#000"/>
        </mask>
        <path d="M1.68 34.56A23 7 -14 0 1 46.32 23.44" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" mask={`url(#${id}-back)`}/>
        <circle cx="24" cy="24" r="15" fill="#fff" mask={`url(#${id}-planet)`}/>
        <path d="M1.68 34.56A23 7 -14 0 0 46.32 23.44" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"/>
        <path d="M41 4L42.2 7.8L46 9L42.2 10.2L41 14L39.8 10.2L36 9L39.8 7.8ZM7 7L7.8 9.2L10 10L7.8 10.8L7 13L6.2 10.8L4 10L6.2 9.2Z" fill="#fff"/>
      </svg>
      <span className="text-2xl font-medium tracking-tight">SongoSains</span>
    </span>
  );
}
