import { PageBanner } from '../components/PageBanner';
import { ClientsSection } from '../components/ClientsSection';
import { BottomCTASection } from '../components/BottomCTASection';

export function ClientsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Trust, Performance & Reliability"
        title="Our Valuable Clients"
        subtitle="Long-term industrial partnerships built on timely project completion, qualified engineering supervision, and accurate thermal and cold insulation."
        breadcrumb="Clients"
      />
      <ClientsSection />
      <BottomCTASection />
    </>
  );
}
