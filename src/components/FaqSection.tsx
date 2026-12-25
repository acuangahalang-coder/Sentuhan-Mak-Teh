import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/spaData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-obsidian py-20 lg:py-28">
      <div className="mx-auto max-w-[860px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
            <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
            <span>Maklumat Penting</span>
            <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
            Soalan <span className="italic text-gold">Lazim (FAQ)</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-gold/40 bg-obsidian-3'
                    : 'border-gold/14 bg-obsidian-2 hover:border-gold/25'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId((prev) => (prev === item.id ? '' : item.id))}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-xl font-semibold text-cream sm:text-[1.3rem]">
                    {item.question}
                  </span>
                  <Plus
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 text-sm leading-relaxed text-muted"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
