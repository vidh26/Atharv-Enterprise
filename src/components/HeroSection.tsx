import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import {
  COMPANY_INFO,
  INSULATION_SERVICES,
  VALUABLE_CLIENTS,
  YEARS_OF_EXPERIENCE,
} from '../data/fabricationData';

export function HeroSection() {
  return (
    <section
      id="top"
      data-nav-surface="dark"
      className="relative flex min-h-[640px] lg:min-h-[700px] flex-col justify-between overflow-hidden bg-[#062917] text-white"
    >
      {/* Full-Bleed Industrial Backdrop with Directional Forest-Green Scrim */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/brochure/photo-pipe-bridge.jpg"
          alt="Atharv Enterprise thermal and cold insulated industrial pipe rack"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,41,23,0.96) 0%, rgba(6,41,23,0.88) 46%, rgba(6,41,23,0.58) 76%, rgba(6,41,23,0.35) 100%)',
          }}
        />
        <div className="lg:hidden absolute inset-0 bg-[#062917]/86" />
      </div>

      {/* Main Hero Copy (extra top padding for fixed transparent navbar) */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-8 pt-32 pb-14 sm:pt-36 sm:pb-18 lg:pt-36 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="max-w-2xl space-y-6"
        >
          
          
          <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#F4C93B]/35 bg-[#062917]/75 px-3 py-2 backdrop-blur-sm sm:rounded-full sm:px-3.5 sm:py-1.5">
  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F4C93B]" />

  <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
    <span className="font-mono text-[10px] font-bold tracking-wider text-[#F4C93B] sm:text-[11px]">
      Est. {COMPANY_INFO.established}
    </span>

    <span className="hidden text-[#F4C93B] sm:inline">•</span>

    <span className="break-words font-mono text-[10px] font-semibold leading-snug text-[#F4C93B] sm:text-[11px]">
      Sister Company of {COMPANY_INFO.sisterCompany}
    </span>
  </div>
</div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-white">
            Specialist In All Types Of{' '}
            <span className="text-[#F4C93B]">
              Thermal &amp; Cold Insulation.
            </span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base leading-[1.7] text-[#D8E5DD]">
            Turnkey engineering, workshop metal cladding, and site contracting
            for{' '}
            <strong className="font-semibold text-white">
              Thermal, Cold, Cryogenic, Acoustic, Dual &amp; Underdeck
            </strong>{' '}
            systems across Chemical, Pharma, Bulk Drug, Dye &amp; Power plants.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F4C93B] px-6 py-3.5 text-sm font-bold text-[#062917] shadow-lg transition-colors hover:bg-white"
            >
              <span>Explore Insulation Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <span>Request Site Survey &amp; Quote</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Integrated Trust Bar */}
      <div className="relative border-t border-white/15 bg-[#062917]/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 items-center">
            <div className="border-l-2 border-[#F4C93B] pl-3">
              <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {YEARS_OF_EXPERIENCE}+ Years
              </div>
              <div className="text-[11px] font-medium text-[#C6D9CD]">
                Industrial Expertise
              </div>
            </div>

            <div className="border-l-2 border-[#F4C93B] pl-3">
              <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {VALUABLE_CLIENTS.length}+ Clients
              </div>
              <div className="text-[11px] font-medium text-[#C6D9CD]">
                Pharma, Chemical &amp; Power
              </div>
            </div>

            <div className="border-l-2 border-[#F4C93B] pl-3">
              <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {INSULATION_SERVICES.length} Systems
              </div>
              <div className="text-[11px] font-medium text-[#C6D9CD]">
                Thermal to Cryogenic
              </div>
            </div>

            <div className="border-l-2 border-[#F4C93B] pl-3">
              <div className="inline-flex items-center gap-1.5 font-display text-sm sm:text-base font-bold text-[#F4C93B]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>GIDC Ankleshwar</span>
              </div>
              <div className="text-[11px] font-medium text-[#C6D9CD]">
                “{COMPANY_INFO.motto}”
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
