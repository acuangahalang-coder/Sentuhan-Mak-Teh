import { WA_DISPLAY_NUMBER } from '../data/spaData';
import { buildDirectWhatsAppUrl } from '../utils/booking';
import { FloatingAuraLogo } from './FloatingAuraLogo';
import { WhatsAppLogo } from './WhatsAppLogo';

export function Footer() {
  const directWaUrl = buildDirectWhatsAppUrl();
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
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#25D366] tabular-nums transition-colors hover:text-[#4ade80]"
                  >
                    <WhatsAppLogo className="h-4 w-4 shrink-0" />
                    <span>WhatsApp: {WA_DISPLAY_NUMBER}</span>
                  </a>
                </li>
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
        href={directWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-button"
        aria-label={`WhatsApp Mak Teh terus di ${WA_DISPLAY_NUMBER}`}
        className="group fixed bottom-4 right-4 z-40 inline-flex h-13 items-center gap-2.5 rounded-full border-2 border-white/85 bg-[#128C4A] p-1.5 text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#169B4F] sm:bottom-6 sm:right-6 sm:pr-4"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-inner">
          <WhatsAppLogo className="h-6 w-6" />
        </span>
        <span className="hidden flex-col text-left leading-tight sm:flex">
          <span className="text-[11px] font-bold tracking-wide text-white">WhatsApp Mak Teh</span>
          <span className="text-[10px] font-medium tabular-nums text-white/90">
            {WA_DISPLAY_NUMBER}
          </span>
        </span>
      </a>

      <FloatingAuraLogo />
    </>
  );
}
