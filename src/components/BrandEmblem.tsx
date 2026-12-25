export function BrandLogoMark({ className = 'h-9 w-9 shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="smt-logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D5A0" />
          <stop offset="50%" stopColor="#E8B87C" />
          <stop offset="100%" stopColor="#C4944A" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="none" stroke="url(#smt-logo-gold)" strokeWidth="1.6" opacity="0.82" />
      <path
        d="M32 14C27 22 26 30 32 38C38 30 37 22 32 14Z"
        fill="none"
        stroke="url(#smt-logo-gold)"
        strokeWidth="1.8"
      />
      <path
        d="M32 38C24 34 18 26 19 19C25 22 29 28 32 38Z"
        fill="none"
        stroke="#D4A0A0"
        strokeWidth="1.5"
      />
      <path
        d="M32 38C40 34 46 26 45 19C39 22 35 28 32 38Z"
        fill="none"
        stroke="#D4A0A0"
        strokeWidth="1.5"
      />
      <path
        d="M16 42C22 46 28 47 32 45C36 47 42 46 48 42C44 49 38 52 32 52C26 52 20 49 16 42Z"
        fill="url(#smt-logo-gold)"
        opacity="0.92"
      />
      <path d="M32 6L33.8 10L38 11.8L33.8 13.6L32 17.6L30.2 13.6L26 11.8L30.2 10Z" fill="#F5D5A0" />
    </svg>
  );
}

export function HeroEmblemArt() {
  return (
    <svg
      viewBox="0 0 360 440"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-full w-full"
      role="img"
      aria-label="Lambang rasmi Puteh Hamsiah, Master Aura Reiki UKM 2018"
    >
      <defs>
        <radialGradient id="smt-hero-glow" cx="50%" cy="40%" r="58%">
          <stop offset="0%" stopColor="rgba(232,184,124,0.24)" />
          <stop offset="52%" stopColor="rgba(212,160,160,0.08)" />
          <stop offset="100%" stopColor="#12121A" />
        </radialGradient>
        <linearGradient id="smt-hero-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D5A0" />
          <stop offset="50%" stopColor="#E8B87C" />
          <stop offset="100%" stopColor="#C4944A" />
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#smt-hero-glow)" />
      <rect
        x="16"
        y="16"
        width="328"
        height="408"
        rx="6"
        fill="none"
        stroke="rgba(232,184,124,0.18)"
        strokeWidth="1"
      />
      <circle
        cx="180"
        cy="184"
        r="116"
        fill="none"
        stroke="url(#smt-hero-gold)"
        strokeWidth="0.9"
        strokeDasharray="4 6"
        opacity="0.58"
      />
      <circle cx="180" cy="184" r="84" fill="none" stroke="#D4A0A0" strokeWidth="1" opacity="0.38" />
      <circle cx="180" cy="184" r="56" fill="rgba(232,184,124,0.05)" stroke="rgba(245,213,160,0.22)" strokeWidth="0.8" />
      <path
        d="M180 90C160 126 156 164 180 202C204 164 200 126 180 90Z"
        fill="none"
        stroke="url(#smt-hero-gold)"
        strokeWidth="2.1"
      />
      <path
        d="M180 202C145 184 122 152 126 120C152 134 168 164 180 202Z"
        fill="none"
        stroke="#D4A0A0"
        strokeWidth="1.7"
      />
      <path
        d="M180 202C215 184 238 152 234 120C208 134 192 164 180 202Z"
        fill="none"
        stroke="#D4A0A0"
        strokeWidth="1.7"
      />
      <path
        d="M180 202C129 194 103 173 99 147C128 152 156 172 180 202Z"
        fill="none"
        stroke="rgba(232,184,124,0.45)"
        strokeWidth="1.1"
      />
      <path
        d="M180 202C231 194 257 173 261 147C232 152 204 172 180 202Z"
        fill="none"
        stroke="rgba(232,184,124,0.45)"
        strokeWidth="1.1"
      />
      <path
        d="M104 222C130 242 158 248 180 238C202 248 230 242 256 222C239 255 208 269 180 269C152 269 121 255 104 222Z"
        fill="url(#smt-hero-gold)"
        opacity="0.92"
      />
      <path
        d="M180 54L184.5 67.5L198 72L184.5 76.5L180 90L175.5 76.5L162 72L175.5 67.5Z"
        fill="#F5D5A0"
      />
      <line x1="120" y1="292" x2="240" y2="292" stroke="rgba(232,184,124,0.35)" strokeWidth="1" />
      <text
        x="180"
        y="330"
        textAnchor="middle"
        fill="#FFF8F0"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="28"
        fontWeight="600"
      >
        Puteh Hamsiah
      </text>
      <text
        x="180"
        y="356"
        textAnchor="middle"
        fill="#E8B87C"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11"
        letterSpacing="2.8"
      >
        MASTER AURA REIKI
      </text>
      <text
        x="180"
        y="386"
        textAnchor="middle"
        fill="#9898A8"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11"
      >
        UKM 2018 · AAMC · PPARM
      </text>
    </svg>
  );
}

export function CertificateArtwork() {
  return (
    <svg
      viewBox="0 0 460 320"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto block w-full max-w-[460px]"
      role="img"
      aria-label="Ilustrasi sijil Master Aura Reiki Puteh Hamsiah, UKM 2018"
    >
      <defs>
        <linearGradient id="smt-cert-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#161620" />
          <stop offset="100%" stopColor="#0E0E15" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="444" height="304" rx="14" fill="url(#smt-cert-bg)" stroke="#E8B87C" strokeWidth="1.6" />
      <rect
        x="20"
        y="20"
        width="420"
        height="280"
        rx="9"
        fill="none"
        stroke="#C4944A"
        strokeWidth="1"
        strokeDasharray="5 4"
        opacity="0.58"
      />
      <text
        x="230"
        y="62"
        textAnchor="middle"
        fill="#E8B87C"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10.5"
        letterSpacing="3.8"
      >
        PENSIJILAN RASMI
      </text>
      <text
        x="230"
        y="106"
        textAnchor="middle"
        fill="#FFF8F0"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="32"
        fontWeight="700"
      >
        Master Aura Reiki
      </text>
      <line x1="112" y1="124" x2="348" y2="124" stroke="#E8B87C" strokeWidth="1" opacity="0.45" />
      <text
        x="230"
        y="162"
        textAnchor="middle"
        fill="#D4A0A0"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="26"
        fontStyle="italic"
      >
        Puteh Hamsiah
      </text>
      <text
        x="230"
        y="196"
        textAnchor="middle"
        fill="#E8E8F0"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11.5"
      >
        Universiti Kebangsaan Malaysia (UKM) · 2018
      </text>
      <text
        x="230"
        y="222"
        textAnchor="middle"
        fill="#9898A8"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10.5"
      >
        Aura Academy Mastery Centre (AAMC) &amp; PPARM
      </text>
      <circle cx="230" cy="264" r="21" fill="rgba(232,184,124,0.12)" stroke="#E8B87C" strokeWidth="1.4" />
      <text
        x="230"
        y="268.5"
        textAnchor="middle"
        fill="#F5D5A0"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="1.2"
      >
        SAH
      </text>
    </svg>
  );
}
