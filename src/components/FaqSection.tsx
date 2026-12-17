import { useState } from 'react';
import { Phone, Plus } from 'lucide-react';
import { BUSINESS, FAQS } from '../data/business';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="rt-section pt-6 sm:pt-8 lg:pt-10">
      <div className="rt-container">
        {/* Fronda 2-Column Sticky Intro + Hairline Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.42fr)] gap-12 lg:gap-16 xl:gap-20 items-start">
          <div className="lg:sticky lg:top-[7rem] flex flex-col gap-5">
            <div>
              <span className="rt-eyebrow mb-3">Frequently Asked Questions</span>
              <h2 id="faq-title" className="rt-h2 max-w-[11ch]">
                Your Questions, Answered
              </h2>
              <p className="mt-4 text-[var(--color-muted)] text-[1.03rem] leading-[1.6] max-w-[36ch]">
                Have questions about our services or how to book a visit? Here are answers to some
                common questions about Rock Town Home Services.
              </p>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                Prefer to talk directly?{' '}
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--color-dark)] underline underline-offset-4 decoration-[var(--color-line-strong)] hover:decoration-[var(--color-dark)]"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--color-accent-text)]" strokeWidth={2} />
                  {BUSINESS.phone}
                </a>
              </p>
            </div>

            <figure className="hidden lg:block m-0 mt-2 max-w-[26rem] rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-tint)]">
              <img
                src="https://images.pexels.com/photos/6573774/pexels-photo-6573774.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Welcoming solid wood front door with brass accents, brick steps, iron railings, and twin potted evergreens"
                loading="lazy"
                className="w-full h-auto aspect-[16/10] object-cover block"
              />
            </figure>
          </div>

          <div className="min-w-0">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-trigger`;
              return (
                <div
                  key={item.id}
                  className={`rt-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="rt-faq-trigger"
                    >
                      <span>{item.question}</span>
                      <span aria-hidden="true" className="rt-faq-plus">
                        <Plus className="w-[1.05rem] h-[1.05rem]" strokeWidth={2} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="rt-faq-panel"
                  >
                    <div>
                      <p className="pb-6 pr-2 sm:pr-12 text-[var(--color-muted)] text-[1.02rem] leading-[1.6] max-w-[62ch]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
