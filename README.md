# Shinjuku Massage

Website layanan **massage panggilan 24 jam** bernuansa hijau daun untuk cakupan wilayah **DKI Jakarta & sekitarnya** (khusus panggilan ke **hotel, rumah, apartemen, dan kost**). Dibangun dengan React, TypeScript, Vite, dan Tailwind CSS.

## Fitur Utama

- **Layanan Panggilan 24 Jam** — Pilihan terapi (Shiatsu, Aromaterapi, Deep Tissue, Hot Stone, Balinese Botanical, dan Refleksi) lengkap dengan filter kategori dan pilihan durasi 60, 90, atau 120 menit tanpa menampilkan harga.
- **Pilihan Terapis Profesional** — Daftar terapis lengkap dengan potret, keahlian, pengalaman, rating, filter spesialisasi, serta opsi rekomendasi terapis terdekat.
- **Booking Online Interaktif** — Formulir reservasi khusus panggilan (`Hotel`, `Rumah`, `Apartemen`, `Kost`) dengan pilihan kode negara telepon (`+62`, `+81`, `+65`, `+60`, `+82`, `+61`, `+1`, `+44`, `+852`), validasi input, dan penyimpanan riwayat booking di `localStorage`.
- **Pop-up Pemesanan Berhasil & WhatsApp** — Menampilkan kode booking unik, ringkasan jadwal, tombol salin detail pesanan, serta tautan langsung untuk mengirim konfirmasi ke WhatsApp resmi.
- **Notifikasi Order Masuk Otomatis** — Bar notifikasi di bagian atas halaman yang berganti setiap 10 detik menampilkan nomor tersamar (`+62 6888***` dan beberapa kode negara lain) serta langsung menampilkan booking baru pengguna.
- **Galeri Foto Interaktif** — Grid galeri dengan *lightbox* layar penuh dan dukungan navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Testimoni & Kontak DKI Jakarta** — Ulasan pelanggan lokal dan mancanegara, peta cakupan wilayah DKI Jakarta & sekitarnya, tombol salin info wilayah, tombol WhatsApp mengambang di pojok kanan bawah, dan tombol panah kembali ke atas di bagian bawah halaman.

## Kontak & Cakupan Layanan

- **Jam Operasional:** 24 Jam Setiap Hari (Senin – Minggu)
- **Jenis Layanan:** Khusus panggilan Hotel, Rumah, Apartemen & Kost
- **Cakupan Wilayah:** DKI Jakarta & sekitarnya (Jakarta Pusat, Jakarta Selatan, Jakarta Barat, Jakarta Timur, Jakarta Utara)
- **WhatsApp / Telepon:** `081401610376` (`https://wa.me/6281401610376`)

## Teknologi

- React 19
- TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React Icons

## Struktur Folder

```text
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── assets/images/           # Aset foto hero, galeri, dan potret terapis
    ├── components/
    │   ├── BookingSection.tsx
    │   ├── BookingSuccessModal.tsx
    │   ├── ContactSection.tsx
    │   ├── FloatingWhatsApp.tsx
    │   ├── Footer.tsx
    │   ├── GallerySection.tsx
    │   ├── Header.tsx
    │   ├── HeroSection.tsx
    │   ├── LiveOrderNotice.tsx
    │   ├── ScrollToTopButton.tsx
    │   ├── ServicesSection.tsx
    │   ├── TestimonialsSection.tsx
    │   └── TherapistsSection.tsx
    ├── data/
    │   └── spaData.ts           # Data layanan, terapis, galeri, testimoni, & area
    └── utils/
        ├── booking.ts           # Validasi booking, kode reservasi, & URL WhatsApp
        └── booking.test.ts      # Unit test logika booking
```

## Menjalankan Secara Lokal

Pastikan Node.js sudah terpasang, lalu jalankan perintah berikut:

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan (http://localhost:3000)
npm run dev
```

## Skrip yang Tersedia

```bash
npm run dev       # Menjalankan server pengembangan Vite di port 3000
npm run build     # Membuild aplikasi untuk produksi ke folder dist/
npm run preview   # Melihat hasil build produksi secara lokal
npm run lint      # Pengecekan tipe TypeScript (tsc --noEmit)
npm run clean     # Menghapus folder dist/
```

## Menjalankan Unit Test

```bash
npx --yes tsx --test src/utils/booking.test.ts
```

## Lisensi

Hak cipta © 2026 Shinjuku Massage. Seluruh hak cipta dilindungi.
