import { MessageCircle } from 'lucide-react';
import { FloatingAuraLogo } from './FloatingAuraLogo';

export function Footer() {
  return (
    <>
      <footer className="border-t border-gold/15 bg-obsidian-2 py-16 pb-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-bold text-cream">
                Sentuhan <span className="text-gold">Mak Teh</span>
              </div>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-muted">
                Urut tradisional Melayu &amp; terapi Aura Reiki bersijil oleh Puteh Hamsiah (Master
                in Aura Reiki UKM 2018, AAMC &amp; PPARM). Eksklusif untuk wanita di Kuala Lumpur.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-lg font-semibold text-gold">Pautan Pantas</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <a href="#about" className="transition-colors hover:text-gold">
                    Tentang Mak Teh
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-gold">
                    Senarai Rawatan
                  </a>
                </li>
                <li>
                  <a href="#credentials" className="transition-colors hover:text-gold">
                    Kelayakan Bersijil
                  </a>
                </li>
                <li>
                  <a href="#artists" className="transition-colors hover:text-gold">
                    Kepercayaan Artis
                  </a>
                </li>
                <li>
                  <a href="#booking" className="transition-colors hover:text-gold">
                    Tempah Slot
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-lg font-semibold text-gold">Maklumat Sesi</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>Lokasi: Kuala Lumpur, Malaysia</li>
                <li className="tabular-nums">Masa: 9:30 AM — 10:00 PM (Setiap Hari)</li>
                <li>Kategori: Wanita Sahaja</li>
                <li>
                  <a href="#booking" className="text-gold transition-colors hover:text-gold-bright">
                    Tempahan Rasmi Dalam Talian
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-gold/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <span>© 2026/2027 Sentuhan Mak Teh (Puteh Hamsiah). Hak Cipta Terpelihara.</span>
            <span>Master in Aura Reiki UKM 2018 · AAMC · PPARM</span>
          </div>
        </div>
      </footer>

      <a
        href="#booking"
        aria-label="Pergi ke borang tempahan WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-wa px-4 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(22,155,79,0.38)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Tempah WhatsApp</span>
      </a>

      <FloatingAuraLogo />
    </>
  );
}
