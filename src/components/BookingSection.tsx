import { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, History } from 'lucide-react';
import {
  BUSINESS_INFO,
  COUNTRY_CODES,
  LOCATION_TYPES,
  SPA_SERVICES,
  THERAPISTS,
  TIME_SLOTS,
} from '../data/spaData';
import type {
  BookingFormValues,
  BookingRecord,
  BookingValidationErrors,
  DurationOption,
  LocationType,
} from '../types';
import { validateBookingForm } from '../utils/booking';

interface BookingSectionProps {
  values: BookingFormValues;
  onChange: (patch: Partial<BookingFormValues>) => void;
  onSubmitBooking: (values: BookingFormValues) => void;
  savedBookings: BookingRecord[];
  onReopenBooking: (record: BookingRecord) => void;
}

const DURATIONS: DurationOption[] = [60, 90, 120];

export function BookingSection({
  values,
  onChange,
  onSubmitBooking,
  savedBookings,
  onReopenBooking,
}: BookingSectionProps) {
  const [errors, setErrors] = useState<BookingValidationErrors>({});

  const selectedService = useMemo(
    () => SPA_SERVICES.find((item) => item.id === values.serviceId) ?? SPA_SERVICES[0],
    [values.serviceId]
  );

  const selectedTherapist = useMemo(
    () => THERAPISTS.find((item) => item.id === values.therapistId),
    [values.therapistId]
  );

  const handleLocationTypeChange = (locationType: LocationType) => {
    onChange({ locationType });
    if (errors.address) {
      setErrors((prev) => ({ ...prev, address: undefined }));
    }
  };

  const handleFieldChange = (patch: Partial<BookingFormValues>) => {
    onChange(patch);
    setErrors((prev) => {
      const next = { ...prev };
      if ('customerName' in patch) next.customerName = undefined;
      if ('phone' in patch) next.phone = undefined;
      if ('address' in patch) next.address = undefined;
      if ('date' in patch) next.date = undefined;
      if ('timeSlot' in patch) next.timeSlot = undefined;
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    onSubmitBooking(values);
  };

  const addressPlaceholder: Record<LocationType, string> = {
    Hotel: 'Contoh: Hotel Kempinski Kamar 1205, Jakarta Pusat',
    Rumah: 'Contoh: Jl. Kemang Raya No. 18, Jakarta Selatan',
    Apartemen: 'Contoh: Apartemen Sudirman Park Tower A Unit 14B',
    Kost: 'Contoh: Kost Eksklusif Menteng Kamar 203, Jakarta Pusat',
  };

  return (
    <section id="booking" className="border-b border-[#DCE6DE] bg-[#F7FAF7] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#2E7D32]">Booking Online 24 Jam</p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[#132219]">
            Pesan Massage Panggilan ke Lokasi Anda
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5F52] sm:text-base">
            Khusus panggilan ke hotel, rumah, apartemen, dan kost di wilayah DKI Jakarta &amp;
            sekitarnya. Isi formulir untuk mendapatkan kode booking dan konfirmasi WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#DCE6DE] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <span className="block text-sm font-semibold text-[#132219]">
                Jenis Lokasi Panggilan
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {LOCATION_TYPES.map((loc) => {
                  const active = values.locationType === loc.value;
                  return (
                    <button
                      key={loc.value}
                      type="button"
                      onClick={() => handleLocationTypeChange(loc.value)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-xl border px-3 py-3 text-center transition-colors ${
                        active
                          ? 'border-[#2E7D32] bg-[#2E7D32] text-white'
                          : 'border-[#DCE6DE] bg-[#F7FAF7] text-[#132219] hover:border-[#2E7D32]/60'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{loc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-semibold text-[#132219]"
                >
                  Pilih Layanan Massage
                </label>
                <select
                  id="booking-service"
                  value={values.serviceId}
                  onChange={(event) => handleFieldChange({ serviceId: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                >
                  {SPA_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#132219]">Durasi Sesi</span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {DURATIONS.map((duration) => {
                    const active = values.duration === duration;
                    return (
                      <button
                        key={duration}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFieldChange({ duration })}
                        className={`cursor-pointer rounded-lg border px-3 py-2.5 text-sm font-semibold tabular-nums transition-colors ${
                          active
                            ? 'border-[#2E7D32] bg-[#2E7D32] text-white'
                            : 'border-[#DCE6DE] bg-[#F7FAF7] text-[#132219] hover:border-[#2E7D32]'
                        }`}
                      >
                        {duration} mnt
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-therapist"
                  className="block text-sm font-semibold text-[#132219]"
                >
                  Pilihan Terapis
                </label>
                <select
                  id="booking-therapist"
                  value={values.therapistId}
                  onChange={(event) => handleFieldChange({ therapistId: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                >
                  <option value="auto">Rekomendasi Terdekat (Tercepat)</option>
                  {THERAPISTS.map((therapist) => (
                    <option key={therapist.id} value={therapist.id}>
                      {therapist.name} ({therapist.specialty} · {therapist.gender})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-date" className="block text-sm font-semibold text-[#132219]">
                  Tanggal Reservasi
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={values.date}
                  onChange={(event) => handleFieldChange({ date: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] tabular-nums transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                />
                {errors.date && <p className="mt-1 text-xs text-red-700">{errors.date}</p>}
              </div>

              <div>
                <label htmlFor="booking-time" className="block text-sm font-semibold text-[#132219]">
                  Waktu Kedatangan
                </label>
                <select
                  id="booking-time"
                  value={values.timeSlot}
                  onChange={(event) => handleFieldChange({ timeSlot: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && <p className="mt-1 text-xs text-red-700">{errors.timeSlot}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-name" className="block text-sm font-semibold text-[#132219]">
                  Nama Lengkap
                </label>
                <input
                  id="booking-name"
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  value={values.customerName}
                  onChange={(event) => handleFieldChange({ customerName: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-red-700">{errors.customerName}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#132219]">
                  Nomor WhatsApp Aktif
                </label>
                <div className="mt-1.5 flex gap-2">
                  <select
                    aria-label="Kode negara telepon"
                    value={values.countryCode}
                    onChange={(event) => handleFieldChange({ countryCode: event.target.value })}
                    className="w-28 shrink-0 rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-2.5 py-2.5 text-sm text-[#132219] tabular-nums focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                  >
                    {COUNTRY_CODES.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="81234567890"
                    value={values.phone}
                    onChange={(event) => handleFieldChange({ phone: event.target.value })}
                    className="w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] tabular-nums transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-address"
                  className="block text-sm font-semibold text-[#132219]"
                >
                  Alamat Lengkap ({values.locationType}) — DKI Jakarta &amp; Sekitarnya
                </label>
                <textarea
                  id="booking-address"
                  rows={2}
                  placeholder={addressPlaceholder[values.locationType]}
                  value={values.address}
                  onChange={(event) => handleFieldChange({ address: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                />
                {errors.address && <p className="mt-1 text-xs text-red-700">{errors.address}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#132219]">
                  Catatan Tambahan <span className="font-normal text-[#64796B]">(opsional)</span>
                </label>
                <input
                  id="booking-notes"
                  type="text"
                  placeholder="Contoh: Tekanan sedang, fokus bahu kanan, aroma eucalyptus"
                  value={values.notes}
                  onChange={(event) => handleFieldChange({ notes: event.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-3.5 py-2.5 text-sm text-[#132219] transition-colors focus:border-[#2E7D32] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2E7D32] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#236327]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Konfirmasi Booking Sekarang
            </button>
          </form>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#DCE6DE] bg-[#102016] p-6 text-white sm:p-7">
              <p className="text-xs font-medium text-[#A5D6A7]">Ringkasan Reservasi Panggilan</p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white">
                {selectedService.name}
              </h3>

              <dl className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Jenis Lokasi</dt>
                  <dd className="text-right font-medium">Panggilan {values.locationType}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Cakupan Wilayah</dt>
                  <dd className="text-right font-medium">DKI Jakarta &amp; Sekitarnya</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Durasi</dt>
                  <dd className="text-right font-medium tabular-nums">{values.duration} menit</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Terapis</dt>
                  <dd className="text-right font-medium">
                    {selectedTherapist ? selectedTherapist.name : 'Rekomendasi Terdekat'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/70">Jadwal</dt>
                  <dd className="text-right font-medium tabular-nums">
                    {values.date} · {values.timeSlot}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/15 pt-3">
                  <dt className="text-white/70">Informasi Layanan</dt>
                  <dd className="text-right font-medium text-[#A5D6A7]">
                    Konfirmasi via WhatsApp
                  </dd>
                </div>
              </dl>

              <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5D6A7]" aria-hidden="true" />
                  Khusus panggilan hotel, rumah, apartemen &amp; kost 24 jam
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5D6A7]" aria-hidden="true" />
                  Admin WhatsApp {BUSINESS_INFO.whatsappDisplay} merespon cepat
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5D6A7]" aria-hidden="true" />
                  Gratis reschedule hingga 1 jam sebelum jadwal
                </li>
              </ul>
            </div>

            {savedBookings.length > 0 && (
              <div className="rounded-2xl border border-[#DCE6DE] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#132219]">
                  <History className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
                  <span>Riwayat Booking Anda ({savedBookings.length})</span>
                </div>
                <ul className="mt-3 divide-y divide-[#EEF4EF]">
                  {savedBookings.slice(0, 3).map((booking) => (
                    <li
                      key={booking.bookingCode}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#132219]">
                          {booking.serviceName}
                        </p>
                        <p className="truncate text-xs text-[#64796B] tabular-nums">
                          {booking.bookingCode} · Panggilan {booking.locationType} ·{' '}
                          {booking.duration} mnt
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onReopenBooking(booking)}
                        className="cursor-pointer whitespace-nowrap shrink-0 text-xs font-semibold text-[#2E7D32] hover:underline"
                      >
                        Lihat
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
