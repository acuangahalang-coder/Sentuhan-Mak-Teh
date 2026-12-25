import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { WhatsAppLogo } from './WhatsAppLogo';
import {
  ICE_BATH_ADDON,
  POPULAR_KL_AREAS,
  TIME_SLOTS,
  TREATMENTS,
} from '../data/spaData';
import type {
  BookingFormInput,
  BookingRecord,
  BookingValidationErrors,
} from '../types/spa';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateBookingSummary,
  formatDisplayDate,
  getLocalIsoDate,
  isSlotBooked,
  validateBookingInput,
} from '../utils/booking';

interface BookingSectionProps {
  bookings: BookingRecord[];
  selectedTreatmentId: string;
  includeIceBath: boolean;
  onTreatmentChange: (id: string) => void;
  onIceBathChange: (checked: boolean) => void;
  onCreateBooking: (input: BookingFormInput) => BookingRecord;
  onCancelBooking: (bookingId: string) => void;
  defaultDate: string;
}

export function BookingSection({
  bookings,
  selectedTreatmentId,
  includeIceBath,
  onTreatmentChange,
  onIceBathChange,
  onCreateBooking,
  onCancelBooking,
  defaultDate,
}: BookingSectionProps) {
  const [activeTab, setActiveTab] = useState<'form' | 'history'>('form');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [timeSlotId, setTimeSlotId] = useState(() => {
    const firstAvailable = TIME_SLOTS.find((slot) => !isSlotBooked(bookings, defaultDate, slot.id));
    return firstAvailable?.id ?? TIME_SLOTS[1].id;
  });
  const [notes, setNotes] = useState('');
  const [womenOnlyAgreed, setWomenOnlyAgreed] = useState(false);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pendingCancelId, setPendingCancelId] = useState<string | null>(null);

  const todayIso = useMemo(() => getLocalIsoDate(), []);
  const summary = useMemo(
    () => calculateBookingSummary(selectedTreatmentId, includeIceBath),
    [selectedTreatmentId, includeIceBath]
  );

  // If the selected slot becomes booked (e.g. after switching date), jump to an open slot.
  useEffect(() => {
    if (isSlotBooked(bookings, date, timeSlotId)) {
      const nextOpen = TIME_SLOTS.find((slot) => !isSlotBooked(bookings, date, slot.id));
      if (nextOpen) setTimeSlotId(nextOpen.id);
    }
  }, [bookings, date, timeSlotId]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input: BookingFormInput = {
      customerName,
      phone,
      area,
      date,
      timeSlotId,
      treatmentId: selectedTreatmentId,
      includeIceBath,
      notes,
      womenOnlyAgreed,
    };

    const validationErrors = validateBookingInput(input, bookings, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const record = onCreateBooking(input);
    setConfirmedRecord(record);
    setCustomerName('');
    setPhone('');
    setArea('');
    setNotes('');
    setWomenOnlyAgreed(false);
    window.requestAnimationFrame(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCopyMessage = async (record: BookingRecord) => {
    const text = buildWhatsAppMessage(record);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(record.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === record.id ? null : prev)), 2500);
  };

  const activeBookingsCount = bookings.filter((b) => b.status !== 'Dibatalkan').length;

  return (
    <section id="booking" className="bg-obsidian-2 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              <span>Sistem Tempahan Dalam Talian</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-tight text-cream">
              Tempah Sesi <span className="italic text-gold">Rawatan &amp; WhatsApp</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Mod tempahan"
            className="inline-flex gap-1 rounded-xl border border-gold/15 bg-obsidian p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'form'}
              onClick={() => setActiveTab('form')}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'form'
                  ? 'bg-gold text-obsidian'
                  : 'text-muted hover:text-cream'
              }`}
            >
              Buat Tempahan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'history'}
              onClick={() => setActiveTab('history')}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold tabular-nums transition-colors ${
                activeTab === 'history'
                  ? 'bg-gold text-obsidian'
                  : 'text-muted hover:text-cream'
              }`}
            >
              Tempahan Saya ({activeBookingsCount})
            </button>
          </div>
        </div>

        {activeTab === 'form' ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              {confirmedRecord ? (
                <div
                  data-testid="booking-confirmation"
                  className="rounded-2xl border border-ok/35 bg-obsidian-3 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-ok" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold tracking-[0.08em] text-ok">
                        Tempahan Berjaya Direkodkan
                      </div>
                      <h3 className="mt-1 font-display text-3xl font-semibold text-cream">
                        Terima Kasih, {confirmedRecord.customerName}
                      </h3>
                      <p className="mt-2 text-sm text-muted">
                        No. rujukan rasmi anda ialah{' '}
                        <strong className="font-mono font-semibold tabular-nums text-gold">
                          {confirmedRecord.reference}
                        </strong>
                        . Slot masa telah disimpan. Sila hantar mesej WhatsApp di bawah untuk
                        pengesahan terus bersama Mak Teh.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-gold/12 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-muted">Rawatan</dt>
                      <dd className="font-medium text-cream">{confirmedRecord.treatmentName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Add-On</dt>
                      <dd className="font-medium text-cream">
                        {confirmedRecord.includeIceBath
                          ? 'Mandi Air Batu & Limau (+RM50)'
                          : 'Tiada'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Tarikh &amp; Masa</dt>
                      <dd className="font-medium tabular-nums text-cream">
                        {formatDisplayDate(confirmedRecord.date)} · {confirmedRecord.timeSlotLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Anggaran Jumlah</dt>
                      <dd className="font-display text-xl font-bold lining-nums tabular-nums text-gold">
                        RM{confirmedRecord.totalPriceRm}{' '}
                        <span className="font-body text-xs font-normal text-muted">
                          ({confirmedRecord.totalDurationMinutes} minit)
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-gold">
                        Pratonton Auto-Mesej WhatsApp
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyMessage(confirmedRecord)}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-gold/30 px-3 py-1 text-xs font-medium text-gold transition-colors hover:border-gold hover:bg-gold/10"
                      >
                        {copiedId === confirmedRecord.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin Mesej</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap rounded-xl border border-gold/12 bg-obsidian p-4 font-body text-xs leading-relaxed text-mist/90">
                      {buildWhatsAppMessage(confirmedRecord)}
                    </pre>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={buildWhatsAppUrl(confirmedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-wa px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <WhatsAppLogo className="h-5 w-5 shrink-0" />
                      <span>Hantar ke WhatsApp Mak Teh</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('history')}
                      className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-gold/35 px-6 py-3 text-sm font-semibold text-gold transition-colors hover:border-gold hover:bg-gold/10"
                    >
                      Lihat Tempahan Saya
                    </button>
                  </div>
                  <div className="mt-4 text-center sm:text-left">
                    <button
                      type="button"
                      onClick={() => setConfirmedRecord(null)}
                      className="text-xs font-medium text-muted underline underline-offset-4 transition-colors hover:text-cream"
                    >
                      Buat Tempahan Baharu
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-gold/20 bg-obsidian-3 p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-xs font-semibold text-gold"
                      >
                        Nama Penuh
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }}
                        placeholder="Contoh: Puan Aisyah"
                        autoComplete="name"
                        className="w-full rounded-xl border border-gold/20 bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                      {errors.customerName && (
                        <p role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-xs font-semibold text-gold"
                      >
                        No. WhatsApp / Telefon
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="Contoh: 012-3456789"
                        autoComplete="tel"
                        className="w-full rounded-xl border border-gold/20 bg-obsidian px-4 py-3 text-sm tabular-nums text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-area"
                        className="mb-1.5 block text-xs font-semibold text-gold"
                      >
                        Kawasan Kediaman (Kuala Lumpur / Lembah Klang)
                      </label>
                      <input
                        id="booking-area"
                        type="text"
                        value={area}
                        onChange={(e) => {
                          setArea(e.target.value);
                          if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                        }}
                        placeholder="Contoh: Wangsa Maju / Bangsar"
                        className="w-full rounded-xl border border-gold/20 bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {POPULAR_KL_AREAS.map((klArea) => (
                          <button
                            key={klArea}
                            type="button"
                            onClick={() => {
                              setArea(klArea);
                              if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                            }}
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                              area === klArea
                                ? 'border-gold bg-gold/15 text-gold'
                                : 'border-gold/15 bg-obsidian text-muted hover:border-gold/35 hover:text-cream'
                            }`}
                          >
                            {klArea}
                          </button>
                        ))}
                      </div>
                      {errors.area && (
                        <p role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.area}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:col-span-2 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="booking-date"
                          className="mb-1.5 block text-xs font-semibold text-gold"
                        >
                          Tarikh Pilihan
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          min={todayIso}
                          value={date}
                          onChange={(e) => {
                            setDate(e.target.value);
                            if (errors.date || errors.timeSlotId) {
                              setErrors((prev) => ({ ...prev, date: undefined, timeSlotId: undefined }));
                            }
                          }}
                          className="w-full rounded-xl border border-gold/20 bg-obsidian px-4 py-3 text-sm tabular-nums text-cream focus:border-gold focus:outline-none"
                        />
                        {errors.date && (
                          <p role="alert" className="mt-1.5 text-xs text-danger">
                            {errors.date}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-7">
                        <label
                          htmlFor="booking-treatment"
                          className="mb-1.5 block text-xs font-semibold text-gold"
                        >
                          Pilih Rawatan Utama
                        </label>
                        <select
                          id="booking-treatment"
                          value={selectedTreatmentId}
                          onChange={(e) => onTreatmentChange(e.target.value)}
                          className="w-full rounded-xl border border-gold/20 bg-obsidian px-4 py-3 pr-9 text-sm text-cream focus:border-gold focus:outline-none"
                        >
                          {TREATMENTS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} — RM{item.priceRm}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <fieldset className="mt-6">
                    <legend className="mb-2.5 text-xs font-semibold text-gold">
                      Pilih Slot Masa (Semakan Ketersediaan Langsung)
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => {
                        const booked = isSlotBooked(bookings, date, slot.id);
                        const active = timeSlotId === slot.id && !booked;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={booked}
                            aria-pressed={active}
                            onClick={() => {
                              setTimeSlotId(slot.id);
                              if (errors.timeSlotId) {
                                setErrors((prev) => ({ ...prev, timeSlotId: undefined }));
                              }
                            }}
                            className={`rounded-xl border p-3.5 text-left transition-colors ${
                              booked
                                ? 'cursor-not-allowed border-gold/10 bg-obsidian/60 opacity-55'
                                : active
                                ? 'border-gold bg-gold/15'
                                : 'border-gold/20 bg-obsidian hover:border-gold/45'
                            }`}
                          >
                            <div className="text-sm font-semibold text-cream">
                              {slot.shortLabel}
                            </div>
                            <div className="mt-0.5 text-[11px] tabular-nums text-muted">
                              {slot.window}
                            </div>
                            <div
                              className={`mt-2 text-[11px] font-semibold ${
                                booked ? 'text-danger' : active ? 'text-gold' : 'text-ok'
                              }`}
                            >
                              {booked ? 'Penuh' : active ? 'Dipilih' : 'Tersedia'}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeSlotId && (
                      <p role="alert" className="mt-1.5 text-xs text-danger">
                        {errors.timeSlotId}
                      </p>
                    )}
                  </fieldset>

                  <label
                    htmlFor="booking-addon"
                    className={`mt-6 flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                      includeIceBath
                        ? 'border-rose/50 bg-rose/10'
                        : 'border-rose/20 bg-obsidian hover:border-rose/35'
                    }`}
                  >
                    <input
                      id="booking-addon"
                      type="checkbox"
                      checked={includeIceBath}
                      onChange={(e) => onIceBathChange(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-gold"
                    />
                    <span className="text-sm leading-snug text-cream">
                      Tambah Add-On{' '}
                      <strong className="font-semibold text-rose">
                        {ICE_BATH_ADDON.name} (+RM{ICE_BATH_ADDON.priceRm})
                      </strong>
                      <span className="mt-0.5 block text-xs text-muted">
                        Tambahan +{ICE_BATH_ADDON.durationMinutes} minit · Mandian ais batu, limau
                        purut &amp; bunga terpilih.
                      </span>
                    </span>
                  </label>

                  <div className="mt-5">
                    <label
                      htmlFor="booking-notes"
                      className="mb-1.5 block text-xs font-semibold text-gold"
                    >
                      Keluhan Badan / Nota Tambahan (Pilihan)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Sakit bahu kanan, susah tidur, atau ingin sesi lebih lembut..."
                      className="w-full rounded-xl border border-gold/20 bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-mist/90">
                      <input
                        id="booking-women-only"
                        type="checkbox"
                        checked={womenOnlyAgreed}
                        onChange={(e) => {
                          setWomenOnlyAgreed(e.target.checked);
                          if (errors.womenOnlyAgreed) {
                            setErrors((prev) => ({ ...prev, womenOnlyAgreed: undefined }));
                          }
                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
                      />
                      <span>
                        Saya mengesahkan tempahan ini adalah untuk{' '}
                        <strong className="font-semibold text-cream">wanita sahaja</strong> mengikut
                        polisi privasi Sentuhan Mak Teh.
                      </span>
                    </label>
                    {errors.womenOnlyAgreed && (
                      <p role="alert" className="mt-1.5 text-xs text-danger">
                        {errors.womenOnlyAgreed}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-br from-gold to-gold-deep px-7 py-3 text-sm font-semibold text-obsidian shadow-[0_6px_24px_rgba(232,184,124,0.28)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-base"
                  >
                    <span>Sahkan &amp; Jana Tempahan WhatsApp</span>
                  </button>
                </form>
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
              <div className="rounded-2xl border border-gold/20 bg-obsidian-3 p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold text-cream">
                  Ringkasan Tempahan
                </h3>

                <dl className="mt-5 space-y-3 border-b border-gold/12 pb-5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-muted">
                      {summary.treatment.name}
                      <span className="block text-xs tabular-nums text-muted/80">
                        {summary.treatment.durationMinutes} minit
                      </span>
                    </dt>
                    <dd className="shrink-0 font-semibold tabular-nums text-cream">
                      RM{summary.basePriceRm}
                    </dd>
                  </div>

                  {includeIceBath && (
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">
                        Add-On: {ICE_BATH_ADDON.name}
                        <span className="block text-xs tabular-nums text-muted/80">
                          +{ICE_BATH_ADDON.durationMinutes} minit
                        </span>
                      </dt>
                      <dd className="shrink-0 font-semibold tabular-nums text-rose">
                        RM{summary.addonPriceRm}
                      </dd>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1 text-xs text-muted">
                    <dt className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Tempoh Anggaran</span>
                    </dt>
                    <dd className="font-medium tabular-nums text-cream">
                      {summary.totalDurationMinutes} minit
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-xs text-muted">
                    <dt className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Tarikh Dipilih</span>
                    </dt>
                    <dd className="font-medium tabular-nums text-cream">
                      {formatDisplayDate(date)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-mist">Anggaran Jumlah</span>
                  <span
                    data-testid="booking-total-price"
                    className="font-display text-4xl font-bold lining-nums tabular-nums text-gold"
                  >
                    RM{summary.totalPriceRm}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-gold/10 pt-4 text-xs text-muted">
                  <div className="flex justify-between tabular-nums">
                    <span>Deposit pilihan pengesahan (20%)</span>
                    <span className="text-mist">RM{summary.depositRm}</span>
                  </div>
                  <div className="flex justify-between tabular-nums">
                    <span>Baki semasa sesi rawatan</span>
                    <span className="text-mist">RM{summary.balanceRm}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-gold/12 bg-obsidian-3/55 p-6 text-xs leading-relaxed text-muted">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <strong className="block text-sm font-semibold text-cream">
                      Khidmat Ke Rumah (Home Service KL)
                    </strong>
                    Mak Teh hadir ke kediaman anda di sekitar Kuala Lumpur &amp; Lembah Klang
                    lengkap dengan peralatan rawatan.
                  </div>
                </div>
                <div className="flex gap-3 border-t border-gold/10 pt-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <strong className="block text-sm font-semibold text-cream">
                      Polisi 100% Wanita Sahaja
                    </strong>
                    Keselamatan, adab dan kerahsiaan pelanggan sentiasa menjadi keutamaan.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div
            data-testid="saved-bookings-list"
            className="rounded-2xl border border-gold/18 bg-obsidian-3 p-6 sm:p-8"
          >
            {bookings.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-2xl text-cream">Tiada tempahan direkodkan</p>
                <p className="mt-2 text-sm text-muted">
                  Pilih rawatan kegemaran anda dan buat tempahan slot dalam talian.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-obsidian"
                >
                  Buat Tempahan Pertama
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => {
                  const isCancelled = item.status === 'Dibatalkan';
                  const confirmingCancel = pendingCancelId === item.id;

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl border p-5 transition-colors sm:p-6 ${
                        isCancelled
                          ? 'border-gold/10 bg-obsidian/60 opacity-75'
                          : 'border-gold/18 bg-obsidian'
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                            <span className="font-mono font-semibold tabular-nums text-gold">
                              {item.reference}
                            </span>
                            <span aria-hidden="true" className="text-muted">
                              ·
                            </span>
                            <span
                              className={`font-semibold ${
                                item.status === 'Disahkan'
                                  ? 'text-ok'
                                  : item.status === 'Dibatalkan'
                                  ? 'text-danger'
                                  : 'text-gold-bright'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-2xl font-semibold text-cream">
                            {item.treatmentName}
                            {item.includeIceBath ? ' + Mandi Air Batu' : ''}
                          </h3>

                          <p className="mt-1.5 text-xs tabular-nums text-muted">
                            {item.customerName} · {item.phone} · {item.area}
                          </p>
                          <p className="mt-1 text-xs tabular-nums text-mist/85">
                            {formatDisplayDate(item.date)} · {item.timeSlotLabel} ·{' '}
                            {item.totalDurationMinutes} minit
                          </p>
                          {item.notes && (
                            <p className="mt-2 text-xs italic text-muted">Nota: {item.notes}</p>
                          )}
                        </div>

                        <div className="flex flex-col items-start gap-3 md:items-end">
                          <div className="font-display text-2xl font-bold lining-nums tabular-nums text-gold">
                            RM{item.totalPriceRm}
                          </div>

                          {!isCancelled && (
                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={buildWhatsAppUrl(item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-wa px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-105"
                              >
                                <WhatsAppLogo className="h-4 w-4 shrink-0" />
                                <span>WhatsApp</span>
                              </a>

                              {confirmingCancel ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onCancelBooking(item.id);
                                      setPendingCancelId(null);
                                    }}
                                    className="inline-flex min-h-9 items-center rounded-full bg-danger px-3.5 py-1.5 text-xs font-semibold text-obsidian"
                                  >
                                    Sahkan Batal
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPendingCancelId(null)}
                                    className="inline-flex min-h-9 items-center rounded-full border border-gold/25 px-3 py-1.5 text-xs text-muted hover:text-cream"
                                  >
                                    Tidak
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setPendingCancelId(item.id)}
                                  aria-label={`Batalkan tempahan ${item.reference}`}
                                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-danger/35 px-3.5 py-1.5 text-xs font-medium text-danger transition-colors hover:bg-danger/10"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Batal</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
