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
    <>
      <HeroSection />

      {/* 02. About Us & 4-Step Execution Workflow */}
      <section
        id="home-about"
        className="bg-[#F6F8F7] py-24 sm:py-28 border-b border-[#E2E7E4]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {/* Top Spacious Story + Workshop Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#125B33] uppercase">
                About {COMPANY_INFO.name}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#111915] leading-[1.15]">
                Built on Accuracy, Safety &amp; Timely Delivery
              </h2>
              <p className="text-sm sm:text-base leading-[1.8] text-[#4D5952]">
                {COMPANY_INFO.aboutParagraphs[1]}
              </p>

              {/* Airy 3-Highlight Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {TRUST_PILLARS.slice(0, 3).map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-xl border border-[#E2E7E4] bg-white p-4 shadow-2xs"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#125B33]" />
                    <div className="mt-2 font-display text-xs font-bold text-[#062917] leading-snug">
                      {pillar.title}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#062917] px-6 py-3.5 text-xs font-bold text-[#F4C93B] hover:bg-[#0E4126] transition-colors"
                >
                  <span>Read About Our Workshop &amp; Team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-[#E2E7E4] bg-white p-3 shadow-[0_14px_36px_rgba(6,41,23,0.07)]">
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#F6F8F7]">
                  <img
                    src="/images/brochure/photo-heat-exchanger.jpg"
                    alt="Atharv Enterprise precision heat exchanger insulation"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#125B33]">
                    Modern Ankleshwar Workshop
                  </span>
                  <span className="rounded-md bg-[#062917] px-3 py-1 font-mono text-[11px] font-bold text-[#F4C93B]">
                    Since {COMPANY_INFO.established}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Spacious 4-Column Execution Process Row */}
          <div className="border-t border-[#E2E7E4] pt-14 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#125B33] uppercase">
                  How We Execute
                </span>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111915]">
                  Survey-to-Handover Workflow
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#4D5952] max-w-md">
                Every project follows a structured engineering process for
                consistent cladding fit and on-schedule delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E7E4] bg-white p-7 shadow-[0_6px_22px_rgba(6,41,23,0.04)] transition-shadow duration-300 hover:border-[#125B33]/40 hover:shadow-[0_16px_36px_rgba(6,41,23,0.1)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#125B33] transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#062917] font-mono text-xs font-bold text-[#F4C93B] transition-colors duration-300 group-hover:bg-[#125B33] group-hover:text-white">
                      {step.number}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4D5952] group-hover:text-[#125B33]">
                      Phase {step.number}
                    </span>
                  </div>
                  <h4 className="mt-5 font-display text-lg font-bold text-[#111915] group-hover:text-[#062917]">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4D5952]">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Services — Interactive 6-Service Engineering Showcase */}
      <section
        id="home-services"
        className="bg-white py-16 sm:py-20 border-b border-[#E2E7E4]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#125B33] uppercase">
                Core Insulation Disciplines
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111915]">
                Complete Thermal, Cold &amp; Cryogenic Solutions
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#125B33] hover:underline self-start md:self-auto"
            >
              <span>Compare All 6 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Selector List with Sliding Active Indicator */}
            <div
              role="tablist"
              aria-label="Insulation disciplines"
              className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5"
            >
              {INSULATION_SERVICES.map((srv) => {
                const isActive = srv.id === activeService.id;
                return (
                  <motion.button
                    key={srv.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    whileHover={{ x: isActive ? 0 : 4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    onClick={() => setActiveServiceId(srv.id)}
                    className={`relative overflow-hidden flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#062917] text-white shadow-[0_12px_28px_rgba(6,41,23,0.16)]'
                        : 'border-[#E2E7E4] bg-[#F6F8F7] text-[#111915] hover:border-[#125B33]/40 hover:bg-white hover:shadow-xs'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-active-service-card"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#062917]"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="home-active-service-bar"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#F4C93B]"
                      />
                    )}

                    <div className="relative z-10 min-w-0">
                      <div className="font-display text-sm sm:text-base font-bold truncate">
                        {srv.title}
                      </div>
                      <div
                        className={`text-[11px] truncate ${
                          isActive ? 'text-[#D1DFD6]' : 'text-[#4D5952]'
                        }`}
                      >
                        {srv.tempRange}
                      </div>
                    </div>
                    <span
                      className={`relative z-10 font-mono text-xs font-bold shrink-0 ${
                        isActive ? 'text-[#F4C93B]' : 'text-[#125B33]'
                      }`}
                    >
                      {srv.number}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Active Service Spotlight Card */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#E2E7E4] bg-[#F6F8F7] p-5 sm:p-7 shadow-[0_14px_36px_rgba(6,41,23,0.06)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex flex-1 flex-col justify-between"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="group sm:col-span-6 aspect-[4/3] overflow-hidden rounded-xl border border-[#E2E7E4] bg-white shadow-xs">
                      <img
                        src={activeService.image}
                        alt={activeService.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="sm:col-span-6 space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#062917] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F4C93B]">
                          {activeService.number}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-white border border-[#E2E7E4] px-2.5 py-0.5 text-xs font-semibold text-[#125B33]">
                          <Layers className="h-3.5 w-3.5" />
                          {activeService.claddingFinish}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[#111915]">
                        {activeService.title}
                      </h3>

                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#062917]">
                        <Thermometer className="h-3.5 w-3.5 text-[#125B33]" />
                        <span>{activeService.tempRange}</span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#4D5952]">
                        {activeService.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2E7E4] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.materials.map((mat) => (
                        <span
                          key={mat}
                          className="rounded-md border border-[#D4DDD8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#062917]"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <Link
                        to={`/services#${activeService.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DDD8] bg-white px-4 py-2.5 text-xs font-semibold text-[#062917] transition-colors hover:border-[#125B33] hover:text-[#125B33]"
                      >
                        <span>Full Specs</span>
                      </Link>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#125B33] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#092D1B]"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 04 & 05. Scannable Industries Strip + Smooth Client Marquee */}
      <section id="home-industries" className="bg-[#F6F8F7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Industries Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-[#E2E7E4]">
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#125B33] uppercase">
                Sectors We Serve
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111915]">
                Trusted Across Gujarat’s Process Industries
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {INDUSTRIES_SERVED.map((sector) => (
                <Link
                  key={sector.name}
                  to="/industries"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#D4DDD8] bg-white px-3.5 py-2 text-xs font-semibold text-[#062917] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#125B33] hover:bg-[#125B33] hover:text-white hover:shadow-sm"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#125B33] transition-colors group-hover:text-[#F4C93B]" />
                  <span>{sector.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Client Logo Marquee */}
          <div id="home-clients" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#062917]">
                <Building2 className="h-4 w-4 text-[#125B33]" />
                <span className="font-mono uppercase tracking-wider">
                  Trusted by {VALUABLE_CLIENTS.length}+ Valuable Clients
                </span>
              </div>
              <Link
                to="/clients"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#125B33] hover:underline"
              >
                <span>View All {VALUABLE_CLIENTS.length} Client Partners</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="marquee-wrapper relative overflow-hidden rounded-2xl border border-[#E2E7E4] bg-white py-4 shadow-2xs">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />

              <div className="animate-marquee flex w-max gap-4 px-4">
                {marqueeClients.map((client, idx) => (
                  <div
                    key={`${client.id}-${idx}`}
                    title={client.name}
                    className="flex h-18 w-36 shrink-0 items-center justify-center rounded-xl border border-[#E2E7E4] bg-[#F6F8F7] px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#125B33]/40 hover:bg-white hover:shadow-sm"
                  >
                    <img
                      src={client.logoPath}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-11 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BottomCTASection />
    </>
  );
}
