import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#terapis', label: 'Terapis' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#kontak', label: 'Kontak' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE6DE] bg-[#F7FAF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="font-serif text-2xl font-semibold tracking-tight text-[#132219] whitespace-nowrap shrink-0"
        >
          Shinjuku Massage
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-medium text-[#4A5F52] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#2E7D32] hover:underline hover:underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden cursor-pointer rounded-lg bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#236327] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Booking Sekarang
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#DCE6DE] bg-white text-[#132219] transition-colors hover:bg-[#EEF4EF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCE6DE] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#132219] transition-colors hover:bg-[#EEF4EF] hover:text-[#2E7D32]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full cursor-pointer rounded-lg bg-[#2E7D32] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#236327]"
            >
              Booking Sekarang
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
