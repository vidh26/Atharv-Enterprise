import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/fabricationData';

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3 mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111915]">
            <span className="text-[#125B33]">Industries</span> we serve
          </h2>
          <p className="text-sm sm:text-base text-[#4D5952]">
            Trusted across Chemical, Pharmaceutical, Bulk Drug, Agro-Chemical,
            Dye, Pigment, Power Plants &amp; Commercial HVAC infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES_SERVED.map((sector, idx) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 26,
                delay: idx * 0.04,
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E7E4] bg-[#F6F8F7] shadow-[0_6px_20px_rgba(6,41,23,0.04)] transition-shadow duration-300 hover:border-[#125B33]/40 hover:bg-white hover:shadow-[0_18px_36px_rgba(6,41,23,0.1)]"
            >
              <div className="relative aspect-square overflow-hidden bg-white border-b border-[#E2E7E4]">
                <img
                  src={sector.image}
                  alt={sector.name}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <span className="absolute top-2.5 left-2.5 rounded-md bg-[#062917]/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F4C93B]">
                  0{idx + 1}
                </span>
              </div>

              <div className="flex-1 p-5 space-y-2">
                <h3 className="font-display text-base font-bold text-[#111915] leading-snug group-hover:text-[#125B33] transition-colors">
                  {sector.name}
                </h3>
                <p className="text-xs leading-relaxed text-[#4D5952]">
                  {sector.tagline}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#125B33] px-7 py-3.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#092D1B]"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
