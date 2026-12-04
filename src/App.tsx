import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';

interface ErrorBoundaryState {
  hasError: boolean;
}

class PageErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl px-6 py-24 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#062917]">
            Unable to display this page
          </h1>
          <p className="text-sm text-[#4D5952]">
            Please reload the page or return to the Atharv Enterprise homepage.
          </p>
          <a
            href="/"
            className="inline-block rounded-lg bg-[#125B33] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Return Home
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Atharv Enterprise — Insulation Engineers & Contractors | Ankleshwar',
  '/about': 'About Us | Atharv Enterprise — Est. 2010, GIDC Ankleshwar',
  '/services': 'Insulation & HVAC Services | Atharv Enterprise',
  '/industries': 'Industries We Serve | Atharv Enterprise',
  '/clients': 'Our Valuable Clients | Atharv Enterprise',
  '/contact': 'Contact & Request a Quote | Atharv Enterprise',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[pathname] ??
      'Page Not Found | Atharv Enterprise';
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-28 text-center space-y-5">
      <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#125B33]">
        404 • Route Not Found
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#062917]">
        This page could not be found
      </h1>
      <p className="text-sm text-[#4D5952]">
        Explore our industrial insulation disciplines or return to the Atharv
        Enterprise homepage.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          to="/"
          className="rounded-lg bg-[#125B33] px-6 py-3 text-sm font-semibold text-white hover:bg-[#092D1B]"
        >
          Back to Home
        </Link>
        <Link
          to="/services"
          className="rounded-lg border border-[#D4DDD8] bg-[#F6F8F7] px-6 py-3 text-sm font-semibold text-[#062917] hover:bg-[#EAEFED]"
        >
          View Services
        </Link>
      </div>
    </section>
  );
}

export function App() {
  const [selectedService, setSelectedService] = useState('Thermal Insulation');

  return (
    <BrowserRouter>
      <RouteEffects />
      <div className="flex min-h-screen flex-col bg-white text-[#111915]">
        <Navbar />

        <main className="flex-1">
          <PageErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/services"
                element={
                  <ServicesPage
                    onSelectService={(title) => setSelectedService(title)}
                  />
                }
              />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/clients" element={<ClientsPage />} />
              <Route
                path="/contact"
                element={
                  <ContactPage
                    selectedService={selectedService}
                    onChangeService={setSelectedService}
                  />
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageErrorBoundary>
        </main>

        <Footer />
        <MobileActionBar />
      </div>
    </BrowserRouter>
  );
}

export default App;
