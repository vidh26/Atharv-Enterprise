import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  VALUABLE_CLIENTS,
  YEARS_OF_EXPERIENCE,
} from '../data/fabricationData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-start">
          {/* Left Column: Full Uncropped Heat Exchanger HD Photo + Since 2010 Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-[#E2E7E4] bg-[#F6F8F7] shadow-sm">
                <img
                  src="/images/brochure/photo-heat-exchanger.jpg"
                  alt="Insulated industrial heat exchanger by Atharv Enterprise"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Overlapping White Badge Matching 'Since' Reference */}
              <div className="absolute -bottom-5 right-5 rounded-2xl border border-[#E2E7E4] bg-white px-6 py-4 shadow-lg text-right">
                <div className="text-[11px] font-semibold text-[#4D5952] uppercase tracking-wider">
                  Since
                </div>
                <div className="mt-0.5 font-display text-3xl sm:text-4xl font-extrabold text-[#125B33]">
                  {COMPANY_INFO.established}
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#111915]">
                The Atharv Enterprise Standard
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#4D5952]">
                {COMPANY_INFO.aboutParagraphs[1]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#125B33] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#092D1B]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Us Now</span>
                </a>
                <a
                  href="tel:+919824906624"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4DDD8] bg-[#F6F8F7] px-5 py-2.5 text-xs font-semibold text-[#092D1B] transition-colors hover:bg-[#EAEFED]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>+91 98249 06624</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: About Copy + KPIs + Full Uncropped Brochure Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#111915] leading-[1.15]">
                Precision insulation from{' '}
                <span className="text-[#125B33] underline decoration-[#F4C93B] decoration-4 underline-offset-4">
                  Atharv Enterprise
                </span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#4D5952]">
                {COMPANY_INFO.aboutParagraphs[0]}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#4D5952]">
                {COMPANY_INFO.aboutParagraphs[2]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-y border-[#E2E7E4] py-6">
              <div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#125B33]">
                  {YEARS_OF_EXPERIENCE}+
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-[#4D5952]">
                  Years of Industrial Expertise (Est. {COMPANY_INFO.established})
                </div>
              </div>

              <div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#125B33]">
                  {VALUABLE_CLIENTS.length}+
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-[#4D5952]">
                  Leading Pharma, Chemical &amp; Power Clients
                </div>
              </div>
            </div>

            {/* Full 16:9 High-Resolution Industrial Equipment Views */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E2E7E4]">
                <img
                  src="/images/brochure/photo-cryo-vessels.jpg"
                  alt="Cylindrical and vertical process vessels with radial cladding"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E2E7E4]">
                <img
                  src="/images/brochure/photo-cold-chiller.jpg"
                  alt="Cold nitrile rubber and stainless valve manifolds"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E2E7E4]">
                <img
                  src="/images/brochure/photo-thermal-rack.jpg"
                  alt="Overhead aluminum-clad thermal pipeline rack"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
