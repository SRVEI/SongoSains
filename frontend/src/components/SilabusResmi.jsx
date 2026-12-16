import { silabusResmi, sumberSilabus } from "../data/osn-silabus-resmi.js";

// Silabus resmi OSN per bidang: kompetensi, materi, dan lingkup materi.
export default function SilabusResmi({ jenjang, bidang }) {
  const sumber = sumberSilabus[jenjang];
  const daftar = bidang.filter((b) => silabusResmi[jenjang]?.[b.slug]);
  if (!sumber || daftar.length === 0) return null;

  return (
    <section className="mt-14" aria-labelledby="silabus-resmi">
      <h2 id="silabus-resmi" className="greenhead inline-block text-2xl font-medium md:text-3xl">
        Silabus resmi OSN {jenjang.toUpperCase()} 2026
      </h2>
      <p className="mt-4 max-w-3xl">
        Ruang lingkup materi di bawah ini disalin dari dokumen resmi Pusat Prestasi Nasional.
        Dokumen aslinya ada di{" "}
        <a className="underline text-cyan" href={sumber.url} target="_blank" rel="noreferrer">
          {sumber.judul}
        </a>
        , atau lihat{" "}
        <a className="underline text-cyan" href={sumber.halaman} target="_blank" rel="noreferrer">
          halaman OSN di situs Puspresnas
        </a>
        .
      </p>

      <div className="mt-6 space-y-4">
        {daftar.map((b) => {
          const kompetensi = silabusResmi[jenjang][b.slug];
          return (
            <details key={b.slug} className="rounded-[30px] border border-line bg-surface p-6 text-white">
              <summary className="cursor-pointer text-xl font-medium">
                {b.nama}
                <span className="ml-3 text-sm font-normal text-white/70">
                  {kompetensi.length} kompetensi
                </span>
              </summary>
              <ol className="mt-6 space-y-7">
                {kompetensi.map((kd) => (
                  <li key={kd.no}>
                    <h3 className="font-medium">
                      <span className="mr-2 inline-block rounded-full bg-green px-2.5 py-0.5 text-sm text-ink">
                        {kd.no}
                      </span>
                      {kd.kompetensi}
                    </h3>
                    <div className="mt-3 space-y-4 border-l border-line pl-4">
                      {kd.materi.map((mt, i) => (
                        <div key={`${kd.no}-${i}`}>
                          <p className="font-medium text-cyan">
                            {mt.judul}
                            {mt.final && (
                              <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-xs font-normal text-white">
                                Babak final
                              </span>
                            )}
                          </p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                            {mt.lingkup.map((l, j) => (
                              <li key={j}>{l}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          );
        })}
      </div>
    </section>
  );
}
