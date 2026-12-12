export default function SearchInput({ value, onChange, placeholder, label }) {
  return (
    <div className="w-full md:max-w-md">
      {label && (
        <label htmlFor="pencarian" className="block text-sm mb-2">
          {label}
        </label>
      )}
      <div className="flex items-center gap-3 rounded-2xl border border-black bg-white px-5 py-3 shadow-[0_2px_0_0_#191a23]">
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M16.5 16.5L21 21" strokeLinecap="round" />
        </svg>
        <input
          id="pencarian"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-lg placeholder:text-black/50"
        />
      </div>
    </div>
  );
}
