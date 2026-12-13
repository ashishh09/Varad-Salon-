import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, SALON_IMAGES } from '../data/salonData';

interface HeroProps {
  onBookAppointment: () => void;
}

export default function Hero({ onBookAppointment }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[600px] lg:min-h-[700px] w-full overflow-hidden bg-[#141312] text-[#FAF7F2] flex items-center"
    >
      {/* Full-width uploaded salon photograph */}
      <img
        src={SALON_IMAGES.receptionPanorama}
        alt="Inside Varad Salon reception lounge and illuminated logo wall in Nirala Bazar, Chhatrapati Sambhajinagar"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Measured dark scrim for guaranteed WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141312]/90 via-[#141312]/70 to-[#141312]/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141312]/75 via-transparent to-[#141312]/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C5A059]">
            Nirala Bazar · Chhatrapati Sambhajinagar
          </p>

          <h1
            className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.015em] text-white"
            style={{ textWrap: 'balance' }}
          >
            Style That Speaks. Beauty That Lasts.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
            Discover professional hair and beauty experiences at Varad Salon.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C5A059] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312] transition-colors duration-150 hover:bg-[#FAF7F2] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#FAF7F2]/40 bg-[#141312]/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] backdrop-blur-sm transition-colors duration-150 hover:border-[#C5A059] hover:text-[#C5A059] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              Explore Our Services
            </a>
          </div>

          {/* Unboxed studio info strip */}
          <div className="mt-14 border-t border-[#FAF7F2]/20 pt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF7F2]/75">
            <span>{BUSINESS_INFO.name}</span>
            <span aria-hidden="true" className="text-[#C5A059]">
              ·
            </span>
            <span>Sanmitra Colony, Nirala Bazar</span>
            <span aria-hidden="true" className="text-[#C5A059]">
              ·
            </span>
            <span className="tabular-nums">Hours: {BUSINESS_INFO.hoursDisplay}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
