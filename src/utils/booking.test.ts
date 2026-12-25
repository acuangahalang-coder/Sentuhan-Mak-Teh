import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDirectWhatsAppUrl,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateBookingSummary,
  createBookingRecord,
  formatDisplayDate,
  getAvailableSlotIds,
  isSlotBooked,
  isValidMalaysianPhone,
  validateBookingInput,
} from './booking';
import type { BookingFormInput, BookingRecord } from '../types/spa';

const sampleExisting: BookingRecord[] = [
  {
    id: 'bk-1',
    reference: 'SMT-20261226-01',
    customerName: 'Puan Nurul',
    phone: '019-8234410',
    area: 'TTDI',
    date: '2026-12-26',
    timeSlotId: 'pagi',
    timeSlotLabel: 'Pagi (9:30 AM - 12:00 PM)',
    treatmentId: 'pakej-diraja',
    treatmentName: 'Pakej Diraja: Urut + Aura Reiki',
    includeIceBath: true,
    totalPriceRm: 330,
    depositRm: 66,
    balanceRm: 264,
    totalDurationMinutes: 150,
    notes: '',
    status: 'Disahkan',
    createdAt: '2026-12-25T00:00:00.000Z',
  },
];

test('calculateBookingSummary calculates prices, deposit, balance, and duration accurately', () => {
  const reikiOnly = calculateBookingSummary('aura-reiki', false);
  assert.equal(reikiOnly.totalPriceRm, 180);
  assert.equal(reikiOnly.totalDurationMinutes, 60);
  assert.equal(reikiOnly.depositRm, 36);
  assert.equal(reikiOnly.balanceRm, 144);

  const royalWithAddon = calculateBookingSummary('pakej-diraja', true);
  assert.equal(royalWithAddon.basePriceRm, 280);
  assert.equal(royalWithAddon.addonPriceRm, 50);
  assert.equal(royalWithAddon.totalPriceRm, 330);
  assert.equal(royalWithAddon.totalDurationMinutes, 150);
  assert.equal(royalWithAddon.depositRm, 66);
  assert.equal(royalWithAddon.balanceRm, 264);
});

test('isValidMalaysianPhone accepts valid local and +60 numbers and rejects invalid ones', () => {
  assert.equal(isValidMalaysianPhone('012-3456789'), true);
  assert.equal(isValidMalaysianPhone('+60198881234'), true);
  assert.equal(isValidMalaysianPhone('011 2345 6789'), true);
  assert.equal(isValidMalaysianPhone('12345'), false);
  assert.equal(isValidMalaysianPhone('abc-defg'), false);
});

test('slot availability ignores cancelled bookings and flags active bookings', () => {
  assert.equal(isSlotBooked(sampleExisting, '2026-12-26', 'pagi'), true);
  assert.equal(isSlotBooked(sampleExisting, '2026-12-26', 'petang'), false);
  assert.deepEqual(getAvailableSlotIds(sampleExisting, '2026-12-26'), ['petang', 'malam']);

  const cancelledList: BookingRecord[] = [
    { ...sampleExisting[0], status: 'Dibatalkan' },
  ];
  assert.equal(isSlotBooked(cancelledList, '2026-12-26', 'pagi'), false);
  assert.deepEqual(getAvailableSlotIds(cancelledList, '2026-12-26'), ['pagi', 'petang', 'malam']);
});

test('validateBookingInput catches missing fields, past dates, and conflicting slots', () => {
  const emptyInput: BookingFormInput = {
    customerName: ' ',
    phone: '',
    area: 'KL',
    date: '2026-12-20',
    timeSlotId: 'pagi',
    treatmentId: 'pakej-diraja',
    includeIceBath: false,
    notes: '',
    womenOnlyAgreed: false,
  };
  const errs = validateBookingInput(emptyInput, sampleExisting, '2026-12-25');
  assert.ok(errs.customerName);
  assert.ok(errs.phone);
  assert.ok(errs.area);
  assert.ok(errs.date);
  assert.ok(errs.womenOnlyAgreed);

  const conflictInput: BookingFormInput = {
    customerName: 'Puan Aisyah',
    phone: '012-3456789',
    area: 'Bangsar',
    date: '2026-12-26',
    timeSlotId: 'pagi',
    treatmentId: 'urut-tradisional',
    includeIceBath: false,
    notes: '',
    womenOnlyAgreed: true,
  };
  const conflictErrs = validateBookingInput(conflictInput, sampleExisting, '2026-12-25');
  assert.ok(conflictErrs.timeSlotId);
});

test('createBookingRecord and buildWhatsAppUrl produce sequential ref and encoded message', () => {
  const validInput: BookingFormInput = {
    customerName: 'Puan Aisyah',
    phone: '012-3456789',
    area: 'Bangsar',
    date: '2026-12-26',
    timeSlotId: 'petang',
    treatmentId: 'urut-tradisional',
    includeIceBath: true,
    notes: 'Sakit bahu kanan',
    womenOnlyAgreed: true,
  };

  const record = createBookingRecord(
    validInput,
    sampleExisting,
    new Date('2026-12-25T10:00:00.000Z')
  );
  assert.equal(record.reference, 'SMT-20261226-02');
  assert.equal(record.totalPriceRm, 200);
  assert.equal(record.totalDurationMinutes, 120);
  assert.equal(record.status, 'Menunggu Pengesahan');

  const msg = buildWhatsAppMessage(record);
  assert.match(msg, /SMT-20261226-02/);
  assert.match(msg, /Puan Aisyah/);
  assert.match(msg, /Mandi Air Batu/);
  assert.equal(formatDisplayDate('2026-12-26'), '26 Dis 2026');

  const url = buildWhatsAppUrl(record);
  assert.ok(url.startsWith('https://wa.me/601123853528?text='));
  assert.ok(url.includes(encodeURIComponent('SMT-20261226-02')));

  const directUrl = buildDirectWhatsAppUrl();
  assert.ok(directUrl.startsWith('https://wa.me/601123853528?text='));
  assert.ok(directUrl.includes(encodeURIComponent('Assalamualaikum Mak Teh')));
});
