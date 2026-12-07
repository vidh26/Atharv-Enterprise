import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  FileText,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { AtharvLogo } from './AtharvLogo';
import { COMPANY_INFO, INSULATION_SERVICES } from '../data/fabricationData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
];

const HOME_SCROLL_SECTIONS: Array<{ id: string; navPath: string }> = [
  { id: 'top', navPath: '/' },
  { id: 'home-about', navPath: '/about' },
  { id: 'home-services', navPath: '/services' },
  { id: 'home-industries', navPath: '/industries' },
  { id: 'home-clients', navPath: '/clients' },
  { id: 'home-contact', navPath: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollSpyPath, setScrollSpyPath] = useState<string>('/');
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setScrollSpyPath('/');
    setHoveredPath(null);
    setScrolled(false);
  }

  useEffect(() => {
    const updateOnScroll = () => {
      setScrolled(window.scrollY > 40);

      if (pathname !== '/') return;

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (reachedBottom) {
        setScrollSpyPath('/contact');
        return;
      }

      const triggerY = Math.min(240, window.innerHeight * 0.34);
      let currentPath = '/';
      for (const sec of HOME_SCROLL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          currentPath = sec.navPath;
        }
      }
      setScrollSpyPath(currentPath);
    };

    const rafId = requestAnimationFrame(updateOnScroll);
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateOnScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const currentRoutePath =
    pathname === '/'
      ? scrollSpyPath
      : NAV_ITEMS.find((item) =>
          item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
        )?.to ?? '/';

  const activeUnderlineTarget = hoveredPath ?? currentRoutePath;
  const isTransparent = !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/96 backdrop-blur-md border-[#E2E7E4] shadow-[0_6px_24px_rgba(6,41,23,0.08)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-22 items-center justify-between gap-6">
          <Link
            to="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#125B33] rounded-lg"
          >
            <AtharvLogo size="sm" inverted={isTransparent} />
          </Link>

          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden lg:flex items-center gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentRoutePath === item.to;
              const showUnderline = activeUnderlineTarget === item.to;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.to}
                    ref={dropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={() => {
                      setServicesOpen(true);
                      setHoveredPath(item.to);
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="relative flex items-center rounded-lg px-3 py-2">
                      {hoveredPath === item.to && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className={`absolute inset-0 rounded-lg ${
                            isTransparent ? 'bg-white/10' : 'bg-[#F6F8F7]'
                          }`}
                        />
                      )}

                      <NavLink
                        to={item.to}
                        onClick={() => setServicesOpen(false)}
                        className={`relative z-10 inline-flex items-center text-[15px] transition-colors ${
                          isTransparent
                            ? active
                              ? 'font-semibold text-[#F4C93B]'
                              : 'font-medium text-white/95 hover:text-[#F4C93B]'
                            : active
                              ? 'font-semibold text-[#125B33]'
                              : 'font-medium text-[#111915] hover:text-[#125B33]'
                        }`}
                      >
                        <span>{item.label}</span>
                      </NavLink>

                      <button
                        type="button"
                        aria-label="Toggle Services Menu"
                        aria-expanded={servicesOpen}
                        onClick={() => setServicesOpen((prev) => !prev)}
                        className={`relative z-10 ml-1 inline-flex h-6 w-6 items-center justify-center rounded-md cursor-pointer transition-colors ${
                          isTransparent
                            ? 'text-white/80 hover:text-[#F4C93B]'
                            : 'text-[#4D5952] hover:text-[#125B33]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            servicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {showUnderline && (
                        <motion.span
                          layoutId="nav-green-underline"
                          transition={{
                            type: 'spring',
                            stiffness: 460,
                            damping: 34,
                          }}
                          className="absolute inset-x-3 bottom-0.5 h-[2.5px] rounded-full bg-[#125B33]"
                        />
                      )}
                    </div>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute left-0 top-full pt-2.5 w-80"
                        >
                          <div className="rounded-xl border border-[#E2E7E4] bg-white p-2 shadow-xl">
                            {INSULATION_SERVICES.map((srv) => (
                              <Link
                                key={srv.id}
                                to={`/services#${srv.id}`}
                                onClick={() => setServicesOpen(false)}
                                className="flex items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#F6F8F7] group"
                              >
                                <div>
                                  <div className="text-sm font-semibold text-[#111915] group-hover:text-[#125B33]">
                                    {srv.title}
                                  </div>
                                  <div className="text-[11px] text-[#4D5952]">
                                    {srv.tempRange}
                                  </div>
                                </div>
                                <span className="mt-0.5 font-mono text-xs font-semibold text-[#125B33]">
                                  {srv.number}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setHoveredPath(item.to)}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={`relative inline-flex items-center rounded-lg px-3.5 py-2 text-[15px] transition-colors ${
                      isTransparent
                        ? active
                          ? 'font-semibold text-[#F4C93B]'
                          : 'font-medium text-white/95 hover:text-[#F4C93B]'
                        : active
                          ? 'font-semibold text-[#125B33]'
                          : 'font-medium text-[#111915] hover:text-[#125B33]'
                    }`}
                  >
                    {hoveredPath === item.to && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className={`absolute inset-0 rounded-lg ${
                          isTransparent ? 'bg-white/10' : 'bg-[#F6F8F7]'
                        }`}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {showUnderline && (
                      <motion.span
                        layoutId="nav-green-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 460,
                          damping: 34,
                        }}
                        className="absolute inset-x-3.5 bottom-0.5 h-[2.5px] rounded-full bg-[#125B33]"
                      />
                    )}
                  </NavLink>
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                isTransparent
                  ? 'border-white/30 bg-transparent text-white hover:bg-white/10'
                  : 'border-[#D4DDD8] bg-white text-[#125B33] hover:bg-[#F6F8F7]'
              }`}
            >
              <MessageCircle
                className={`h-4 w-4 ${
                  isTransparent ? 'text-[#F4C93B]' : 'text-[#125B33]'
                }`}
              />
              <span>WhatsApp</span>
            </motion.a>

            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#125B33] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#092D1B]"
              >
                <FileText className="h-4 w-4 text-[#F4C93B]" />
                <span>Request Quote</span>
              </Link>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
              isTransparent
                ? 'border-white/30 bg-transparent text-white'
                : 'border-[#D4DDD8] bg-white text-[#062917]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className={`overflow-hidden border-t rounded-b-2xl px-2 lg:hidden ${
                isTransparent
                  ? 'border-white/15 bg-[#062917]/95 backdrop-blur-xl text-white'
                  : 'border-[#E2E7E4] bg-white text-[#111915]'
              }`}
            >
              <div className="py-4 space-y-1">
                {NAV_ITEMS.map((item) =>
                  item.hasDropdown ? (
                    <div key={item.to} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `flex-1 rounded-lg px-3.5 py-2.5 text-base ${
                              isTransparent
                                ? isActive
                                  ? 'bg-white/10 font-semibold text-[#F4C93B] border-l-4 border-[#125B33]'
                                  : 'font-medium text-white hover:bg-white/10'
                                : isActive
                                  ? 'bg-[#F6F8F7] font-semibold text-[#125B33] border-l-4 border-[#125B33]'
                                  : 'font-medium text-[#111915] hover:bg-[#F6F8F7]'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          aria-label="Expand Services"
                          aria-expanded={mobileServicesOpen}
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                            isTransparent
                              ? 'text-white/80 hover:bg-white/10'
                              : 'text-[#4D5952] hover:bg-[#F6F8F7]'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileServicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <div
                          className={`ml-3 border-l-2 pl-3 space-y-1 ${
                            isTransparent
                              ? 'border-white/15'
                              : 'border-[#E2E7E4]'
                          }`}
                        >
                          {INSULATION_SERVICES.map((srv) => (
                            <Link
                              key={srv.id}
                              to={`/services#${srv.id}`}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                                isTransparent
                                  ? 'text-[#D1DFD6] hover:bg-white/10 hover:text-[#F4C93B]'
                                  : 'text-[#4D5952] hover:bg-[#F6F8F7] hover:text-[#125B33]'
                              }`}
                            >
                              <span>{srv.title}</span>
                              <span className="font-mono text-xs">
                                {srv.number}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-lg px-3.5 py-2.5 text-base ${
                          isTransparent
                            ? isActive
                              ? 'bg-white/10 font-semibold text-[#F4C93B] border-l-4 border-[#125B33]'
                              : 'font-medium text-white hover:bg-white/10'
                            : isActive
                              ? 'bg-[#F6F8F7] font-semibold text-[#125B33] border-l-4 border-[#125B33]'
                              : 'font-medium text-[#111915] hover:bg-[#F6F8F7]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )
                )}
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <a
                    href="tel:+919824906624"
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg border py-3 text-sm font-semibold ${
                      isTransparent
                        ? 'border-white/25 bg-white/10 text-white'
                        : 'border-[#D4DDD8] bg-[#F6F8F7] text-[#125B33]'
                    }`}
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#125B33] py-3 text-sm font-semibold text-white"
                  >
                    <FileText className="h-4 w-4 text-[#F4C93B]" />
                    <span>Request Quote</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
