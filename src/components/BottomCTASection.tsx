import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function BottomCTASection() {
  return (
    <section
      id="home-contact"
      className="relative overflow-hidden bg-[#F4C93B] py-20 sm:py-24 text-[#062917]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-12">
        <img
          src="/images/brochure/photo-pipe-bridge.jpg"
          alt=""
          className="h-full w-full object-cover grayscale"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#062917]">
          Request a Custom Insulation Quote
        </h2>
        <p className="mx-auto max-w-2xl text-sm sm:text-base font-medium text-[#113622]">
          Your Energy Saving Partner — Reach our Ankleshwar engineers for
          Thermal, Cold, Cryogenic, Acoustic, Dual &amp; Underdeck insulation
          requirements.
        </p>
        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#062917] px-8 py-4 text-sm font-bold text-[#F4C93B] shadow-lg transition-colors hover:bg-[#0E4126]"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
