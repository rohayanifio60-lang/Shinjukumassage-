import { BUSINESS_INFO, SPA_SERVICES, THERAPISTS } from '../data/spaData';
import type {
  BookingFormValues,
  BookingRecord,
  BookingValidationErrors,
} from '../types';

export const BOOKING_STORAGE_KEY = 'shinjuku_massage_bookings_v2';

export function maskPhoneNumber(countryCode: string, rawPhone: string): string {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (!digitsOnly) {
    return `${countryCode} ***`;
  }
  const normalized = digitsOnly.startsWith('0') ? digitsOnly.slice(1) : digitsOnly;
  const visiblePrefix = normalized.slice(0, Math.min(4, Math.max(2, normalized.length - 3)));
  return `${countryCode} ${visiblePrefix}***`;
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.customerName.trim() || values.customerName.trim().length < 2) {
    errors.customerName = 'Mohon isi nama lengkap minimal 2 karakter.';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Nomor WhatsApp harus berisi 7–15 digit angka.';
  }

  if (values.address.trim().length < 8) {
    errors.address = `Mohon lengkapi nama ${values.locationType.toLowerCase()}, nomor kamar/unit, dan alamat di DKI Jakarta atau sekitarnya.`;
  }

  if (!values.date.trim()) {
    errors.date = 'Pilih tanggal reservasi.';
  }

  if (!values.timeSlot.trim()) {
    errors.timeSlot = 'Pilih jam kedatangan atau opsi segera.';
  }

  return errors;
}

export function generateBookingCode(seed?: number): string {
  const randomPart =
    typeof seed === 'number'
      ? (Math.abs(Math.floor(seed)) % 9000) + 1000
      : Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `SHJ-${year}-${randomPart}`;
}

export function buildBookingRecord(values: BookingFormValues, codeSeed?: number): BookingRecord {
  const service = SPA_SERVICES.find((item) => item.id === values.serviceId) ?? SPA_SERVICES[0];
  const therapist = THERAPISTS.find((item) => item.id === values.therapistId);

  return {
    ...values,
    customerName: values.customerName.trim(),
    phone: values.phone.trim(),
    address: values.address.trim(),
    notes: values.notes.trim(),
    bookingCode: generateBookingCode(codeSeed),
    serviceName: service.name,
    therapistName: therapist ? therapist.name : 'Rekomendasi Terbaik (Tersedia Tercepat)',
    maskedPhone: maskPhoneNumber(values.countryCode, values.phone),
    createdAt: new Date().toISOString(),
  };
}

export function buildWhatsAppBookingUrl(record: BookingRecord): string {
  const lines = [
    `Halo Shinjuku Massage, saya ingin konfirmasi panggilan 24 jam:`,
    `Kode Booking: ${record.bookingCode}`,
    `Nama: ${record.customerName}`,
    `Nomor: ${record.countryCode} ${record.phone}`,
    `Jenis Lokasi: Panggilan ${record.locationType}`,
    `Alamat: ${record.address}`,
    `Layanan: ${record.serviceName} (${record.duration} menit)`,
    `Terapis: ${record.therapistName}`,
    `Jadwal: ${record.date} · ${record.timeSlot}`,
    record.notes ? `Catatan: ${record.notes}` : '',
    `Mohon konfirmasi ketersediaan terapis dan informasi tarif.`,
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS_INFO.whatsappE164}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const text =
    customMessage ??
    'Halo Shinjuku Massage Jakarta, saya ingin bertanya ketersediaan terapis panggilan 24 jam untuk area DKI Jakarta & sekitarnya.';
  return `https://wa.me/${BUSINESS_INFO.whatsappE164}?text=${encodeURIComponent(text)}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function loadSavedBookings(): BookingRecord[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(records: BookingRecord[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(records.slice(0, 15)));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}
