import { Heart, ShieldCheck, Star } from 'lucide-react';
import { ARTIST_ENDORSEMENTS, TESTIMONIALS } from '../data/spaData';

export function ProofSection() {
  return (
    <>
      <section id="artists" className="bg-obsidian py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[660px] text-center">
            <div className="mb-3 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              <span>Pilihan Selebriti Tanah Air</span>
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
              Sentuhan Dipercayai <span className="italic text-gold">Artis Ternama</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[56ch] text-sm leading-relaxed text-muted sm:text-base">
              Jadual penggambaran yang padat menuntut stamina dan seri wajah yang konsisten.
              Sentuhan Mak Teh menjadi pilihan mereka untuk kekal segar.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ARTIST_ENDORSEMENTS.map((artist) => (
              <article
                key={artist.name}
                className="flex flex-col items-center rounded-2xl border border-gold/12 bg-obsidian-2 p-8 text-center transition-colors duration-200 hover:border-gold/30"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-deep font-display text-2xl font-bold text-obsidian">
                  {artist.initials}
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-cream">
                  {artist.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-gold">{artist.role}</p>
                <blockquote className="mt-4 text-sm italic leading-relaxed text-muted">
                  “{artist.quote}”
                </blockquote>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2.5 rounded-xl border border-gold/12 bg-obsidian-2/70 px-5 py-3 text-center text-xs text-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              Privasi setiap pelanggan — termasuk tokoh korporat dan selebriti — sentiasa dijaga
              dengan penuh kerahsiaan.
            </span>
          </div>
        </div>
      </section>

      <section
        id="story"
        className="relative overflow-hidden border-y border-rose/15 bg-obsidian py-24 lg:py-32"
      >
        <img
          src="/src/assets/images/reiki_ritual_bg_1798188933388.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.68) 42%, rgba(10,10,15,0.72) 60%, rgba(10,10,15,0.94) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[820px] px-4 sm:px-6">
          <div className="relative rounded-3xl border border-gold/25 bg-obsidian-2/80 px-6 py-12 text-center shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-12 sm:py-16">
            <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-rose/30 bg-obsidian text-rose">
              <Heart className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="text-xs font-medium tracking-[0.14em] text-gold">
              Kisah Sebenar Penuh Makna
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold text-cream">
              “7 Hari Membawa Rezeki”
            </h2>
            <p className="mt-6 text-sm leading-loose text-mist/85 sm:text-base">
              Ada pelanggan datang dalam keadaan fikiran yang sangat sarat, bahu terasa berat dan
              rezeki seolah-olah tersekat akibat keletihan jiwa yang berpanjangan. Setelah menjalani
              sesi urutan melepaskan ketegangan bersama penyelarasan Aura Reiki dan mandi air batu
              dengan penuh keikhlasan, hati yang kusut kembali tenang.
            </p>
            <p className="my-6 font-display text-[clamp(1.3rem,2.4vw,1.75rem)] italic leading-snug text-rose">
              “Dalam tempoh 7 hari selepas aura kembali bersih dan emosi lebih damai, pintu rezeki
              terbuka dengan jalan yang tidak disangka-sangka.”
            </p>
            <p className="text-sm leading-loose text-muted sm:text-base">
              Bagi Mak Teh, penyembuhan sebenar bukan sekadar melegakan otot yang tegang — tetapi
              membantu anda berdamai dengan diri sendiri, mensyukuri nikmat tubuh dan melangkah
              keluar dengan semangat yang lebih ringan serta bersedia menerima kebaikan.
            </p>
            <a
              href="#booking"
              className="mt-9 inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-br from-gold to-gold-deep px-7 py-3 text-sm font-semibold text-obsidian transition-transform duration-200 hover:-translate-y-0.5"
            >
              Rasai Pengalaman Sendiri
            </a>
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-obsidian py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              <span>Suara Hati Pelanggan</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
              Apa Kata <span className="italic text-gold">Mereka</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-gold/12 bg-obsidian-2 p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold" aria-label={`Penilaian ${item.rating} daripada 5 bintang`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-sm italic leading-relaxed text-mist/90">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3.5 border-t border-gold/10 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-rose font-display text-sm font-bold text-obsidian">
                    {item.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-tight text-cream">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
