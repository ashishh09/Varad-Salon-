import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type SalonService,
} from '../data/salonData';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

type CategoryFilter = 'All Services' | ServiceCategory;

const FILTER_OPTIONS: CategoryFilter[] = ['All Services', ...SERVICE_CATEGORIES];

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Services');

  const visibleServices: SalonService[] =
    activeCategory === 'All Services'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28 border-t border-[#141312]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A6823D]">
              Service Menu
            </p>
            <h2
              className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#141312]"
              style={{ textWrap: 'balance' }}
            >
              Curated Hair, Beauty &amp; Occasion Experiences.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#141312]/70">
              Select a service below to pre-fill your WhatsApp appointment request. Service menus
              and pricing are confirmed directly with the salon upon consultation.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter salon services by category"
            className="flex flex-wrap items-center gap-2 border border-[#141312]/12 bg-[#FAF7F2] p-1.5"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C5A059] ${
                    isActive
                      ? 'bg-[#141312] text-[#FAF7F2]'
                      : 'bg-transparent text-[#141312]/75 hover:text-[#141312]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between border-b border-[#141312]/12 pb-8"
            >
              <div>
                <div className="relative overflow-hidden bg-[#EFE9DF] aspect-[16/10] w-full">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Unboxed quiet category metadata */}
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-[#A6823D]">
                  {service.category}
                </p>

                <h3 className="mt-2 font-serif text-2xl font-medium text-[#141312]">
                  {service.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#141312]/72">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 pt-2">
                <span className="text-xs font-medium tracking-[0.04em] text-[#141312]/60">
                  Contact for Pricing
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService(service.name)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#141312] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#141312] transition-colors duration-150 hover:bg-[#141312] hover:text-[#FAF7F2] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  <span>Book Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
