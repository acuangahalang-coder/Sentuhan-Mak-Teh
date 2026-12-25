import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'Tentang' },
  { href: '#services', label: 'Rawatan' },
  { href: '#credentials', label: 'Kelayakan' },
  { href: '#story', label: 'Kisah' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ activeBookingCount }: { activeBookingCount: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[72px] transition-colors duration-200 ${
          scrolled
            ? 'border-b border-gold/15 bg-obsidian/92 backdrop-blur-xl'
            : 'border-b border-transparent bg-obsidian/70 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="shrink-0 whitespace-nowrap font-display text-xl font-bold tracking-tight text-cream sm:text-[1.35rem]"
          >
            Sentuhan <span className="text-gold">Mak Teh</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative shrink-0 whitespace-nowrap text-sm font-medium text-muted transition-colors duration-200 hover:text-gold"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#booking"
              className="hidden shrink-0 whitespace-nowrap rounded-full bg-gradient-to-br from-gold to-gold-deep px-5 py-2.5 text-sm font-semibold text-obsidian transition-transform duration-200 hover:-translate-y-0.5 md:inline-flex"
            >
              {activeBookingCount > 0
                ? `Tempah Sesi (${activeBookingCount})`
                : 'Tempah Sesi'}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-cream transition-colors duration-200 hover:border-gold hover:text-gold md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-gold-deep via-gold to-gold-bright transition-transform duration-150 ease-out"
          style={{ width: '100%', transformOrigin: 'left center', transform: `scaleX(${progress / 100})` }}
        />
      </header>

      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-obsidian/98 backdrop-blur-2xl transition-opacity duration-200 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-display text-3xl font-semibold text-cream transition-colors hover:text-gold"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#booking"
          onClick={() => setMenuOpen(false)}
          className="mt-2 rounded-full bg-gradient-to-br from-gold to-gold-deep px-7 py-3 text-base font-semibold text-obsidian"
        >
          Tempah Slot Sekarang
        </a>
      </div>
    </>
  );
}
