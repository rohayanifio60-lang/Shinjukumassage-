import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';
import type { DurationOption, ServiceCategory } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceId: string, duration: DurationOption) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Semua',
  'Tradisional & Jepang',
  'Relaksasi & Aromaterapi',
  'Refleksi & Express',
];

const DURATIONS: DurationOption[] = [60, 90, 120];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Semua');
  const [selectedDurations, setSelectedDurations] = useState<Record<string, DurationOption>>(() => {
    const initial: Record<string, DurationOption> = {};
    for (const service of SPA_SERVICES) {
      initial[service.id] = service.popularDuration;
    }
    return initial;
  });

  const filteredServices =
    activeCategory === 'Semua'
      ? SPA_SERVICES
      : SPA_SERVICES.filter((item) => item.category === activeCategory);

  const handleDurationChange = (serviceId: string, duration: DurationOption) => {
    setSelectedDurations((prev) => ({ ...prev, [serviceId]: duration }));
  };

  return (
    <section id="layanan" className="border-b border-[#DCE6DE] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#2E7D32]">Layanan Panggilan 24 Jam</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[#132219]">
              Pilihan Terapi untuk Kenyamanan Anda
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5F52] sm:text-base">
              Khusus layanan panggilan ke hotel, rumah, apartemen, dan kost di wilayah DKI Jakarta
              &amp; sekitarnya. Pilih jenis terapi dan durasi sesi sesuai kebutuhan tubuh Anda.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EEF4EF] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#132219] shadow-sm'
                      : 'text-[#4A5F52] hover:text-[#132219]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const currentDuration = selectedDurations[service.id] ?? service.popularDuration;
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE6DE] bg-[#F7FAF7] p-6 transition-colors hover:border-[#2E7D32]/50"
              >
                <div>
                  <p className="text-xs text-[#64796B] tabular-nums">
                    {service.code} · {service.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#132219]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5F52]">{service.summary}</p>

                  <p className="mt-4 text-xs text-[#64796B]">
                    {service.benefits.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#DCE6DE] pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#4A5F52]">Pilih Durasi</span>
                    <div
                      className="inline-flex items-center gap-1 rounded-lg bg-[#E3EFE4] p-1"
                      role="group"
                      aria-label={`Pilih durasi untuk ${service.name}`}
                    >
                      {DURATIONS.map((duration) => {
                        const isSelected = currentDuration === duration;
                        return (
                          <button
                            key={duration}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleDurationChange(service.id, duration)}
                            className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                              isSelected
                                ? 'bg-[#2E7D32] text-white'
                                : 'text-[#236327] hover:bg-white/60'
                            }`}
                          >
                            {duration}m
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs text-[#64796B]">
                    Konfirmasi ketersediaan &amp; detail sesi via WhatsApp
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.id, currentDuration)}
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#2E7D32] bg-white px-4 py-2.5 text-sm font-semibold text-[#2E7D32] transition-colors hover:bg-[#2E7D32] hover:text-white"
                  >
                    Pilih Layanan Ini
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
