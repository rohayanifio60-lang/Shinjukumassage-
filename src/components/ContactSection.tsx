import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, COVERAGE_AREAS } from '../data/spaData';
import { buildWhatsAppGeneralUrl } from '../utils/booking';

export function ContactSection() {
  const [areaCopied, setAreaCopied] = useState(false);

  const handleCopyCoverage = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setAreaCopied(true);
      window.setTimeout(() => setAreaCopied(false), 2500);
    } catch {
      setAreaCopied(false);
    }
  };

  return (
    <section id="kontak" className="bg-[#F7FAF7] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#2E7D32]">Kontak &amp; Cakupan Wilayah</p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[#132219]">
            Melayani Panggilan 24 Jam Seluruh DKI Jakarta
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5F52] sm:text-base">
            Khusus panggilan langsung ke hotel, rumah, apartemen, dan kost di wilayah DKI Jakarta
            serta area sekitarnya.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DCE6DE] bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold text-[#2E7D32]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Cakupan Wilayah Layanan
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#132219]">
                  {BUSINESS_INFO.address}
                </p>
                <p className="mt-2 text-xs text-[#64796B]">
                  {COVERAGE_AREAS.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={handleCopyCoverage}
                  className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2E7D32] hover:underline"
                >
                  {areaCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Info wilayah disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Salin cakupan wilayah
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-[#EEF4EF] pt-5">
                <p className="flex items-center gap-2 text-xs font-semibold text-[#2E7D32]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  WhatsApp &amp; Telepon Resmi
                </p>
                <a
                  href={`tel:+${BUSINESS_INFO.whatsappE164}`}
                  className="mt-2 block text-xl font-semibold text-[#132219] tabular-nums hover:text-[#2E7D32]"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
                <p className="mt-1 text-xs text-[#64796B]">
                  Hubungi admin kapan saja untuk pemesanan panggilan hotel, rumah, apartemen &amp;
                  kost.
                </p>
              </div>

              <div className="border-t border-[#EEF4EF] pt-5">
                <p className="flex items-center gap-2 text-xs font-semibold text-[#2E7D32]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Jam Operasional
                </p>
                <p className="mt-2 text-sm font-semibold text-[#132219]">{BUSINESS_INFO.hours}</p>
                <p className="mt-1 text-xs text-[#64796B]">
                  Senin – Minggu termasuk hari libur nasional.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#2E7D32] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#236327]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat WhatsApp
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] px-4 py-3 text-sm font-semibold text-[#132219] transition-colors hover:border-[#2E7D32] hover:text-[#2E7D32]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Peta DKI Jakarta
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#DCE6DE] bg-[#E3EFE4]">
              <iframe
                title="Peta cakupan layanan Shinjuku Massage DKI Jakarta dan sekitarnya"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                className="h-full min-h-[340px] w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
