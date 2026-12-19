import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/spaData';

export function TestimonialsSection() {
  return (
    <section id="testimoni" className="border-b border-[#DCE6DE] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#2E7D32]">Testimoni Pelanggan</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[#132219]">
              Ulasan Tamu Lokal &amp; Mancanegara
            </h2>
          </div>
          <p className="text-sm text-[#4A5F52] tabular-nums">
            Rating rata-rata <strong className="font-semibold text-[#132219]">4.9 / 5.0</strong> dari pelanggan DKI Jakarta &amp; sekitarnya
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE6DE] bg-[#F7FAF7] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-0.5 text-[#2E7D32]" aria-label={`Rating ${review.rating} dari 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs text-[#64796B]">{review.dateLabel}</span>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#132219] sm:text-base">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-5 border-t border-[#DCE6DE] pt-4">
                <p className="text-sm font-semibold text-[#132219]">{review.customerName}</p>
                <p className="mt-0.5 text-xs text-[#64796B]">
                  {review.origin} · {review.serviceTaken} · Terapis {review.therapistName}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
