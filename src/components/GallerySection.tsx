import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/spaData';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section id="galeri" className="border-b border-[#DCE6DE] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#2E7D32]">Galeri Foto</p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[#132219]">
            Suasana Ruang &amp; Ritual Massage
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5F52] sm:text-base">
            Intip standar kebersihan, racikan minyak herbal hangat, dan perlengkapan steril yang
            kami siapkan khusus untuk layanan panggilan di hotel, rumah, apartemen, dan kost Anda.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Lihat foto ${item.title}`}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-[#DCE6DE] bg-[#E3EFE4] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32] ${item.aspectClass}`}
            >
              {!failedImages[item.id] ? (
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full min-h-[200px] items-center justify-center bg-gradient-to-br from-[#E3EFE4] to-[#C5DFC7] p-6 text-center">
                  <span className="font-serif text-xl font-semibold text-[#132219]">
                    {item.title}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102016]/80 via-[#102016]/35 to-transparent p-5">
                <p className="text-xs text-white/80">{item.category}</p>
                <p className="mt-0.5 font-serif text-xl font-semibold text-white">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102016]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-modal-enter relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#102016]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup galeri foto"
                className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#102016]/75 text-white transition-colors hover:bg-[#102016]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#2E7D32]">{activeItem.category}</p>
                <h3 className="font-serif text-2xl font-semibold text-[#132219]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#4A5F52]">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  aria-label="Foto sebelumnya"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] text-[#132219] transition-colors hover:border-[#2E7D32] hover:text-[#2E7D32]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="min-w-12 text-center text-xs font-medium text-[#64796B] tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="Foto berikutnya"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#DCE6DE] bg-[#F7FAF7] text-[#132219] transition-colors hover:border-[#2E7D32] hover:text-[#2E7D32]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
