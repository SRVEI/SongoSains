export default function Logo({ dark = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M17.9986 5.53472L35.5997 0.349121L30.464 18.0001L35.5997 35.6012L17.9986 30.4655L0.347656 35.6012L5.53325 18.0001L0.347656 0.349121L17.9986 5.53472Z"
          fill={dark ? "#ffffff" : "#000000"}
        />
      </svg>
      <span className="text-2xl font-medium tracking-tight">SongoSains</span>
    </span>
  );
}
