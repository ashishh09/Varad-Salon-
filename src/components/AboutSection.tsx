import { BUSINESS_INFO, SALON_IMAGES } from '../data/salonData';

interface AboutSectionProps {
  onBookAppointment: () => void;
}

export default function AboutSection({ onBookAppointment }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Authentic Salon Photography Pair */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative overflow-hidden bg-[#EFE9DF] aspect-[16/10] w-full">
              <img
                src={SALON_IMAGES.symmetricalStudio}
                alt="Varad Salon styling floor featuring tall mirrors, tan leather chairs, and product displays"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="relative overflow-hidden bg-[#EFE9DF] aspect-[16/10]">
                <img
                  src={SALON_IMAGES.storefrontExterior}
                  alt="Varad Salon storefront at Sanmitra Colony, Nirala Bazar, Chhatrapati Sambhajinagar"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col justify-between bg-[#EFE9DF] p-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A6823D]">
                  Nirala Bazar Studio
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#141312]/80">
                  Designed for calm, unhurried hair, beauty, and grooming sessions in Chhatrapati
                  Sambhajinagar.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A6823D]">
              About Varad Salon
            </p>

            <h2
              className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#141312]"
              style={{ textWrap: 'balance' }}
            >
              A Contemporary Space for Precision Styling &amp; Restorative Care.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.75] text-[#141312]/78">
              <p>
                Located at Sanmitra Colony in Nirala Bazar, Varad Salon brings together thoughtful
                hair styling, precision grooming, skincare, and occasion beauty inside an airy,
                well-appointed studio.
              </p>
              <p>
                Every visit begins with attentive consultation so your haircut, colour, spa ritual,
                or beauty treatment aligns with your hair texture, skin comfort, and personal routine.
                From dedicated ceramic wash lounges to tall, well-lit styling stations, every corner
                is arranged for a relaxed and refined guest experience.
              </p>
            </div>

            {/* Clean Typographic Highlights — No Icons/Pills/Fake Numbers */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#141312]/12 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141312]/55">
                  Hair &amp; Grooming
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#141312]">
                  Cuts, Colour, Spa &amp; Styling
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141312]/55">
                  Beauty &amp; Skin
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#141312]">
                  Facials, Cleanup &amp; Nail Care
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141312]/55">
                  Visiting Hours
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#141312] tabular-nums">
                  {BUSINESS_INFO.hoursDisplay}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex min-h-[46px] items-center justify-center border border-[#141312] bg-transparent px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141312] transition-colors duration-150 hover:bg-[#141312] hover:text-[#FAF7F2] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
              >
                Request an Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
