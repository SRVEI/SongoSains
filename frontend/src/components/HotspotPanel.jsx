// Panel penjelasan untuk hotspot AR/3D: bila pengguna mengklik bagian
// objek tertentu, panel ini menampilkan penjelasan lengkap dan rumus
// terkait (bila ada).
export default function HotspotPanel({ hotspot, onClose }) {
  if (!hotspot) return null;

  return (
    <div
      role="dialog"
      aria-label={`Penjelasan: ${hotspot.judul}`}
      className="mt-4 rounded-2xl border border-line bg-raised p-5 shadow-[0_3px_0_0_#38e8ff]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-black/50">
            Bagian yang dipilih
          </p>
          <h3 className="mt-1 text-lg font-medium">{hotspot.judul}</h3>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={onClose}
          aria-label="Tutup penjelasan"
        >
          Tutup
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed">{hotspot.penjelasan}</p>

      {hotspot.rumus && (
        <div className="mt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-black/50">Rumus terkait</p>
          <code className="mt-2 block overflow-x-auto rounded-xl border border-line/20 bg-surface px-3 py-2 text-base">
            {hotspot.rumus.rumus ?? hotspot.rumus}
          </code>
          {(hotspot.rumus.ket ?? hotspot.rumusKet) && (
            <p className="mt-2 text-sm">
              {hotspot.rumus.ket ?? hotspot.rumusKet}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
