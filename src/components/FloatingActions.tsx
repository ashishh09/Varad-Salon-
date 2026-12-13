import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      aria-label="Quick contact and scroll controls"
      className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
    >
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#141312]/15 bg-[#FAF7F2] text-[#141312] shadow-md transition-colors duration-150 hover:bg-[#141312] hover:text-[#FAF7F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call Varad Salon at ${BUSINESS_INFO.phoneDisplay}`}
        className="inline-flex h-11 w-11 items-center justify-center border border-[#FAF7F2]/20 bg-[#141312] text-[#FAF7F2] shadow-md transition-colors duration-150 hover:bg-[#C5A059] hover:text-[#141312] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
      </a>

      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Varad Salon on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center bg-[#C5A059] text-[#141312] shadow-lg transition-colors duration-150 hover:bg-[#141312] hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
