import { BUSINESS_INFO } from '../data/salonData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#141312] text-[#FAF7F2] border-t border-[#FAF7F2]/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-2xl font-semibold tracking-[0.14em] text-white"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/70">
              Professional hair styling, skincare, grooming, and occasion beauty in Nirala Bazar,
              Chhatrapati Sambhajinagar.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/75">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-white">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-white">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#appointment" className="transition-colors hover:text-white">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Studio Location
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#FAF7F2]/75">
              {BUSINESS_INFO.addressLine1}
              <br />
              {BUSINESS_INFO.addressLine2}
              <br />
              {BUSINESS_INFO.addressLine3}
            </address>
            <p className="mt-4 text-sm text-[#FAF7F2]/80 tabular-nums">
              <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#C5A059]">
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="mt-1.5 text-xs text-[#FAF7F2]/55 tabular-nums">
              Hours: {BUSINESS_INFO.hoursDisplay} ({BUSINESS_INFO.hoursNote})
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF7F2]/12 pt-8 text-xs text-[#FAF7F2]/55 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Nirala Bazar · Chhatrapati Sambhajinagar, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
