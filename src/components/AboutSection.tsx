import { PHILOSOPHY_VALUES, TIMELINE_ENTRIES } from '../data/spaData';

export function AboutSection() {
  return (
    <section id="about" className="bg-obsidian-2 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
            <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
            <span>Pengasas &amp; Perawat</span>
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
            Kenali <span className="italic text-gold">Puteh Hamsiah</span> (Mak Teh)
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative space-y-6 pl-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-gold via-gold-deep/60 to-transparent"
            />
            {TIMELINE_ENTRIES.map((entry) => (
              <article
                key={entry.title}
                className={`relative rounded-2xl p-5 transition-colors duration-200 ${
                  entry.highlighted
                    ? 'border border-gold/25 bg-obsidian-3'
                    : 'border border-gold/10 bg-obsidian-3/45'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-6 h-3 w-3 rounded-full border border-gold ${
                    entry.highlighted ? 'bg-gold' : 'bg-obsidian-2'
                  }`}
                />
                <div className="text-xs font-semibold tracking-[0.06em] text-gold">
                  {entry.year}
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-cream">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>
              </article>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-2xl border border-gold/20 bg-obsidian-3 p-7 sm:p-8">
              <blockquote className="font-display text-[clamp(1.35rem,2.3vw,1.7rem)] italic leading-snug text-cream">
                “Apabila tubuh disegarkan dengan urutan yang ikhlas dan aura diseimbangkan dengan
                tenang, hati wanita kembali ringan, wajah berseri dan rezeki terasa lebih lapang.”
              </blockquote>
              <p className="mt-4 text-sm italic text-gold">— Puteh Hamsiah (Mak Teh)</p>

              <div className="mt-7 space-y-5 border-t border-gold/12 pt-6">
                {PHILOSOPHY_VALUES.map((val, idx) => (
                  <div key={val.title} className="flex gap-4">
                    <span className="shrink-0 font-display text-lg font-semibold tabular-nums text-gold/80">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-body text-sm font-semibold text-cream">{val.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{val.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-rose/20 pt-4 text-xs italic leading-relaxed text-rose">
                Setiap sesi disusun khas untuk memulihkan keselesaan fizikal dan ketenangan dalaman
                tanpa tergesa-gesa.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
