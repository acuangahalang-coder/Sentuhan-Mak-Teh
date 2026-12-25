export type TreatmentCategory = 'urut' | 'reiki' | 'pakej';

export type FilterCategory = 'all' | 'urut' | 'reiki' | 'addon';

export interface Treatment {
  id: string;
  code: string;
  name: string;
  shortTag: string;
  description: string;
  durationMinutes: number;
  priceRm: number;
  detailNote: string;
  categories: Exclude<FilterCategory, 'all' | 'addon'>[];
  featured?: boolean;
}

export interface AddonService {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  priceRm: number;
  durationMinutes: number;
  benefits: string[];
}

export interface TimeSlotOption {
  id: string;
  label: string;
  shortLabel: string;
  window: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface CredentialItem {
  code: string;
  title: string;
  issuer: string;
  description: string;
  primary?: boolean;
}

export interface ArtistEndorsement {
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface TestimonialItem {
  initials: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type BookingStatus = 'Menunggu Pengesahan' | 'Disahkan' | 'Dibatalkan';

export interface BookingFormInput {
  customerName: string;
  phone: string;
  area: string;
  date: string;
  timeSlotId: string;
  treatmentId: string;
  includeIceBath: boolean;
  notes: string;
  womenOnlyAgreed: boolean;
}

export interface BookingValidationErrors {
  customerName?: string;
  phone?: string;
  area?: string;
  date?: string;
  timeSlotId?: string;
  treatmentId?: string;
  womenOnlyAgreed?: string;
}

export interface BookingSummary {
  treatment: Treatment;
  basePriceRm: number;
  addonPriceRm: number;
  totalPriceRm: number;
  depositRm: number;
  balanceRm: number;
  totalDurationMinutes: number;
}

export interface BookingRecord {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  area: string;
  date: string;
  timeSlotId: string;
  timeSlotLabel: string;
  treatmentId: string;
  treatmentName: string;
  includeIceBath: boolean;
  totalPriceRm: number;
  depositRm: number;
  balanceRm: number;
  totalDurationMinutes: number;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}
