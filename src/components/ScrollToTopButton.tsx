import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Kembali ke bagian atas"
      data-testid="scroll-to-top-button"
      className="fixed bottom-4 left-4 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DCE6DE] bg-white text-[#2E7D32] shadow-md shadow-[#102016]/15 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#2E7D32] hover:bg-[#F4F9F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32] sm:bottom-5 sm:left-5 sm:h-11 sm:w-11"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
