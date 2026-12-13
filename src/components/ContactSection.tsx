import { Clock, MapPin, MessageSquare, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface ContactSectionProps {
  onBookAppointment: () => void;
}

export default function ContactSection({ onBookAppointment }: ContactSectionProps) {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Salon Details & Direct Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A6823D]">
                Visit &amp; Connect
              </p>
              <h2
                className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#141312]"
                style={{ textWrap: 'balance' }}
              >
                {BUSINESS_INFO.name}
              </h2>

              <div className="mt-8 space-y-7 border-t border-[#141312]/12 pt-8">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#A6823D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]/55">
                      Salon Address
                    </p>
                    <address className="mt-1.5 not-italic text-sm leading-relaxed text-[#141312]">
                      {BUSINESS_INFO.addressLine1}
                      <br />
                      {BUSINESS_INFO.addressLine2}
                      <br />
                      {BUSINESS_INFO.addressLine3}
                    </address>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-[#A6823D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]/55">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1.5 inline-block text-sm font-medium tabular-nums text-[#141312] underline-offset-4 hover:text-[#A6823D] hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-[#A6823D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141312]/55">
                      Opening Hours
                    </p>
                    <p className="mt-1.5 text-sm font-medium tabular-nums text-[#141312]">
                      {BUSINESS_INFO.hoursDisplay}
                    </p>
                    <p className="mt-0.5 text-xs text-[#141312]/60">
                      {BUSINESS_INFO.hoursNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#141312] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#C5A059] hover:text-[#141312] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#141312] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#FAF7F2] whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#141312]/25 bg-[#FAF7F2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312] transition-colors hover:border-[#141312] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex min-h-[48px] items-center justify-center bg-[#C5A059] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#FAF7F2] whitespace-nowrap cursor-pointer"
              >
                <span>Request Booking</span>
              </button>
            </div>
          </div>

          {/* Right: Free Embedded Map (No Paid API Keys) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[460px] overflow-hidden border border-[#141312]/12 bg-[#EFE9DF]">
              <iframe
                title="Varad Salon location map — Sanmitra Colony, Nirala Bazar, Chhatrapati Sambhajinagar"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[360px] lg:min-h-[460px] border-0"
                allowFullScreen
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#141312]/65">
              <span>Sanmitra Colony, Nirala Bazar, Chhatrapati Sambhajinagar 431001</span>
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141312] underline underline-offset-4 hover:text-[#A6823D]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
