import {
  DEPOSIT_PERCENT,
  ICE_BATH_ADDON,
  STORAGE_KEY,
  TIME_SLOTS,
  TREATMENTS,
  WA_NUMBER,
} from '../data/spaData';
import type {
  BookingFormInput,
  BookingRecord,
  BookingSummary,
  BookingValidationErrors,
} from '../types/spa';

export function getLocalIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOffsetIsoDate(daysFromToday: number, baseDate: Date = new Date()): string {
  const next = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + daysFromToday);
  return getLocalIsoDate(next);
}

export function formatDisplayDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const months = [
    'Jan',
    'Feb',
    'Mac',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Ogos',
    'Sep',
    'Okt',
    'Nov',
    'Dis',
  ];
  const monthIndex = Number(month) - 1;
  if (monthIndex < 0 || monthIndex > 11) return isoDate;
  return `${Number(day)} ${months[monthIndex]} ${year}`;
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function isValidMalaysianPhone(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  return /^(?:\+?60|0)1\d{8,9}$/.test(cleaned) || /^(?:\+?60|0)[3-9]\d{7,8}$/.test(cleaned);
}

export function calculateBookingSummary(
  treatmentId: string,
  includeIceBath: boolean
): BookingSummary {
  const treatment = TREATMENTS.find((item) => item.id === treatmentId) ?? TREATMENTS[2];
  const basePriceRm = treatment.priceRm;
  const addonPriceRm = includeIceBath ? ICE_BATH_ADDON.priceRm : 0;
  const totalPriceRm = basePriceRm + addonPriceRm;
  const depositRm = Math.round(totalPriceRm * DEPOSIT_PERCENT);
  const balanceRm = totalPriceRm - depositRm;
  const totalDurationMinutes =
    treatment.durationMinutes + (includeIceBath ? ICE_BATH_ADDON.durationMinutes : 0);

  return {
    treatment,
    basePriceRm,
    addonPriceRm,
    totalPriceRm,
    depositRm,
    balanceRm,
    totalDurationMinutes,
  };
}

export function isSlotBooked(
  bookings: BookingRecord[],
  date: string,
  timeSlotId: string
): boolean {
  return bookings.some(
    (booking) =>
      booking.date === date &&
      booking.timeSlotId === timeSlotId &&
      booking.status !== 'Dibatalkan'
  );
}

export function getAvailableSlotIds(bookings: BookingRecord[], date: string): string[] {
  return TIME_SLOTS.filter((slot) => !isSlotBooked(bookings, date, slot.id)).map(
    (slot) => slot.id
  );
}

export function validateBookingInput(
  input: BookingFormInput,
  existingBookings: BookingRecord[],
  todayIso: string = getLocalIsoDate()
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName = 'Sila masukkan nama penuh anda (minimum 2 aksara).';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Sila masukkan nombor WhatsApp atau telefon.';
  } else if (!isValidMalaysianPhone(input.phone)) {
    errors.phone = 'Format nombor telefon tidak sah (contoh: 012-3456789).';
  }

  if (input.area.trim().length < 3) {
    errors.area = 'Sila nyatakan kawasan kediaman di Kuala Lumpur / Lembah Klang.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'Sila pilih tarikh rawatan yang sah.';
  } else if (input.date < todayIso) {
    errors.date = 'Tarikh rawatan tidak boleh pada masa lampau.';
  }

  const slotExists = TIME_SLOTS.some((slot) => slot.id === input.timeSlotId);
  if (!slotExists) {
    errors.timeSlotId = 'Sila pilih slot masa rawatan.';
  } else if (input.date && isSlotBooked(existingBookings, input.date, input.timeSlotId)) {
    errors.timeSlotId = 'Slot ini telah ditempah. Sila pilih tarikh atau masa lain.';
  }

  if (!TREATMENTS.some((item) => item.id === input.treatmentId)) {
    errors.treatmentId = 'Sila pilih satu rawatan utama.';
  }

  if (!input.womenOnlyAgreed) {
    errors.womenOnlyAgreed = 'Sila sahkan sesi ini adalah untuk pelanggan wanita sahaja.';
  }

  return errors;
}

export function generateBookingReference(dateIso: string, existingBookings: BookingRecord[]): string {
  const compactDate = dateIso.replace(/-/g, '');
  const sameDayCount = existingBookings.filter((booking) => booking.date === dateIso).length;
  const sequence = String(sameDayCount + 1).padStart(2, '0');
  return `SMT-${compactDate}-${sequence}`;
}

export function createBookingRecord(
  input: BookingFormInput,
  existingBookings: BookingRecord[],
  now: Date = new Date()
): BookingRecord {
  const summary = calculateBookingSummary(input.treatmentId, input.includeIceBath);
  const slot = TIME_SLOTS.find((item) => item.id === input.timeSlotId) ?? TIME_SLOTS[0];
  const reference = generateBookingReference(input.date, existingBookings);

  return {
    id: `${reference}-${now.getTime()}`,
    reference,
    customerName: input.customerName.trim(),
    phone: input.phone.trim(),
    area: input.area.trim(),
    date: input.date,
    timeSlotId: slot.id,
    timeSlotLabel: slot.label,
    treatmentId: summary.treatment.id,
    treatmentName: summary.treatment.name,
    includeIceBath: input.includeIceBath,
    totalPriceRm: summary.totalPriceRm,
    depositRm: summary.depositRm,
    balanceRm: summary.balanceRm,
    totalDurationMinutes: summary.totalDurationMinutes,
    notes: input.notes.trim(),
    status: 'Menunggu Pengesahan',
    createdAt: now.toISOString(),
  };
}

export function buildWhatsAppMessage(record: BookingRecord): string {
  const addonText = record.includeIceBath
    ? 'Ya (+Mandi Air Batu & Limau Purut RM50)'
    : 'Tidak';
  const noteText = record.notes.trim() || '-';

  return [
    'Assalamualaikum Mak Teh, saya ingin menempah sesi rawatan Sentuhan Mak Teh:',
    '',
    `No. Rujukan: ${record.reference}`,
    `Nama: ${record.customerName}`,
    `Telefon: ${record.phone}`,
    `Kawasan: ${record.area}`,
    `Tarikh: ${formatDisplayDate(record.date)}`,
    `Masa: ${record.timeSlotLabel}`,
    `Rawatan: ${record.treatmentName}`,
    `Add-On Mandi Air Batu: ${addonText}`,
    `Tempoh Anggaran: ${record.totalDurationMinutes} minit`,
    `Anggaran Jumlah: RM${record.totalPriceRm} (Deposit pilihan RM${record.depositRm})`,
    `Nota: ${noteText}`,
  ].join('\n');
}

export function buildDirectWhatsAppUrl(
  message: string = 'Assalamualaikum Mak Teh, saya ingin bertanya tentang sesi rawatan Sentuhan Mak Teh.',
  waNumber: string = WA_NUMBER
): string {
  const digitsOnly = waNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrl(record: BookingRecord, waNumber: string = WA_NUMBER): string {
  return buildDirectWhatsAppUrl(buildWhatsAppMessage(record), waNumber);
}

export function loadStoredBookings(fallbackBookings: BookingRecord[]): BookingRecord[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallbackBookings;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackBookings;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallbackBookings;
    return parsed.filter(
      (item): item is BookingRecord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.reference === 'string' &&
        typeof item.date === 'string' &&
        typeof item.timeSlotId === 'string' &&
        typeof item.totalPriceRm === 'number'
    );
  } catch {
    return fallbackBookings;
  }
}

export function saveStoredBookings(bookings: BookingRecord[]): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
