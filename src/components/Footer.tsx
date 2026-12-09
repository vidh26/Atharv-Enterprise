
import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  INSULATION_SERVICES,
} from '../data/fabricationData';
import { AtharvLogo } from './AtharvLogo';

const CURRENT_YEAR = new Date().getFullYear();

const industries = [
  'Chemical & Agro-Chemical',
  'Pharmaceutical & Bulk Drug',
  'Dye & Pigment Plants',
  'Power Plants',
  'Industrial & Commercial HVAC',
  'Infrastructure & LNG Systems',
];

const linkClass = 'hover:text-[#F4C93B] transition-colors';

export function Footer() {
  return (
    <footer
      id="contact"
      data-nav-surface="dark"
      className="bg-[#062917] pt-10 pb-24 lg:pt-16 lg:pb-8 text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Footer Heading */}
        <div className="pb-7 lg:pb-10 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            We Believe in Accuracy{' '}
            <span className="text-[#F4C93B]">
              Atharv Enterprise
            </span>
          </h2>

          <AtharvLogo size="lg" inverted showTagline />
        </div>

        {/* Footer Columns */}
        <div className="py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-8 lg:gap-8 border-b border-white/10">

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Quick Links
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm text-[#D1DFD6]">
              {[
                ['Home', '/'],
                ['About Us', '/about'],
                ['Services', '/services'],
                ['Industries', '/industries'],
                ['Clients', '/clients'],
                ['Contact', '/contact'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Our Services
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm text-[#D1DFD6]">
              {INSULATION_SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/services#${srv.id}`}
                    className={linkClass}
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="col-span-2 lg:col-span-3 space-y-3">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Industries We Serve
            </h3>

            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#D1DFD6]">
              {industries.map((industry) => (
                <li key={industry}>
                  <Link to="/industries" className={linkClass}>
                    {industry}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-4 space-y-3">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Contact & Workshop
            </h3>

            <ul className="space-y-3 text-xs sm:text-sm text-[#D1DFD6]">

              {/* Address */}
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#F4C93B] mt-0.5" />

                <div>
                  <span>{COMPANY_INFO.address}</span>

                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#F4C93B] hover:underline"
                  >
                    View Workshop on Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#F4C93B] mt-0.5" />

                <div className="flex flex-wrap gap-x-2 gap-y-1 font-semibold text-white">
                  <a href="tel:+919824906624" className={linkClass}>
                    +91 98249 06624
                  </a>

                  <span className="text-white/40">/</span>

                  <a href="tel:+919824206624" className={linkClass}>
                    +91 98242 06624
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-center gap-2 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-[#F4C93B]" />

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className={`${linkClass} break-all`}
                >
                  {COMPANY_INFO.email}
                </a>
              </li>

              {/* Website */}
              <li className="flex items-center gap-2 min-w-0">
                <Globe className="h-4 w-4 shrink-0 text-[#F4C93B]" />

                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} break-all`}
                >
                  {COMPANY_INFO.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Google Maps */}
        <div className="py-7 lg:py-9 border-b border-white/10">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">

            <div>
              <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F4C93B]">
                Find Our Workshop
              </span>

              <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
                Visit Us in Ankleshwar
              </h3>

              <p className="mt-1 text-xs sm:text-sm text-[#D1DFD6]">
                Plot No. 5010/1, GIDC Ankleshwar, Gujarat.
              </p>
            </div>

            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F4C93B] hover:underline"
            >
              Get Directions
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/15 h-[220px] sm:h-[280px] lg:h-[320px] bg-white/5">

            <iframe
              title="Atharv Enterprise Workshop Location"
              src="https://maps.google.com/maps?q=Plot%20No.%205010%2F1%2C%20Beside%20GPCB%20Regional%20Office%2C%20GIDC%20Ankleshwar%2C%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Registrations */}
        <div className="py-6 lg:py-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {COMPANY_INFO.registrations.map((reg) => (
            <div
              key={reg.label}
              className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5"
            >
              <div className="font-mono text-[9px] sm:text-[10px] font-bold tracking-wider text-[#F4C93B]">
                {reg.label}
              </div>

              <div className="mt-1 font-mono text-[10px] sm:text-xs text-white break-all">
                {reg.value}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] sm:text-xs text-[#A5B9AE] text-center md:text-left">

          <span>
            © {CURRENT_YEAR} Atharv Enterprise. All rights reserved.
            <span className="hidden sm:inline">
              {' '}Sister Company of {COMPANY_INFO.sisterCompany}.
            </span>
          </span>

          <span>
            Developed by{' '}
            <a
              href="https://www.camel-communication.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[#F4C93B] underline decoration-white/25 underline-offset-4 transition-colors"
            >
              Camel Communication
            </a>
          </span>

          <span className="text-[#F4C93B] font-medium">
            {COMPANY_INFO.partnerLine}
          </span>
        </div>

      </div>
    </footer>
  );
}
