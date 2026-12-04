import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Thermometer,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  INSULATION_SERVICES,
  type InsulationService,
  type ServiceCategory,
} from '../data/fabricationData';

interface ServicesSectionProps {
  onSelectService?: (title: string) => void;
  activeCategoryFilter?: 'all' | ServiceCategory;
  onChangeCategoryFilter?: (cat: 'all' | ServiceCategory) => void;
}

const SERVICE_TABS: Array<{ id: 'all' | ServiceCategory; label: string }> = [
  { id: 'all', label: 'All 6 Systems' },
  { id: 'hot-dual', label: 'Thermal & Dual' },
  { id: 'cold-cryo', label: 'Cold & Cryogenic' },
  { id: 'acoustic-roof', label: 'Acoustic & Underdeck' },
];

export function ServicesSection({
  onSelectService,
  activeCategoryFilter,
  onChangeCategoryFilter,
}: ServicesSectionProps) {
  const [internalCategory, setInternalCategory] = useState<
    'all' | ServiceCategory
  >('all');
  const [activeService, setActiveService] = useState<InsulationService | null>(
    null
  );

  const selectedCategory = activeCategoryFilter ?? internalCategory;
  const setCategory = onChangeCategoryFilter ?? setInternalCategory;

  const filteredServices =
    selectedCategory === 'all'
      ? INSULATION_SERVICES
      : INSULATION_SERVICES.filter((s) => s.category === selectedCategory);

  useEffect(() => {
    if (!activeService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveService(null);
      } else if (e.key === 'ArrowRight') {
        const idx = INSULATION_SERVICES.findIndex(
          (s) => s.id === activeService.id
        );
        const next =
          INSULATION_SERVICES[(idx + 1) % INSULATION_SERVICES.length];
        setActiveService(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = INSULATION_SERVICES.findIndex(
          (s) => s.id === activeService.id
        );
        const prev =
          INSULATION_SERVICES[
            (idx - 1 + INSULATION_SERVICES.length) % INSULATION_SERVICES.length
          ];
        setActiveService(prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService]);

  const navigateModal = (direction: -1 | 1) => {
    if (!activeService) return;
    const idx = INSULATION_SERVICES.findIndex((s) => s.id === activeService.id);
    const nextIdx =
      (idx + direction + INSULATION_SERVICES.length) %
      INSULATION_SERVICES.length;
    setActiveService(INSULATION_SERVICES[nextIdx]);
  };

  return (
    <section id="services" className="bg-[#F6F8F7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#125B33] uppercase">
            Our Services
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111915]">
            Insulation Engineering Services
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#4D5952]">
            {COMPANY_INFO.servicesIntro}
          </p>

          {/* Animated Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter insulation services"
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E2E7E4] bg-white p-1.5 shadow-2xs"
          >
            {SERVICE_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategory(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#F4C93B]'
                      : 'text-[#4D5952] hover:text-[#125B33]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="services-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#062917] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Numbered Card Grid */}
        <motion.div layout className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {filteredServices.map((srv, idx) => (
            <motion.article
              layout
              id={srv.id}
              key={srv.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -5 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 26,
                delay: idx * 0.03,
              }}
              className="group relative overflow-hidden grid grid-cols-1 sm:grid-cols-12 gap-6 items-center rounded-2xl border border-[#E2E7E4] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(6,41,23,0.04)] transition-shadow duration-300 hover:border-[#125B33]/40 hover:shadow-[0_18px_40px_rgba(6,41,23,0.11)]"
            >
              {/* Top Animated Accent Bar */}
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#125B33] to-[#F4C93B] transition-transform duration-300 group-hover:scale-x-100" />

              {/* Left Text Half */}
              <div className="sm:col-span-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6F8F7] font-mono text-xs font-bold text-[#062917] border border-[#E2E7E4] transition-colors duration-300 group-hover:bg-[#062917] group-hover:text-[#F4C93B] group-hover:border-[#062917]">
                      {srv.number}
                    </span>
                    <span className="rounded-md bg-[#F6F8F7] border border-[#E2E7E4] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#125B33]">
                      {srv.claddingFinish}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#111915] group-hover:text-[#062917]">
                    {srv.title}
                  </h3>

                  <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#062917]">
                    <Thermometer className="h-3.5 w-3.5 text-[#125B33]" />
                    <span>{srv.tempRange}</span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4D5952]">
                    {srv.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {srv.materials.map((mat) => (
                      <span
                        key={mat}
                        className="rounded-md bg-[#F6F8F7] border border-[#E2E7E4] px-2.5 py-1 text-[11px] font-medium text-[#062917]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveService(srv)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D4DDD8] bg-[#F6F8F7] px-4 py-2 text-xs font-semibold text-[#062917] transition-colors hover:bg-[#125B33] hover:text-white hover:border-[#125B33] cursor-pointer"
                  >
                    <span>View Specs</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <Link
                    to="/contact"
                    onClick={() => onSelectService?.(srv.title)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#125B33] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#092D1B]"
                  >
                    <span>Get Quote</span>
                  </Link>
                </div>
              </div>

              {/* Right Photo Panel */}
              <button
                type="button"
                onClick={() => setActiveService(srv)}
                aria-label={`Inspect ${srv.title} specifications`}
                className="relative sm:col-span-6 aspect-[16/10] overflow-hidden rounded-xl border border-[#E2E7E4] bg-[#F6F8F7] cursor-pointer text-left"
              >
                <img
                  src={srv.image}
                  alt={srv.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </button>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-14 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#125B33] px-8 py-4 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#092D1B]"
          >
            <span>Request Insulation Proposal</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Animated Accessible Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs overflow-y-auto"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl border border-[#E2E7E4] bg-white p-6 sm:p-8 shadow-2xl my-auto"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E7E4] text-[#111915] hover:bg-[#F6F8F7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="inline-block rounded-md bg-[#062917] px-3 py-1 font-mono text-xs font-bold text-[#F4C93B]">
                  SERVICE {activeService.number}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E7E4] bg-[#F6F8F7] px-3 py-1 text-xs font-semibold text-[#125B33]">
                  <Thermometer className="h-3.5 w-3.5" />
                  {activeService.tempRange}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E7E4] bg-[#F6F8F7] px-3 py-1 text-xs font-semibold text-[#062917]">
                  <Layers className="h-3.5 w-3.5 text-[#125B33]" />
                  {activeService.claddingFinish}
                </span>
              </div>

              <h3
                id="service-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#111915]"
              >
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4D5952]">
                {activeService.description}
              </p>

              <div className="mt-5 flex items-center justify-center rounded-xl border border-[#E2E7E4] bg-[#F6F8F7] p-3">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-auto max-h-60 rounded-lg object-contain"
                />
              </div>

              <div className="mt-5 space-y-3 rounded-xl bg-[#F6F8F7] p-5 border border-[#E2E7E4]">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#062917]">
                  Materials &amp; Scope Applications
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeService.materials.map((m) => (
                    <span
                      key={m}
                      className="rounded-md bg-white border border-[#D4DDD8] px-3 py-1 text-xs font-semibold text-[#062917]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {activeService.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#111915]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#125B33] mt-0.5" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DDD8] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#062917] hover:bg-[#F6F8F7] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DDD8] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#062917] hover:bg-[#F6F8F7] cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Link
                  to="/contact"
                  onClick={() => {
                    onSelectService?.(activeService.title);
                    setActiveService(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#125B33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#092D1B]"
                >
                  <span>Request Quote for {activeService.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
