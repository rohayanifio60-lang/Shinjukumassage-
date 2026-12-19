import { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { BookingSuccessModal } from './components/BookingSuccessModal';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LiveOrderNotice } from './components/LiveOrderNotice';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TherapistsSection } from './components/TherapistsSection';
import { INITIAL_LIVE_ORDERS, SPA_SERVICES, TIME_SLOTS } from './data/spaData';
import type {
  BookingFormValues,
  BookingRecord,
  DurationOption,
  LiveOrderItem,
} from './types';
import {
  buildBookingRecord,
  getTodayIsoDate,
  loadSavedBookings,
  saveBookings,
} from './utils/booking';

export default function App() {
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>(() => loadSavedBookings());
  const [liveOrders, setLiveOrders] = useState<LiveOrderItem[]>(INITIAL_LIVE_ORDERS);
  const [activeSuccessModal, setActiveSuccessModal] = useState<BookingRecord | null>(null);

  const [bookingValues, setBookingValues] = useState<BookingFormValues>({
    locationType: 'Hotel',
    serviceId: SPA_SERVICES[0].id,
    duration: 90,
    therapistId: 'auto',
    date: getTodayIsoDate(),
    timeSlot: TIME_SLOTS[0],
    customerName: '',
    countryCode: '+62',
    phone: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    saveBookings(savedBookings);
  }, [savedBookings]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceId: string, duration: DurationOption) => {
    setBookingValues((prev) => ({ ...prev, serviceId, duration }));
    scrollToBooking();
  };

  const handleSelectTherapist = (therapistId: string) => {
    setBookingValues((prev) => ({ ...prev, therapistId }));
    scrollToBooking();
  };

  const handleBookingChange = (patch: Partial<BookingFormValues>) => {
    setBookingValues((prev) => ({ ...prev, ...patch }));
  };

  const handleSubmitBooking = (values: BookingFormValues) => {
    const newRecord = buildBookingRecord(values);
    setSavedBookings((prev) => [newRecord, ...prev]);

    const newLiveOrder: LiveOrderItem = {
      id: newRecord.bookingCode,
      maskedPhone: newRecord.maskedPhone,
      country: 'DKI Jakarta',
      serviceName: newRecord.serviceName,
      duration: newRecord.duration,
      therapistName: newRecord.therapistName,
      modeLabel: `Panggilan ${values.locationType}`,
      timeAgo: 'Baru saja',
      isUserBooking: true,
    };
    setLiveOrders((prev) => [newLiveOrder, ...prev.slice(0, 11)]);
    setActiveSuccessModal(newRecord);
  };

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#132219]">
      <LiveOrderNotice orders={liveOrders} onOrderClick={scrollToBooking} />
      <Header onBookClick={scrollToBooking} />

      <main>
        <HeroSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <TherapistsSection
          selectedTherapistId={bookingValues.therapistId}
          onSelectTherapist={handleSelectTherapist}
        />
        <GallerySection />
        <BookingSection
          values={bookingValues}
          onChange={handleBookingChange}
          onSubmitBooking={handleSubmitBooking}
          savedBookings={savedBookings}
          onReopenBooking={(record) => setActiveSuccessModal(record)}
        />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTopButton />
      <FloatingWhatsApp />

      <BookingSuccessModal
        record={activeSuccessModal}
        onClose={() => setActiveSuccessModal(null)}
      />
    </div>
  );
}
