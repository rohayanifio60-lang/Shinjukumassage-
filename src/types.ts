export type ServiceCategory =
  | 'Semua'
  | 'Tradisional & Jepang'
  | 'Relaksasi & Aromaterapi'
  | 'Refleksi & Express';

export type DurationOption = 60 | 90 | 120;

export type LocationType = 'Hotel' | 'Rumah' | 'Apartemen' | 'Kost';

export interface SpaService {
  id: string;
  code: string;
  name: string;
  category: Exclude<ServiceCategory, 'Semua'>;
  summary: string;
  benefits: string[];
  popularDuration: DurationOption;
  image?: string;
}

export type TherapistSpecialty = 'Semua' | 'Shiatsu' | 'Aromaterapi' | 'Deep Tissue' | 'Refleksi';

export interface Therapist {
  id: string;
  name: string;
  initials: string;
  gender: 'Perempuan' | 'Laki-laki';
  specialty: Exclude<TherapistSpecialty, 'Semua'>;
  roleTitle: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  languages: string;
  availability: string;
  portrait: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Ruangan' | 'Ritual' | 'Aromaterapi' | 'Lounge';
  caption: string;
  image: string;
  aspectClass: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  origin: string;
  serviceTaken: string;
  therapistName: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export interface CountryCodeOption {
  code: string;
  label: string;
  country: string;
  flag: string;
}

export interface LiveOrderItem {
  id: string;
  maskedPhone: string;
  country: string;
  serviceName: string;
  duration: DurationOption;
  therapistName: string;
  modeLabel: string;
  timeAgo: string;
  isUserBooking?: boolean;
}

export interface BookingFormValues {
  locationType: LocationType;
  serviceId: string;
  duration: DurationOption;
  therapistId: string;
  date: string;
  timeSlot: string;
  customerName: string;
  countryCode: string;
  phone: string;
  address: string;
  notes: string;
}

export interface BookingRecord extends BookingFormValues {
  bookingCode: string;
  serviceName: string;
  therapistName: string;
  maskedPhone: string;
  createdAt: string;
}

export interface BookingValidationErrors {
  customerName?: string;
  phone?: string;
  address?: string;
  date?: string;
  timeSlot?: string;
}
