import { useState } from 'react';
import { Clock, Star } from 'lucide-react';
import { THERAPISTS } from '../data/spaData';
import type { Therapist, TherapistSpecialty } from '../types';

interface TherapistsSectionProps {
  selectedTherapistId: string;
  onSelectTherapist: (therapistId: string) => void;
}

const SPECIALTIES: TherapistSpecialty[] = [
  'Semua',
  'Shiatsu',
  'Aromaterapi',
  'Deep Tissue',
  'Refleksi',
];

function TherapistVisual({ therapist }: { therapist: Therapist }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#E3EFE4]">
      {!imgFailed ? (
        <img
          src={therapist.portrait}
          alt={`Potret ${therapist.name}, ${therapist.roleTitle}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#E3EFE4] to-[#C5DFC7] font-serif text-5xl font-semibold text-[#1B4B1F]">
          {therapist.initials}
        </div>
      )}
    </div>
  );
}

export function TherapistsSection({
  selectedTherapistId,
  onSelectTherapist,
}: TherapistsSectionProps) {
  const [specialtyFilter, setSpecialtyFilter] = useState<TherapistSpecialty>('Semua');

  const visibleTherapists =
    specialtyFilter === 'Semua'
      ? THERAPISTS
      : THERAPISTS.filter((item) => item.specialty === specialtyFilter);

  const showAutoCard = specialtyFilter === 'Semua';

  return (
    <section id="terapis" className="border-b border-[#DCE6DE] bg-[#F7FAF7] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#2E7D32]">Tim Profesional</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[#132219]">
              Pilihan Terapis Berpengalaman
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5F52] sm:text-base">
              Seluruh terapis siap datang ke hotel, rumah, apartemen, dan kost Anda di seluruh DKI
              Jakarta &amp; sekitarnya dengan perlengkapan bersih dan terawat.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter keahlian terapis"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E3EFE4] p-1"
          >
            {SPECIALTIES.map((specialty) => {
              const active = specialtyFilter === specialty;
              return (
                <button
                  key={specialty}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSpecialtyFilter(specialty)}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#132219] shadow-sm'
                      : 'text-[#236327] hover:text-[#132219]'
                  }`}
                >
                  {specialty}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTherapists.map((therapist) => {
            const isSelected = selectedTherapistId === therapist.id;
            return (
              <article
                key={therapist.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-colors ${
                  isSelected
                    ? 'border-[#2E7D32] ring-1 ring-[#2E7D32]'
                    : 'border-[#DCE6DE] hover:border-[#2E7D32]/40'
                }`}
              >
                <div>
                  <TherapistVisual therapist={therapist} />

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#132219]">
                        {therapist.name}
                      </h3>
                      <p className="text-xs font-medium text-[#2E7D32]">{therapist.roleTitle}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#132219] tabular-nums shrink-0">
                      <Star className="h-3.5 w-3.5 fill-current text-[#2E7D32]" aria-hidden="true" />
                      <span>{therapist.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5F52]">{therapist.bio}</p>

                  <p className="mt-3 text-xs text-[#64796B] tabular-nums">
                    {therapist.experienceYears} thn pengalaman · {therapist.gender} ·{' '}
                    {therapist.availability}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTherapist(therapist.id)}
                  className={`mt-5 w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#2E7D32] text-white'
                      : 'border border-[#DCE6DE] bg-[#F7FAF7] text-[#132219] hover:border-[#2E7D32] hover:text-[#2E7D32]'
                  }`}
                >
                  {isSelected ? 'Terapis Dipilih' : `Pilih ${therapist.name.split(' ')[0]}`}
                </button>
              </article>
            );
          })}

          {showAutoCard && (
            <article className="flex flex-col justify-between rounded-2xl border border-[#1B4B1F] bg-[#102016] p-6 text-white">
              <div className="flex flex-1 flex-col justify-center py-6">
                <Clock className="h-8 w-8 text-[#A5D6A7]" aria-hidden="true" />
                <p className="mt-5 text-xs font-medium text-[#A5D6A7]">Pilihan Tercepat 24 Jam</p>
                <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-white">
                  Rekomendasi Terapis Terdekat
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Biarkan admin memilihkan terapis profesional terdekat dari hotel, rumah,
                  apartemen, atau kost Anda di DKI Jakarta &amp; sekitarnya agar tiba lebih cepat.
                </p>
                <p className="mt-5 text-xs text-white/65">
                  Tersedia terapis perempuan &amp; laki-laki · Estimasi tiba 30–45 menit
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectTherapist('auto')}
                className={`mt-5 w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  selectedTherapistId === 'auto'
                    ? 'bg-[#A5D6A7] text-[#102016]'
                    : 'bg-[#2E7D32] text-white hover:bg-[#3E8E41]'
                }`}
              >
                {selectedTherapistId === 'auto' ? 'Pilihan Otomatis Aktif' : 'Pilih Terapis Terdekat'}
              </button>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
