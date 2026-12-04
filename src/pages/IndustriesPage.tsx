import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { IndustriesSection } from '../components/IndustriesSection';
import { BottomCTASection } from '../components/BottomCTASection';

const SECTOR_LIST = [
  'Chemical Manufacturing Plants',
  'Pharmaceutical & API Facilities',
  'Bulk Drug & Intermediates Units',
  'Agro-Chemical Processing',
  'Dye & Pigment Factories',
  'Power Plants & Steam Utilities',
  'Industrial & Commercial HVAC',
  'LNG, Liquid Nitrogen & Cryogenic Storage',
];

export function IndustriesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Industrial, Commercial & Infrastructure"
        title="Industries We Serve"
        subtitle="Specialized Thermal, Cold, Cryogenic, Acoustic, Dual, and Underdeck insulation tailored for Gujarat’s chemical, pharmaceutical, bulk drug, dye, pigment, and power sectors."
        breadcrumb="Industries"
      />
      <IndustriesSection />

      {/* Clean Sector Coverage Checklist */}
      <section className="bg-[#F6F8F7] py-16 border-t border-[#E2E7E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111915] mb-8 text-center">
            Complete Process Sector Coverage
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SECTOR_LIST.map((sector, idx) => (
              <motion.div
                key={sector}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -4 }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 26,
                  delay: idx * 0.03,
                }}
                className="flex items-center gap-3 rounded-xl border border-[#E2E7E4] bg-white px-5 py-4 shadow-2xs transition-shadow hover:border-[#125B33]/40 hover:shadow-md"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#125B33]" />
                <span className="text-sm font-semibold text-[#111915]">
                  {sector}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BottomCTASection />
    </>
  );
}
