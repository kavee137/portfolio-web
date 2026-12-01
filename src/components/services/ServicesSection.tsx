import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SERVICES } from '@/data/experience';
import { scrollToSection } from '@/hooks/useLenis';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<string>('01');

  return (
    <section
      id="services"
      className="relative bg-[#faf8f5] pt-14 pb-20 dark:bg-[#0c0807] sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="w-full px-3 sm:px-5 lg:px-6">
        {/* Crisp Floating Editorial Sheet */}
        <div className="overflow-hidden rounded-[26px] border border-[#141414]/10 bg-white p-6 shadow-[0_24px_70px_-30px_rgba(20,10,5,0.14)] dark:border-white/10 dark:bg-[#140e0b] sm:rounded-[32px] sm:p-10 lg:p-14">
          <div className="flex flex-col justify-between gap-6 border-b border-[#141414]/12 pb-10 dark:border-white/10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#141414]/12 bg-[#faf8f5] px-3.5 py-1 dark:border-white/12 dark:bg-[#1e1511]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#3d3a36] uppercase dark:text-white/75">
                  05 / Capabilities
                </span>
              </div>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.9] tracking-[0.01em] text-[#141414] dark:text-[#f7f3ee]">
                SERVICES.
              </h2>
              <p className="mt-2 font-serif-editorial text-2xl italic text-[#d9480f] dark:text-[#ff8a2b] sm:text-3xl">
                What I Build &amp; Deliver
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#141414] px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-white uppercase hover:bg-[#d9480f] dark:bg-white dark:text-[#141414] dark:hover:bg-[#d9480f] dark:hover:text-white"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {SERVICES.map((service) => {
              const isOpen = activeIndex === service.index;
              return (
                <div
                  key={service.index}
                  onMouseEnter={() => setActiveIndex(service.index)}
                  className={`overflow-hidden rounded-2xl border ${
                    isOpen
                      ? 'hero-ember-gradient border-transparent text-white shadow-[0_18px_45px_-18px_rgba(217,72,15,0.5)]'
                      : 'border-[#141414]/10 bg-[#faf8f5] text-[#141414] hover:border-[#d9480f]/40 dark:border-white/10 dark:bg-[#1e1511] dark:text-[#f7f3ee] dark:hover:border-[#ff8a2b]/55'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === service.index ? '' : service.index
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-6 text-left sm:px-8 sm:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span
                        className={`font-mono text-xs font-medium tracking-[0.18em] ${
                          isOpen ? 'text-[#ffbe76]' : 'text-[#d9480f] dark:text-[#ff8a2b]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
                        {service.title}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        isOpen
                          ? 'bg-white text-[#141414]'
                          : 'border border-[#141414]/15 bg-white text-[#141414] dark:border-white/15 dark:bg-[#140e0b] dark:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-6 px-5 pb-7 sm:px-8 md:grid-cols-12 md:pl-20">
                      <p className="text-sm leading-relaxed text-white/90 sm:text-base md:col-span-7">
                        {service.summary}
                      </p>
                      <div className="flex flex-wrap items-start gap-2 md:col-span-5 md:justify-end">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#141414]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
