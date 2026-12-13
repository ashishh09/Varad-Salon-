import { ExternalLink, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-[#EFE9DF] py-20 sm:py-24 border-y border-[#141312]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A6823D]">
              Verified Client Feedback
            </p>
            <h2
              className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#141312]"
              style={{ textWrap: 'balance' }}
            >
              Read Authentic Guest Experiences on Google.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#141312]/78">
              We publish zero synthetic testimonials or curated ratings. Explore verified reviews
              submitted directly by Varad Salon visitors on Google, or share your feedback with our
              team after your visit.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#141312]/12 bg-[#FAF7F2] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141312]/60">
                Public Google Profile
              </p>
              <p className="mt-3 font-serif text-2xl font-medium text-[#141312]">
                {BUSINESS_INFO.name}
              </p>
              <p className="mt-1.5 text-sm text-[#141312]/72">
                Nirala Bazar, Chhatrapati Sambhajinagar
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#141312] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors duration-150 hover:bg-[#C5A059] hover:text-[#141312] whitespace-nowrap"
                >
                  <span>View Google Reviews</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                    'Hello Varad Salon! I would like to share feedback about my recent visit.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#141312]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#141312] transition-colors duration-150 hover:border-[#141312] whitespace-nowrap"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share Feedback via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
