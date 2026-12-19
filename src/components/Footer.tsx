import { ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spaData';

export function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1B4B1F]/40 bg-[#102016] text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start lg:px-8">
        <div className="max-w-sm">
          <p className="font-serif text-2xl font-semibold text-white">{BUSINESS_INFO.brandName}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            {BUSINESS_INFO.address}
          </p>
          <p className="mt-2 text-sm text-white/85 tabular-nums">
            WhatsApp: {BUSINESS_INFO.whatsappDisplay} · {BUSINESS_INFO.hours}
          </p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <a href="#layanan" className="transition-colors hover:text-[#A5D6A7]">
            Layanan
          </a>
          <a href="#terapis" className="transition-colors hover:text-[#A5D6A7]">
            Terapis
          </a>
          <a href="#galeri" className="transition-colors hover:text-[#A5D6A7]">
            Galeri
          </a>
          <a href="#testimoni" className="transition-colors hover:text-[#A5D6A7]">
            Testimoni
          </a>
          <a href="#booking" className="transition-colors hover:text-[#A5D6A7]">
            Booking Online
          </a>
          <a href="#kontak" className="transition-colors hover:text-[#A5D6A7]">
            Kontak
          </a>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {BUSINESS_INFO.brandName} · Layanan Panggilan 24 Jam DKI Jakarta.</p>
          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="Gulir kembali ke bagian atas halaman"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 font-medium text-white/90 transition-colors hover:border-[#A5D6A7] hover:text-[#A5D6A7]"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
