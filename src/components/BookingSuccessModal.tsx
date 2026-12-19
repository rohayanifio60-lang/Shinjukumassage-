import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, X } from 'lucide-react';
import type { BookingRecord } from '../types';
import { buildWhatsAppBookingUrl } from '../utils/booking';

interface BookingSuccessModalProps {
  record: BookingRecord | null;
  onClose: () => void;
}

export function BookingSuccessModal({ record, onClose }: BookingSuccessModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!record) return;
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) {
    return null;
  }

  const whatsappUrl = buildWhatsAppBookingUrl(record);

  const handleCopyDetails = async () => {
    const summaryText = [
      `Shinjuku Massage — Konfirmasi Panggilan 24 Jam`,
      `Kode: ${record.bookingCode}`,
      `Nama: ${record.customerName}`,
      `Jenis Lokasi: Panggilan ${record.locationType}`,
      `Alamat: ${record.address}`,
      `Layanan: ${record.serviceName} (${record.duration} menit)`,
      `Terapis: ${record.therapistName}`,
      `Jadwal: ${record.date} · ${record.timeSlot}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-success-title"
      data-testid="booking-success-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102016]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative w-full max-w-lg rounded-2xl border border-[#DCE6DE] bg-white p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pop-up pemesanan berhasil"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#64796B] transition-colors hover:bg-[#EEF4EF] hover:text-[#132219]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E3EFE4] text-[#2E7D32]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#2E7D32]">Reservasi Panggilan Diterima</p>
            <h3
              id="booking-success-title"
              className="font-serif text-2xl font-semibold text-[#132219]"
            >
              Pemesanan Berhasil!
            </h3>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4A5F52]">
          Terima kasih, <strong className="font-semibold text-[#132219]">{record.customerName}</strong>.
          Permintaan panggilan Anda telah dicatat. Silakan kirim konfirmasi ke WhatsApp kami agar
          terapis segera diberangkatkan ke lokasi Anda.
        </p>

        <dl className="mt-5 space-y-2.5 rounded-xl border border-[#DCE6DE] bg-[#F7FAF7] p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Kode Booking</dt>
            <dd className="font-semibold text-[#2E7D32] tabular-nums">{record.bookingCode}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Jenis Lokasi</dt>
            <dd className="text-right font-medium text-[#132219]">
              Panggilan {record.locationType}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Layanan</dt>
            <dd className="text-right font-medium text-[#132219]">
              {record.serviceName} ({record.duration} mnt)
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Terapis</dt>
            <dd className="text-right font-medium text-[#132219]">{record.therapistName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Nomor Tamu</dt>
            <dd className="text-right font-medium text-[#132219] tabular-nums">
              {record.countryCode} {record.phone}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Jadwal</dt>
            <dd className="text-right font-medium text-[#132219] tabular-nums">
              {record.date} · {record.timeSlot}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#64796B]">Alamat</dt>
            <dd className="text-right font-medium text-[#132219]">{record.address}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#2E7D32] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#236327]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Konfirmasi via WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopyDetails}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#DCE6DE] bg-white px-4 py-3 text-sm font-semibold text-[#132219] transition-colors hover:border-[#2E7D32] hover:text-[#2E7D32]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Salin Detail
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
