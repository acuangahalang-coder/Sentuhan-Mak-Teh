import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { CredentialsSection } from './components/CredentialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ProofSection } from './components/ProofSection';
import { ServicesSection } from './components/ServicesSection';
import { createSeedBookings } from './data/spaData';
import type { BookingFormInput, BookingRecord } from './types/spa';
import {
  createBookingRecord,
  getOffsetIsoDate,
  loadStoredBookings,
  saveStoredBookings,
} from './utils/booking';

export default function App() {
  const tomorrowIso = useMemo(() => getOffsetIsoDate(1), []);
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadStoredBookings(createSeedBookings(tomorrowIso))
  );
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>('pakej-diraja');
  const [includeIceBath, setIncludeIceBath] = useState<boolean>(false);

  useEffect(() => {
    saveStoredBookings(bookings);
  }, [bookings]);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTreatmentFromCard = (treatmentId: string) => {
    setSelectedTreatmentId(treatmentId);
    scrollToBooking();
  };

  const handleToggleIceBathFromCard = () => {
    setIncludeIceBath(true);
    scrollToBooking();
  };

  const handleCreateBooking = (input: BookingFormInput): BookingRecord => {
    const newRecord = createBookingRecord(input, bookings);
    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId ? { ...item, status: 'Dibatalkan' } : item
      )
    );
  };

  const activeBookingCount = bookings.filter((b) => b.status !== 'Dibatalkan').length;

  return (
    <div className="min-h-screen bg-obsidian text-mist">
      <Navbar activeBookingCount={activeBookingCount} />

      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <div className="spa-divider" aria-hidden="true" />
        <ServicesSection
          selectedTreatmentId={selectedTreatmentId}
          includeIceBath={includeIceBath}
          onSelectTreatment={handleSelectTreatmentFromCard}
          onToggleIceBath={handleToggleIceBathFromCard}
        />
        <CredentialsSection />
        <ProofSection />
        <BookingSection
          bookings={bookings}
          selectedTreatmentId={selectedTreatmentId}
          includeIceBath={includeIceBath}
          onTreatmentChange={setSelectedTreatmentId}
          onIceBathChange={setIncludeIceBath}
          onCreateBooking={handleCreateBooking}
          onCancelBooking={handleCancelBooking}
          defaultDate={tomorrowIso}
        />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
