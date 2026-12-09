
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { BottomCTASection } from '../components/BottomCTASection';
import {
  COMPANY_INFO,
  EXECUTION_PROCESS,
  INDUSTRIES_SERVED,
  INSULATION_SERVICES,
  TRUST_PILLARS,
  VALUABLE_CLIENTS,
} from '../data/fabricationData';

export function HomePage() {
  const [activeServiceId, setActiveServiceId] = useState(
    INSULATION_SERVICES[0].id
  );

  const activeService =
    INSULATION_SERVICES.find((s) => s.id === activeServiceId) ??
    INSULATION_SERVICES[0];

  const marqueeClients = [...VALUABLE_CLIENTS, ...VALUABLE_CLIENTS];

  return (
    <main className="w-full min-w-0 overflow-x-clip">
      <HeroSection />

      {/* 02. About Us & Execution Workflow */}
      <section
        id="home-about"
        className="w-full min-w-0 border-b border-[#E2E7E4] bg-[#F6F8F7] py-10 sm:py-16 lg:py-28"
      >
        <div className="mx-auto w-full max-w-7xl min-w-0 space-y-10 px-4 sm:space-y-14 sm:px-6 lg:space-y-20 lg:px-8">

          {/* About Us */}
          <div className="grid min-w-0 grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-2 lg:gap-16">

            <div className="min-w-0 space-y-4 sm:space-y-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#125B33] sm:text-xs">
                About {COMPANY_INFO.name}
              </span>

              <h2 className="break-words font-display text-2xl font-bold leading-tight text-[#111915] sm:text-4xl lg:text-[2.65rem]">
                Built on Accuracy, Safety &amp; Timely Delivery
              </h2>

              <p className="text-sm leading-[1.8] text-[#4D5952] sm:text-base">
                {COMPANY_INFO.aboutParagraphs[1]}
              </p>

              {/* Trust Highlights */}
              <div className="grid grid-cols-1 gap-2 pt-1 min-[430px]:grid-cols-3 sm:gap-3">
                {TRUST_PILLARS.slice(0, 3).map((pillar) => (
                  <div
                    key={pillar.id}
                    className="flex min-w-0 items-center gap-3 rounded-lg border border-[#E2E7E4] bg-white p-3 shadow-2xs min-[430px]:flex-col min-[430px]:items-start sm:rounded-xl sm:p-4"
                  >
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#125B33]" />

                    <div className="min-w-0 font-display text-xs font-bold leading-snug text-[#062917] sm:text-sm">
                      {pillar.title}
                    </div>
                  </div>
                ))}
              </div>

              {/* About CTA */}
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#062917] px-5 py-3 text-center text-xs font-bold text-[#F4C93B] transition-colors hover:bg-[#0E4126] sm:w-auto sm:text-sm"
                >
                  <span>Read About Our Workshop &amp; Team</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Workshop Image */}
            <div className="min-w-0">
              <div className="relative rounded-xl border border-[#E2E7E4] bg-white p-2 shadow-[0_14px_36px_rgba(6,41,23,0.07)] sm:rounded-2xl sm:p-3">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#F6F8F7] sm:aspect-[16/10] sm:rounded-xl">
                  <img
                    src="/images/brochure/photo-heat-exchanger.jpg"
                    alt="Atharv Enterprise precision heat exchanger insulation"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-2 px-1 pb-1 pt-3 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between sm:px-2">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#125B33] sm:text-[11px]">
                    Modern Ankleshwar Workshop
                  </span>

                  <span className="w-fit rounded-md bg-[#062917] px-3 py-1 font-mono text-[10px] font-bold text-[#F4C93B] sm:text-[11px]">
                    Since {COMPANY_INFO.established}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Execution Workflow */}
          <div className="space-y-6 border-t border-[#E2E7E4] pt-8 sm:space-y-8 sm:pt-12 lg:pt-14">

            <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#125B33] sm:text-xs">
                  How We Execute
                </span>

                <h3 className="mt-2 font-display text-xl font-bold leading-tight text-[#111915] sm:text-3xl">
                  Survey-to-Handover Workflow
                </h3>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-[#4D5952]">
                Every project follows a structured engineering process for
                consistent cladding fit and on-schedule delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-6">
              {EXECUTION_PROCESS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  whileHover={{ y: -5 }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 26,
                    delay: idx * 0.04,
                  }}
                  className="group relative min-w-0 overflow-hidden rounded-xl border border-[#E2E7E4] bg-white p-4 shadow-[0_6px_22px_rgba(6,41,23,0.04)] transition-shadow duration-300 hover:border-[#125B33]/40 hover:shadow-[0_16px_36px_rgba(6,41,23,0.1)] sm:rounded-2xl sm:p-6 lg:p-7"
                >
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#125B33] transition-transform duration-300 group-hover:scale-x-100" />

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#062917] font-mono text-xs font-bold text-[#F4C93B] transition-colors duration-300 group-hover:bg-[#125B33] group-hover:text-white sm:h-10 sm:w-10 sm:rounded-xl">
                      {step.number}
                    </span>

                    <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#4D5952] group-hover:text-[#125B33] sm:text-[10px]">
                      Phase {step.number}
                    </span>
                  </div>

                  <h4 className="mt-4 break-words font-display text-base font-bold leading-snug text-[#111915] group-hover:text-[#062917] sm:mt-5 sm:text-lg">
                    {step.title}
                  </h4>

                  <p className="mt-2 text-xs leading-relaxed text-[#4D5952] sm:text-sm">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Services */}
      <section
        id="home-services"
        className="w-full min-w-0 border-b border-[#E2E7E4] bg-white py-10 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl min-w-0 px-4 sm:px-6 lg:px-8">

          {/* Section Heading */}
          <div className="mb-7 flex min-w-0 flex-col gap-3 sm:mb-10 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#125B33] sm:text-xs">
                Core Insulation Disciplines
              </span>

              <h2 className="break-words font-display text-2xl font-bold leading-tight text-[#111915] sm:text-4xl">
                Complete Thermal, Cold &amp; Cryogenic Solutions
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 text-xs font-semibold text-[#125B33] hover:underline sm:text-sm"
            >
              <span>Compare All 6 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12">

            {/* Service Selectors */}
            <div className="min-w-0 lg:col-span-5">
              <div
                role="tablist"
                aria-label="Insulation disciplines"
                className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-col sm:overflow-visible sm:px-0 sm:pb-0"
              >
                {INSULATION_SERVICES.map((srv) => {
                  const isActive = srv.id === activeService.id;

                  return (
                    <motion.button
                      key={srv.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      onClick={() => setActiveServiceId(srv.id)}
                      className={`relative flex min-h-[76px] min-w-[155px] flex-1 items-center justify-between gap-3 overflow-hidden rounded-lg border px-3 py-3 text-left transition-colors sm:min-w-0 sm:rounded-xl sm:px-4 sm:py-3.5 ${
                        isActive
                          ? 'border-[#062917] text-white shadow-[0_12px_28px_rgba(6,41,23,0.16)]'
                          : 'border-[#E2E7E4] bg-[#F6F8F7] text-[#111915] hover:border-[#125B33]/40 hover:bg-white hover:shadow-xs'
                      }`}
                    >
                      {isActive && (
                        <>
                          <motion.span
                            layoutId="home-active-service-card"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-[#062917]"
                          />
                          <motion.span
                            layoutId="home-active-service-bar"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute bottom-0 left-0 top-0 w-1 bg-[#F4C93B]"
                          />
                        </>
                      )}

                      <div className="relative z-10 min-w-0">
                        <div className="break-words font-display text-sm font-bold leading-snug sm:text-base">
                          {srv.title}
                        </div>

                        <div
                          className={`mt-1 text-[10px] leading-snug sm:text-[11px] ${
                            isActive ? 'text-[#D1DFD6]' : 'text-[#4D5952]'
                          }`}
                        >
                          {srv.tempRange}
                        </div>
                      </div>

                      <span
                        className={`relative z-10 shrink-0 font-mono text-xs font-bold ${
                          isActive ? 'text-[#F4C93B]' : 'text-[#125B33]'
                        }`}
                      >
                        {srv.number}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <p className="mt-1 text-[10px] text-[#718078] sm:hidden">
                Swipe to explore all services →
              </p>
            </div>

            {/* Active Service Detail */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E2E7E4] bg-[#F6F8F7] p-3 shadow-[0_14px_36px_rgba(6,41,23,0.06)] sm:rounded-2xl sm:p-6 lg:col-span-7 lg:p-7">

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex min-w-0 flex-1 flex-col justify-between"
                >
                  <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-6">

                    {/* Service Image */}
                    <div className="group aspect-[16/10] min-w-0 overflow-hidden rounded-lg border border-[#E2E7E4] bg-white shadow-xs sm:aspect-[4/3] sm:rounded-xl">
                      <img
                        src={activeService.image}
                        alt={activeService.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Service Information */}
                    <div className="min-w-0 space-y-3 sm:space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#062917] px-2.5 py-1 font-mono text-[10px] font-bold text-[#F4C93B] sm:text-[11px]">
                          {activeService.number}
                        </span>

                        <span className="inline-flex max-w-full items-center gap-1 rounded-md border border-[#E2E7E4] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#125B33] sm:text-xs">
                          <Layers className="h-3.5 w-3.5 shrink-0" />
                          <span className="break-words">
                            {activeService.claddingFinish}
                          </span>
                        </span>
                      </div>

                      <h3 className="break-words font-display text-xl font-bold leading-tight text-[#111915] sm:text-2xl">
                        {activeService.title}
                      </h3>

                      <div className="flex items-start gap-1.5 text-xs font-medium text-[#062917]">
                        <Thermometer className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#125B33]" />
                        <span>{activeService.tempRange}</span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#4D5952]">
                        {activeService.description}
                      </p>
                    </div>
                  </div>

                  {/* Materials & Actions */}
                  <div className="mt-5 flex min-w-0 flex-col gap-4 border-t border-[#E2E7E4] pt-4 sm:mt-6 sm:pt-5">

                    <div className="flex min-w-0 flex-wrap gap-2">
                      {activeService.materials.map((mat) => (
                        <span
                          key={mat}
                          className="max-w-full break-words rounded-md border border-[#D4DDD8] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#062917] sm:text-[11px]"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
                      <Link
                        to={`/services#${activeService.id}`}
                        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#D4DDD8] bg-white px-4 py-2.5 text-xs font-semibold text-[#062917] transition-colors hover:border-[#125B33] hover:text-[#125B33]"
                      >
                        Full Specs
                      </Link>

                      <Link
                        to="/contact"
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#125B33] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#092D1B]"
                      >
                        Request Quote
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Industries & Client Partners */}
      <section
        id="home-industries"
        className="w-full min-w-0 bg-[#F6F8F7] py-10 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">

          {/* Industries */}
          <div className="flex min-w-0 flex-col gap-5 border-b border-[#E2E7E4] pb-8 sm:gap-6 sm:pb-10 lg:flex-row lg:items-center lg:justify-between">

            <div className="min-w-0 space-y-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#125B33] sm:text-xs">
                Sectors We Serve
              </span>

              <h2 className="break-words font-display text-xl font-bold leading-tight text-[#111915] sm:text-3xl">
                Trusted Across Gujarat’s Process Industries
              </h2>
            </div>

            <div className="flex min-w-0 flex-wrap gap-2">
              {INDUSTRIES_SERVED.map((sector) => (
                <Link
                  key={sector.name}
                  to="/industries"
                  className="group inline-flex max-w-full min-w-0 items-center gap-2 rounded-lg border border-[#D4DDD8] bg-white px-3 py-2.5 text-xs font-semibold text-[#062917] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#125B33] hover:bg-[#125B33] hover:text-white hover:shadow-sm sm:rounded-full sm:px-3.5 sm:py-2"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#125B33] transition-colors group-hover:text-[#F4C93B]" />
                  <span className="break-words leading-snug">
                    {sector.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Client Logo Marquee */}
          <div id="home-clients" className="min-w-0 space-y-4 sm:space-y-5">

            <div className="flex min-w-0 flex-col gap-3 min-[500px]:flex-row min-[500px]:items-center min-[500px]:justify-between">

              <div className="flex min-w-0 items-center gap-2 text-[10px] font-semibold text-[#062917] sm:text-xs">
                <Building2 className="h-4 w-4 shrink-0 text-[#125B33]" />

                <span className="break-words font-mono uppercase tracking-wider">
                  Trusted by {VALUABLE_CLIENTS.length}+ Valuable Clients
                </span>
              </div>

              <Link
                to="/clients"
                className="inline-flex min-h-9 w-fit shrink-0 items-center gap-1.5 text-xs font-semibold text-[#125B33] hover:underline"
              >
                <span>View All {VALUABLE_CLIENTS.length} Client Partners</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Marquee */}
            <div className="marquee-wrapper relative w-full min-w-0 overflow-hidden rounded-xl border border-[#E2E7E4] bg-white py-3 shadow-2xs sm:rounded-2xl sm:py-4">

              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-white to-transparent sm:w-10" />

              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-white to-transparent sm:w-10" />

              <div className="animate-marquee flex w-max gap-3 px-3 sm:gap-4 sm:px-4">
                {marqueeClients.map((client, idx) => (
                  <div
                    key={`${client.id}-${idx}`}
                    title={client.name}
                    className="flex h-16 w-28 shrink-0 items-center justify-center rounded-lg border border-[#E2E7E4] bg-[#F6F8F7] px-2 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#125B33]/40 hover:bg-white hover:shadow-sm sm:h-[72px] sm:w-36 sm:rounded-xl sm:px-3"
                  >
                    <img
                      src={client.logoPath}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-10 w-auto max-w-full object-contain sm:max-h-11"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BottomCTASection />
    </main>
  );
}
