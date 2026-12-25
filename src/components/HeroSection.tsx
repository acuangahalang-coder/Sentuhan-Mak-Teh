import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { HERO_STATS } from '../data/spaData';
import { ParticleCanvas } from './ParticleCanvas';

const HERO_BG_SRC = '/src/assets/images/hero_spa_therapy_bg_1798188935179.jpg';
const MAK_TEH_PORTRAIT_SRC = '/assets/aistudio/IMG20261225164658_7b323d12.jpg';

export function HeroSection() {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore teardown errors
      }
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const toggleSpaAudio = () => {
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;

      if (!audioPlaying) {
        const ctx = audioCtxRef.current ?? new AudioContextCtor();
        audioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 432;
        gain.gain.value = 0.025;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        oscRef.current = osc;
        setAudioPlaying(true);
      } else {
        oscRef.current?.stop();
        oscRef.current = null;
        setAudioPlaying(false);
      }
    } catch {
      setAudioPlaying(false);
    }
  };

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  };

  const handleTiltLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian pt-[72px]"
    >
      {/* Full-bleed hyper-realistic luxury spa therapy backdrop */}
      {!bgFailed && (
        <img
          src={HERO_BG_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-right opacity-75"
        />
      )}

      {/* Measured scrim for crisp editorial contrast on both left copy and right portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(96deg, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.78) 44%, rgba(10,10,15,0.46) 76%, rgba(10,10,15,0.68) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,15,0.62) 0%, rgba(10,10,15,0.08) 32%, rgba(10,10,15,0.22) 72%, rgba(10,10,15,0.96) 100%)',
        }}
      />

      <ParticleCanvas />

      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7 xl:col-span-8">
            <div className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-gold">
              <span aria-hidden="true" className="h-px w-9 bg-gold" />
              <span>Eksklusif Wanita Sahaja · Kuala Lumpur</span>
            </div>

            <h1 className="font-display text-[clamp(3.05rem,6.3vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-cream drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              Sentuhan Warisan,{' '}
              <span className="italic text-gold-bright">Aura Terpelihara,</span>{' '}
              Jiwa Kembali Tenang
            </h1>

            <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-mist/90 sm:text-[1.08rem]">
              Gabungan seni urut tradisional Melayu &amp; terapi tenaga{' '}
              <strong className="font-semibold text-cream">Aura Reiki</strong> bersijil oleh{' '}
              <strong className="font-semibold text-cream">Puteh Hamsiah (Mak Teh)</strong>. Lebih 12
              tahun memulihkan keletihan badan, ketegangan emosi &amp; keseimbangan aura wanita.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-br from-gold-bright via-gold to-gold-deep px-8 py-3.5 text-sm font-semibold text-obsidian shadow-[0_8px_28px_rgba(232,184,124,0.34)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-base"
              >
                Tempah Slot Sekarang
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-gold/50 bg-obsidian/45 px-7 py-3.5 text-sm font-semibold text-gold-bright backdrop-blur-sm transition-colors duration-200 hover:border-gold hover:bg-gold/15 sm:text-base"
              >
                Lihat Rawatan &amp; Harga
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-6 lg:flex-nowrap">
              <div className="flex min-w-[210px] flex-1 items-center gap-3.5">
                <div className="flex shrink-0 -space-x-2" aria-hidden="true">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-obsidian bg-gold text-[11px] font-bold text-obsidian">
                    EF
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-obsidian bg-rose text-[11px] font-bold text-obsidian">
                    UA
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-obsidian bg-mist/90 text-[11px] font-bold text-obsidian">
                    EZ
                  </span>
                </div>
                <p className="text-xs leading-snug text-mist/85 sm:text-[0.82rem]">
                  Dipercayai ikon tanah air:{' '}
                  <strong className="font-semibold text-cream">
                    Erma Fatima, Ummi Aida &amp; Erra Fazira
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={toggleSpaAudio}
                aria-pressed={audioPlaying}
                className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-gold/40 bg-obsidian/65 px-4 py-2 text-xs font-medium text-gold-bright backdrop-blur-sm transition-colors duration-200 hover:border-gold hover:bg-gold/15"
              >
                {audioPlaying ? (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{audioPlaying ? 'Hentikan Bunyi 432Hz' : 'Bunyi Spa 432Hz'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5 xl:col-span-4">
            <div className="w-full max-w-[350px]">
              <div
                ref={cardRef}
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
                className="rounded-2xl border border-gold/45 bg-obsidian-2/85 p-2 shadow-[0_28px_70px_rgba(0,0,0,0.68)] backdrop-blur-sm transition-transform duration-200 ease-out"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Besarkan foto konvokesyen Puteh Hamsiah, Master in Aura Reiki UKM 2018"
                  className="group relative block w-full overflow-hidden rounded-xl bg-obsidian-3 text-left"
                >
                  {!portraitFailed ? (
                    <img
                      src={MAK_TEH_PORTRAIT_SRC}
                      alt="Puteh Hamsiah (Mak Teh) pada Istiadat Konvokesyen Master in Aura Reiki, Hotel Puri Pujangga UKM Bangi, 4 Mac 2018"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex aspect-[3/4] w-full items-center justify-center bg-obsidian-3 p-6 text-center text-sm text-gold">
                      Puteh Hamsiah · Master in Aura Reiki (UKM 2018)
                    </div>
                  )}
                </button>
                <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-2.5 text-[11px] font-medium text-cream/95">
                  <span>Puteh Hamsiah · UKM 2018</span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="whitespace-nowrap text-gold-bright underline-offset-4 hover:underline"
                  >
                    Lihat penuh
                  </button>
                </div>
              </div>

              <p className="mt-3 rounded-xl border border-gold/15 bg-obsidian/65 px-3 py-1.5 text-center text-xs leading-snug text-mist/90 backdrop-blur-sm">
                Istiadat Konvokesyen Master in Aura Reiki ·{' '}
                <span className="whitespace-nowrap text-gold-bright">Hotel Puri Pujangga, UKM Bangi</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-gold/20 pt-8 sm:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <div className="font-display text-3xl font-bold lining-nums tabular-nums text-gold-bright sm:text-[2.25rem]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-mist/80 sm:text-[0.82rem]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto konvokesyen Puteh Hamsiah"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-gold/40 bg-obsidian-2 p-2 shadow-2xl"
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
              src={MAK_TEH_PORTRAIT_SRC}
              alt="Foto penuh Puteh Hamsiah (Mak Teh) memegang sijil Master in Aura Reiki, UKM Bangi"
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
