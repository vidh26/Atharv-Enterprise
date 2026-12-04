import { Link } from 'react-router-dom';
import { FileText, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/fabricationData';

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-[#E2E7E4] bg-white/95 backdrop-blur-md px-3 py-2.5 shadow-[0_-6px_20px_rgba(6,41,23,0.08)]"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href="tel:+919824906624"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4DDD8] bg-[#F6F8F7] py-2.5 text-xs font-semibold text-[#062917]"
        >
          <Phone className="h-3.5 w-3.5 text-[#125B33]" />
          <span>Call</span>
        </a>
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4DDD8] bg-white py-2.5 text-xs font-semibold text-[#125B33]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#125B33] py-2.5 text-xs font-semibold text-white"
        >
          <FileText className="h-3.5 w-3.5 text-[#F4C93B]" />
          <span>Get Quote</span>
        </Link>
      </div>
    </div>
  );
}
