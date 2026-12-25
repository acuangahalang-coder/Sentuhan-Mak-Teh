import { MARQUEE_ITEMS } from '../data/spaData';

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Ringkasan perkhidmatan Sentuhan Mak Teh"
      className="overflow-hidden border-y border-gold/10 bg-obsidian-2 py-4"
    >
      <div className="marquee-track items-center">
        {repeated.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="marquee-text">{item}</span>
            <span aria-hidden="true" className="text-xs text-gold/65">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
