import { PageBanner } from '../components/PageBanner';
import { AboutSection } from '../components/AboutSection';
import { AccuracyBannerSection } from '../components/AccuracyBannerSection';
import { BottomCTASection } from '../components/BottomCTASection';
import { COMPANY_INFO } from '../data/fabricationData';

export function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow={`Established ${COMPANY_INFO.established} • ${COMPANY_INFO.city}`}
        title="About Atharv Enterprise"
        subtitle={`Sister company of ${COMPANY_INFO.sisterCompany}. Guided by our motto “${COMPANY_INFO.motto},” delivering reliable thermal, cold, cryogenic, and HVAC insulation solutions on or before schedule.`}
        breadcrumb="About Us"
      />
      <AboutSection />
      <AccuracyBannerSection />
      <BottomCTASection />
    </>
  );
}
