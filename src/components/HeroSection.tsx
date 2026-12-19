import { useState } from 'react';
import { ArrowRight, Clock, MapPin, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE_PATH } from '../data/spaData';

interface HeroSectionProps {
  onBookClick: () => void;
}

const PROOF_METRICS = [
  { label: 'Jam Operasional', value: '24 Jam', detail: 'Senin – Minggu tanpa libur' },
  { label: 'Khusus Panggilan', value: '4 Lokasi', detail: 'Hotel, rumah, apartemen & kost' },
  { label: 'Cakupan Wilayah', value: 'DKI Jakarta', detail: 'Serta area sekitarnya' },
  { label: 'Kepuasan Tamu', value: '4.9 / 5', detail: 'Konfirmasi cepat via WhatsApp' },
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="beranda" className="border-b border-[#DCE6DE] bg-[#F7FAF7]">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium text-[#2E7D32]">
              Panggilan 24 Jam · DKI Jakarta &amp; Sekitarnya
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#132219]">
              Massage Panggilan 24 Jam Langsung ke Lokasi Anda
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5F52]">
              Layanan pijat shiatsu, aromaterapi minyak herbal, dan terapi batu hangat khusus
              panggilan ke <strong>hotel, rumah, apartemen, dan kost</strong> di seluruh wilayah DKI
              Jakarta &amp; sekitarnya.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2E7D32] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#236327] whitespace-nowrap shrink-0"
              >
                Pesan Panggilan Sekarang
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#layanan"
                className="inline-flex items-center py-3 text-sm font-semibold text-[#132219] underline decoration-[#C5DFC7] underline-offset-4 transition-colors hover:text-[#2E7D32] hover:decoration-[#2E7D32] whitespace-nowrap shrink-0"
              >
                Lihat Layanan
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-2 border-t border-[#DCE6DE] pt-5 text-sm text-[#4A5F52]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                <span>{BUSINESS_INFO.shortAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                <span>
                  WhatsApp 24 jam:{' '}
                  <strong className="font-semibold tabular-nums text-[#132219]">
                    {BUSINESS_INFO.whatsappDisplay}
                  </strong>
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#DCE6DE] bg-[#E3EFE4] sm:min-h-[380px] lg:min-h-[460px]">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Suasana relaksasi ala Jepang Shinjuku Massage untuk layanan panggilan hotel, rumah, apartemen, dan kost di DKI Jakarta"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#E3EFE4] to-[#C5DFC7] p-8 text-center">
                  <ShieldCheck className="h-10 w-10 text-[#236327]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-2xl font-semibold text-[#132219]">
                    Shinjuku Massage
                  </p>
                  <p className="mt-1 text-sm text-[#4A5F52]">{BUSINESS_INFO.shortAddress}</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102016]/75 via-[#102016]/25 to-transparent p-5 pr-28 sm:p-6">
                <div className="flex items-center justify-between gap-4 text-white">
                  <div>
                    <p className="text-sm font-semibold">Khusus Panggilan Hotel, Rumah, Apartemen &amp; Kost</p>
                    <p className="text-xs text-white/85">Terapis membawa perlengkapan &amp; minyak herbal steril</p>
                  </div>
                  <div className="hidden items-center gap-1.5 text-sm font-semibold sm:flex tabular-nums">
                    <Star className="h-4 w-4 fill-current text-[#A5D6A7]" aria-hidden="true" />
                    <span>4.9 / 5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#DCE6DE] pt-8 md:grid-cols-4">
          {PROOF_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-serif text-2xl font-semibold text-[#132219] tabular-nums sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#132219]">{item.label}</p>
              <p className="mt-0.5 text-xs text-[#64796B]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
