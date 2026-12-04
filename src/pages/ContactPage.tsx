import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { QuoteBannerSection } from '../components/QuoteBannerSection';
import { COMPANY_INFO } from '../data/fabricationData';

interface ContactPageProps {
  selectedService: string;
  onChangeService: (serviceTitle: string) => void;
}

export function ContactPage({
  selectedService,
  onChangeService,
}: ContactPageProps) {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const copyCredential = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Ankleshwar Head Office & Workshop"
        title="Contact & Request a Quote"
        subtitle={`Reach Atharv Enterprise at ${COMPANY_INFO.address} or call ${COMPANY_INFO.phones.join(', ')}.`}
        breadcrumb="Contact"
      />

      <QuoteBannerSection
        selectedService={selectedService}
        onChangeService={onChangeService}
      />

      {/* Statutory Registrations Band with One-Click Copy */}
      <section className="bg-[#F6F8F7] py-16 border-t border-[#E2E7E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#125B33]">
              Statutory &amp; Vendor Compliance
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111915]">
              Registered Vendor Credentials
            </h2>
            <p className="text-xs sm:text-sm text-[#4D5952]">
              Click any credential below to copy it for vendor registration or PO
              onboarding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPANY_INFO.registrations.map((reg, idx) => {
              const isCopied = copiedLabel === reg.label;
              return (
                <motion.button
                  key={reg.label}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 26,
                    delay: idx * 0.03,
                  }}
                  onClick={() => copyCredential(reg.label, reg.value)}
                  className="group relative overflow-hidden text-left rounded-xl border border-[#E2E7E4] bg-white p-5 shadow-2xs transition-shadow hover:border-[#125B33]/40 hover:shadow-[0_14px_30px_rgba(6,41,23,0.09)] cursor-pointer"
                >
                  <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#125B33] transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#125B33]">
                      {reg.label}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-[#F6F8F7] px-2 py-0.5 text-[10px] font-semibold text-[#4D5952] group-hover:bg-[#125B33] group-hover:text-white transition-colors">
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </span>
                  </div>
                  <div className="mt-2 font-mono text-sm font-semibold text-[#111915] break-all">
                    {reg.value}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
