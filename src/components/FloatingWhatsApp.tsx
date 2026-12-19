import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spaData';
import { buildWhatsAppGeneralUrl } from '../utils/booking';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppGeneralUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi Shinjuku Massage via WhatsApp ${BUSINESS_INFO.whatsappDisplay}`}
      data-testid="floating-whatsapp-button"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#2E7D32] px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#102016]/25 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#236327] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32] sm:bottom-5 sm:right-5 sm:gap-2.5 sm:px-4 sm:py-3 sm:text-sm"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
