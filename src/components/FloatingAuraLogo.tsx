import { useEffect, useState } from 'react';
import { BrandLogoMark } from './BrandEmblem';

export function FloatingAuraLogo() {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(y);
      setProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Gentle vertical drift while scrolling, capped cleanly so it stays anchored in view.
  const bobOffset = Math.sin(scrollY * 0.008) * 10;
  const ringRotation = progress * 360;
  const isVisible = scrollY > 120;

  return (
    <button
      type="button"
      data-testid="floating-aura-logo"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Logo Aura Sentuhan Mak Teh — kembali ke atas"
      title="Kembali ke atas"
      className={`group fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-obsidian-2/85 text-gold shadow-[0_10px_30px_rgba(0,0,0,0.55),0_0_24px_rgba(232,184,124,0.16)] backdrop-blur-md transition-opacity duration-300 hover:border-gold hover:bg-obsidian-3 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14 ${
        isVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      style={{
        transform: `translate3d(0, ${bobOffset.toFixed(1)}px, 0)`,
        transitionProperty: 'opacity, border-color, background-color',
      }}
    >
      <svg
        viewBox="0 0 64 64"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ transform: `rotate(${ringRotation.toFixed(1)}deg)` }}
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="none"
          stroke="rgba(232,184,124,0.45)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle cx="32" cy="3" r="2.2" fill="#F5D5A0" />
      </svg>

      <BrandLogoMark className="h-7 w-7 transition-transform duration-200 group-hover:scale-105 sm:h-8 sm:w-8" />
    </button>
  );
}
