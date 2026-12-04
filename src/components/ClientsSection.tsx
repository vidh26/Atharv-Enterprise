import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import {
  COMPANY_INFO,
  VALUABLE_CLIENTS,
  type ClientSector,
} from '../data/fabricationData';

const SECTOR_FILTERS: Array<'All' | ClientSector> = [
  'All',
  'Pharma & Healthcare',
  'Chemical & Agro',
  'Dyes & Pigments',
  'Engineering & Power',
];

export function ClientsSection() {
  const [activeSector, setActiveSector] = useState<'All' | ClientSector>('All');

  const filteredClients =
    activeSector === 'All'
      ? VALUABLE_CLIENTS
      : VALUABLE_CLIENTS.filter((client) => client.sector === activeSector);

  return (
    <section
      id="clients"
      className="bg-[#F6F8F7] py-20 sm:py-24 border-t border-[#E2E7E4]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Centered Commitment Quote Card */}
        <div className="mx-auto max-w-3xl text-center space-y-7">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111915]">
            Built on Long-Term{' '}
            <span className="text-[#062917]">Client Partnerships</span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative overflow-hidden rounded-2xl border border-[#E2E7E4] bg-white px-7 py-9 sm:px-10 shadow-[0_12px_32px_rgba(6,41,23,0.06)]"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#125B33] via-[#F4C93B] to-[#125B33]" />
            <Quote className="mx-auto h-7 w-7 text-[#F4C93B] fill-[#F4C93B]/30" />
            <blockquote className="mt-4 text-base sm:text-lg leading-relaxed text-[#111915] font-medium">
              “We believe in building long-term partnerships based on trust,
              performance, and reliability. Guided by our motto, ‘We believe in
              Accuracy,’ we are committed to delivering exceptional insulation
              solutions on or before schedule.”
            </blockquote>
            <div className="mt-6 flex flex-col items-center">
              <div className="text-sm font-bold text-[#062917]">
                {COMPANY_INFO.name}
              </div>
              <div className="text-xs text-[#4D5952]">
                Sister Company of {COMPANY_INFO.sisterCompany} • Est.{' '}
                {COMPANY_INFO.established}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Client Roster with Animated Sector Filter */}
        <div className="space-y-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="inline-block rounded-md bg-[#062917] px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-[#F4C93B] uppercase">
              Our Valuable Clients ({filteredClients.length})
            </div>
            <p className="max-w-xl text-sm text-[#4D5952]">
              Official client partner marks featured in the Atharv Enterprise
              corporate brochure across Gujarat’s industrial clusters.
            </p>

            <div
              role="tablist"
              aria-label="Filter clients by industry sector"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#E2E7E4] bg-white p-1.5 shadow-2xs"
            >
              {SECTOR_FILTERS.map((sector) => {
                const active = activeSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSector(sector)}
                    className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-[#F4C93B]'
                        : 'text-[#4D5952] hover:text-[#125B33]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="clients-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#062917] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{sector}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E7E4] bg-white p-5 sm:p-7 shadow-[0_10px_30px_rgba(6,41,23,0.04)]">
            <motion.div
              layout
              className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7"
            >
              {filteredClients.map((client) => (
                <motion.div
                  layout
                  key={client.id}
                  title={client.name}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="group relative overflow-hidden flex flex-col items-center justify-between rounded-xl border border-[#E2E7E4] bg-[#F6F8F7]/70 p-3 transition-shadow duration-200 hover:border-[#125B33]/40 hover:bg-white hover:shadow-[0_12px_26px_rgba(6,41,23,0.09)]"
                >
                  <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#125B33] transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex h-16 w-full items-center justify-center">
                    <img
                      src={client.logoPath}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2 w-full truncate text-center text-[10px] font-medium text-[#4D5952] group-hover:text-[#062917]">
                    {client.displayLabel ?? client.sector}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
