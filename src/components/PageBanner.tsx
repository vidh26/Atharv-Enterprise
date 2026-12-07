import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section
      data-nav-surface="dark"
      className="relative overflow-hidden bg-[#062917] pt-32 pb-16 sm:pt-36 sm:pb-20 text-white border-b border-[#0C3B24]"
    >
      <div className="absolute inset-0">
        <img
          src="/images/brochure/photo-pipe-bridge.jpg"
          alt=""
          className="h-full w-full object-cover opacity-18"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062917]/96 via-[#062917]/90 to-[#062917]/82" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-xs text-[#C6D9CD]"
        >
          <Link to="/" className="hover:text-[#F4C93B] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="font-semibold text-[#F4C93B]">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl space-y-3">
          <div className="font-mono text-xs font-semibold tracking-[0.18em] text-[#F4C93B] uppercase">
            {eyebrow}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            {title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#D8E5DD]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
