import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, INSULATION_SERVICES } from '../data/fabricationData';
import { AtharvLogo } from './AtharvLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer
      id="contact"
      data-nav-surface="dark"
      className="bg-[#062917] pt-20 pb-24 lg:pb-10 text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            We Believe in Accuracy{' '}
            <span className="text-[#F4C93B]">Atharv Enterprise</span>
          </h2>
          <AtharvLogo size="lg" inverted showTagline />
        </div>

        <div className="py-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 border-b border-white/10">
          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Quick Links
            </div>
            <ul className="space-y-2.5 text-sm text-[#D1DFD6]">
              <li>
                <Link to="/" className="hover:text-[#F4C93B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F4C93B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F4C93B] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/clients" className="hover:text-[#F4C93B] transition-colors">
                  Clients
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F4C93B] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Our Services
            </div>
            <ul className="space-y-2.5 text-sm text-[#D1DFD6]">
              {INSULATION_SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/services#${srv.id}`}
                    className="hover:text-[#F4C93B] transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries We Serve */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Industries We Serve
            </div>
            <ul className="space-y-2.5 text-sm text-[#D1DFD6]">
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Chemical &amp; Agro-Chemical
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Pharmaceutical &amp; Bulk Drug
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Dye &amp; Pigment Plants
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Power Plants
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Industrial &amp; Commercial HVAC
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F4C93B] transition-colors">
                  Infrastructure &amp; LNG Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F4C93B]">
              Contact &amp; Workshop
            </div>
            <ul className="space-y-3 text-sm text-[#D1DFD6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F4C93B] mt-1" />
                <div className="space-y-1">
                  <span>{COMPANY_INFO.address}</span>
                  <div>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4C93B] hover:underline"
                    >
                      <span>View Workshop on Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F4C93B]" />
                <span className="font-semibold text-white flex flex-wrap gap-x-2">
                  <a href="tel:+919824906624" className="hover:text-[#F4C93B]">
                    +91 98249 06624
                  </a>
                  <span className="text-white/40">/</span>
                  <a href="tel:+919824206624" className="hover:text-[#F4C93B]">
                    +91 98242 06624
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F4C93B]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#F4C93B] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#F4C93B]" />
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4C93B] transition-colors"
                >
                  {COMPANY_INFO.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Statutory Strip */}
        <div className="py-7 border-b border-white/10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COMPANY_INFO.registrations.map((reg) => (
            <div
              key={reg.label}
              className="rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3"
            >
              <div className="font-mono text-[10px] font-bold tracking-wider text-[#F4C93B]">
                {reg.label}
              </div>
              <div className="mt-1 font-mono text-xs text-white break-all">
                {reg.value}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A5B9AE] text-center md:text-left">
          <span>
            © {CURRENT_YEAR} Atharv Enterprise. All rights reserved. Sister
            Company of {COMPANY_INFO.sisterCompany}.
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
