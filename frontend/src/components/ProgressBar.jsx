export default function ProgressBar({ value = 0, label, className = "" }) {
  const persen = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between text-sm mb-1">
          <span>{label}</span>
          <span className="font-medium">{persen}%</span>
        </div>
      )}
      <div
        className="h-3 w-full rounded-full bg-white border border-black overflow-hidden"
        role="progressbar"
        aria-valuenow={persen}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progres belajar"}
      >
        <div
          className="h-full bg-green transition-[width] duration-300"
          style={{ width: `${persen}%` }}
        />
      </div>
    </div>
  );
}
