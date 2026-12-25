import { useState } from 'react';
import { Check } from 'lucide-react';
import { ICE_BATH_ADDON, TREATMENTS } from '../data/spaData';
import type { FilterCategory } from '../types/spa';

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'urut', label: 'Urut Tradisional' },
  { id: 'reiki', label: 'Aura Reiki' },
  { id: 'addon', label: 'Add-On' },
];

interface ServicesSectionProps {
  selectedTreatmentId: string;
  includeIceBath: boolean;
  onSelectTreatment: (treatmentId: string) => void;
  onToggleIceBath: () => void;
}

export function ServicesSection({
  selectedTreatmentId,
  includeIceBath,
  onSelectTreatment,
  onToggleIceBath,
}: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');

  const visibleTreatments =
    filter === 'addon'
      ? []
      : TREATMENTS.filter(
          (item) => filter === 'all' || item.categories.includes(filter)
        );

  const showAddon = filter === 'all' || filter === 'addon';

  return (
    <section id="services" className="bg-obsidian py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              <span>Menu Rawatan Premium</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
              Rawatan &amp; <span className="italic text-gold">Pakej Pilihan</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Tapis jenis rawatan"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-gold/15 bg-obsidian-2 p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-gold text-obsidian'
                      : 'text-muted hover:text-cream'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleTreatments.map((treatment) => {
            const isSelected = selectedTreatmentId === treatment.id;
            return (
              <article
                key={treatment.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 ${
                  treatment.featured
                    ? 'border-gold/35 bg-obsidian-3'
                    : isSelected
                    ? 'border-gold/50 bg-obsidian-3'
                    : 'border-gold/12 bg-obsidian-2 hover:border-gold/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-display text-lg font-semibold lining-nums tabular-nums text-gold">
                      {treatment.code}.
                    </span>
                    <span className="font-medium text-gold/90">{treatment.shortTag}</span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.7rem] font-semibold leading-snug text-cream">
                    {treatment.name}
                  </h3>

                  <p className="mt-2.5 text-xs font-medium text-rose">
                    {treatment.durationMinutes} minit · {treatment.detailNote}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {treatment.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-gold/12 pt-5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold lining-nums tabular-nums text-gold">
                      RM{treatment.priceRm}
                    </span>
                    <span className="text-xs text-muted">/ sesi</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.id)}
                    className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                      treatment.featured || isSelected
                        ? 'bg-gradient-to-br from-gold to-gold-deep text-obsidian hover:brightness-105'
                        : 'border border-gold/35 text-gold hover:border-gold hover:bg-gold/10'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Dipilih — Teruskan Tempahan</span>
                      </>
                    ) : (
                      <span>Tempah Sesi Ini</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}

          {showAddon && (
            <article
              className="rounded-2xl border border-rose/25 bg-obsidian-2 p-7 sm:p-9 md:col-span-2 lg:col-span-3"
              style={{
                background:
                  'linear-gradient(135deg, rgba(212,160,160,0.06), rgba(232,184,124,0.03) 55%, #12121A)',
              }}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="text-xs font-medium tracking-[0.08em] text-rose">
                    {ICE_BATH_ADDON.subtitle} · +{ICE_BATH_ADDON.durationMinutes} minit
                  </div>
                  <h3 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold text-cream">
                    Add-On: {ICE_BATH_ADDON.name}
                  </h3>
                  <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-muted">
                    {ICE_BATH_ADDON.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-rose/15 pt-5 sm:grid-cols-2">
                    {ICE_BATH_ADDON.benefits.map((benefit) => (
                      <div key={benefit} className="flex gap-2.5 text-xs leading-relaxed text-mist/85">
                        <span aria-hidden="true" className="mt-0.5 text-gold">
                          ◆
                        </span>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-rose/15 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <div className="text-xs text-muted">Tambahan bersama mana-mana rawatan</div>
                    <div className="mt-1 font-display text-4xl font-bold lining-nums tabular-nums text-gold">
                      + RM{ICE_BATH_ADDON.priceRm}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleIceBath}
                    className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                      includeIceBath
                        ? 'bg-rose text-obsidian hover:brightness-105'
                        : 'border border-gold/40 text-gold hover:border-gold hover:bg-gold/10'
                    }`}
                  >
                    {includeIceBath ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Disertakan Dalam Tempahan</span>
                      </>
                    ) : (
                      <span>Sertakan Mandi Air Batu</span>
                    )}
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
