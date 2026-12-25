import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { CREDENTIALS } from '../data/spaData';

const CONVOCATION_STAGE_SRC = '/assets/aistudio/IMG_20261225_164750_cdba0bd5.jpg';

export function CredentialsSection() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="credentials" className="bg-obsidian-2 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
            <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
            <span>Tauliah &amp; Integriti</span>
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
            Kelayakan <span className="italic text-gold">Master Aura Reiki</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <figure className="rounded-2xl border border-gold/30 bg-obsidian-3 p-4 sm:p-5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Besarkan foto rasmi penyampaian sijil Master in Aura Reiki UKM 2018"
                className="group relative block w-full overflow-hidden rounded-xl bg-obsidian"
              >
                {!photoFailed ? (
                  <img
                    src={CONVOCATION_STAGE_SRC}
                    alt="Penyampaian sijil rasmi Istiadat Konvokesyen Master in Aura Reiki anjuran Academy of Alternative Medicines Centre (AAMC) dan Persatuan Perubatan Aura Reiki Malaysia (PPARM) di Hotel Puri Pujangga, UKM Bangi, 4 Mac 2018"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="aspect-[3/2] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[3/2] w-full items-center justify-center bg-obsidian-2 p-6 text-center text-sm text-gold">
                    Istiadat Konvokesyen Master in Aura Reiki · 4 Mac 2018 · UKM Bangi
                  </div>
                )}
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-obsidian/80 px-3 py-1.5 text-[11px] font-medium text-cream backdrop-blur-sm transition-colors group-hover:border-gold group-hover:text-gold-bright">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Lihat Penuh</span>
                </span>
              </button>

              <figcaption className="mt-4 space-y-1 text-center">
                <p className="text-xs font-medium text-gold">
                  Istiadat Konvokesyen Master in Aura Reiki · 4 Mac 2018
                </p>
                <p className="text-xs italic leading-relaxed text-muted">
                  Hotel Puri Pujangga, UKM Bangi — Academy of Alternative Medicines Centre (AAMC)
                  &amp; Persatuan Perubatan Aura Reiki Malaysia (PPARM).
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {CREDENTIALS.map((cred) => (
              <article
                key={cred.title}
                className={`flex gap-5 rounded-2xl border p-5 transition-colors duration-200 sm:p-6 ${
                  cred.primary
                    ? 'border-gold/40 bg-obsidian-3'
                    : 'border-gold/12 bg-obsidian-3/55 hover:border-gold/25'
                }`}
              >
                <div className="flex w-16 shrink-0 flex-col items-start border-r border-gold/15 pr-4 pt-0.5">
                  <span className="font-display text-xl font-bold lining-nums tabular-nums leading-none text-gold">
                    {cred.code}
                  </span>
                  {cred.primary && (
                    <span className="mt-2 text-[10px] font-semibold tracking-[0.06em] text-rose">
                      Sijil Utama
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-cream">
                    {cred.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-gold">{cred.issuer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cred.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto rasmi Istiadat Konvokesyen Master in Aura Reiki"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-gold/40 bg-obsidian-2 p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Tutup paparan foto"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-obsidian/85 text-cream hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={CONVOCATION_STAGE_SRC}
              alt="Foto penuh Istiadat Konvokesyen Master in Aura Reiki UKM Bangi, 4 Mac 2018"
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
