import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PageBanner } from '../components/PageBanner';
import { ServicesSection } from '../components/ServicesSection';
import { BottomCTASection } from '../components/BottomCTASection';
import { COMPANY_INFO, type ServiceCategory } from '../data/fabricationData';

interface ServicesPageProps {
  onSelectService: (title: string) => void;
}

export function ServicesPage({ onSelectService }: ServicesPageProps) {
  const { hash } = useLocation();
  const [categoryFilter, setCategoryFilter] = useState<'all' | ServiceCategory>(
    'all'
  );
  const [prevHash, setPrevHash] = useState(hash);

  if (hash !== prevHash) {
    setPrevHash(hash);
    if (hash) {
      setCategoryFilter('all');
    }
  }

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }, [hash]);

  return (
    <>
      <PageBanner
        eyebrow="Engineering, Contracting & Trading"
        title="Insulation & HVAC Services"
        subtitle={COMPANY_INFO.servicesIntro}
        breadcrumb="Services"
      />
      <ServicesSection
        onSelectService={onSelectService}
        activeCategoryFilter={categoryFilter}
        onChangeCategoryFilter={setCategoryFilter}
      />
      <BottomCTASection />
    </>
  );
}
