import { useState, useRef } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Upload,
} from 'lucide-react';
import { COMPANY_INFO, INSULATION_SERVICES } from '../data/fabricationData';

interface QuoteBannerSectionProps {
  selectedService: string;
  onChangeService: (serviceTitle: string) => void;
}

export function QuoteBannerSection({
  selectedService,
  onChangeService,
}: QuoteBannerSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const buildInquiryText = (refId: string) => {
    return [
      `Quote Request (${refId}) - ${COMPANY_INFO.name}`,
      `Service: ${selectedService}`,
      `Name: ${name || '-'}`,
      `Phone: ${phone || '-'}`,
      `Email: ${email || '-'}`,
      `Plant Location: ${location || 'Not specified'}`,
      fileName ? `Attachment Ready: ${fileName} (attach in email/WhatsApp)` : null,
      `Scope: ${message || 'Please contact for site survey & quotation.'}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildWhatsAppUrl = (refId: string) => {
    const text = encodeURIComponent(buildInquiryText(refId));
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
  };

  const buildMailtoUrl = (refId: string) => {
    const subject = encodeURIComponent(
      `Quote Request [${refId}] - ${selectedService} | ${name || 'Client'}`
    );
    const body = encodeURIComponent(buildInquiryText(refId));
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const generateRef = () => `AE-${Math.floor(100000 + Math.random() * 899999)}`;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = generateRef();
    setSubmittedRef(refId);
    window.location.href = buildMailtoUrl(refId);
  };

  const handleWhatsAppDirect = () => {
    if (!name.trim() || !phone.trim()) {
      const formEl = document.getElementById('quote-request-form') as HTMLFormElement | null;
      formEl?.reportValidity();
      return;
    }
    const refId = generateRef();
    setSubmittedRef(refId);
    window.open(buildWhatsAppUrl(refId), '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(buildInquiryText(submittedRef));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="quote"
      data-nav-surface="dark"
      className="relative overflow-hidden bg-[#062917] py-20 sm:py-24 text-white"
    >
      <div className="absolute inset-0">
        <img
          src="/images/brochure/photo-pipe-bridge.jpg"
          alt="Aluminum-clad overhead industrial pipelines"
          className="h-full w-full object-cover object-center opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062917]/95 via-[#062917]/88 to-[#062917]/95" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6 lg:pt-4">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F4C93B] uppercase">
              Request a Quote
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              Ready to Start
              <br />
              Your Project?
            </h2>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#DAE6DF]">
              Whether you need hot pipeline cladding, chilled water nitrile
              rubber lagging, cryogenic PUF/PIR injection, or underdeck roof
              insulation, our Ankleshwar engineering team responds promptly.
            </p>

            <div className="space-y-4 pt-2 text-sm text-[#E4ECE7]">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#F4C93B] mt-1" />
                <div className="space-y-1">
                  <div>{COMPANY_INFO.address}</div>
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4C93B] hover:underline"
                  >
                    <span>Open Workshop in Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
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
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#F4C93B]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#F4C93B] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-6 sm:p-9 backdrop-blur-md shadow-2xl">
              {submittedRef ? (
                <div className="space-y-5 py-4 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F4C93B] text-[#062917]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-xs font-bold tracking-wider text-[#F4C93B] uppercase">
                      Inquiry Prepared • #{submittedRef}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Thank you, {name || 'Client'}.
                    </h3>
                    <p className="mx-auto max-w-md text-sm text-[#DAE6DF]">
                      Your quote summary for <strong>{selectedService}</strong> is
                      ready. If your email app did not open automatically, send it
                      via WhatsApp or copy the summary below.
                      {fileName ? ` Remember to attach "${fileName}".` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <a
                      href={buildWhatsAppUrl(submittedRef)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F4C93B] px-5 py-3 text-xs font-bold text-[#062917] hover:bg-white transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl(submittedRef)}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Re-open Email Draft</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copiedSummary ? 'Copied!' : 'Copy Details'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="text-xs font-semibold text-[#F4C93B] hover:underline cursor-pointer"
                  >
                    Edit or Create Another Request
                  </button>
                </div>
              ) : (
                <form
                  id="quote-request-form"
                  onSubmit={handleEmailSubmit}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      Site Survey &amp; Quotation Form
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#F4C93B]">
                      * Required
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-name"
                        className="block text-[11px] font-semibold text-[#D8E5DD]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        placeholder="e.g. Rajesh Patel"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-[#F4C93B] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-email"
                        className="block text-[11px] font-semibold text-[#D8E5DD]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        placeholder="engineer@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-[#F4C93B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-phone"
                        className="block text-[11px] font-semibold text-[#D8E5DD]"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-[#F4C93B] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-service"
                        className="block text-[11px] font-semibold text-[#D8E5DD]"
                      >
                        Insulation Discipline *
                      </label>
                      <select
                        id="quote-service"
                        value={selectedService}
                        onChange={(e) => onChangeService(e.target.value)}
                        className="w-full rounded-lg border border-white/15 bg-[#062917] px-3.5 py-2.5 text-xs text-white focus:border-[#F4C93B] focus:outline-none"
                      >
                        {INSULATION_SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-location"
                        className="block text-[11px] font-semibold text-[#D8E5DD]"
                      >
                        Plant Location / Industrial Estate
                      </label>
                      <input
                        id="quote-location"
                        type="text"
                        placeholder="e.g. GIDC Ankleshwar, Panoli, Dahej"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-[#F4C93B] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-[11px] font-semibold text-[#D8E5DD]">
                        BOQ / Line List Reference (Optional)
                      </span>
                      <input
                        ref={fileRef}
                        type="file"
                        accept=".pdf,.xlsx,.xls,.dwg,.dxf"
                        onChange={(e) =>
                          setFileName(e.target.files?.[0]?.name ?? null)
                        }
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="flex w-full items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white/85 hover:border-[#F4C93B]/60 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2 truncate">
                          <Upload className="h-3.5 w-3.5 shrink-0 text-[#F4C93B]" />
                          <span className="truncate">
                            {fileName ? fileName : 'Select PDF / Excel / DWG'}
                          </span>
                        </span>
                        <span className="ml-2 shrink-0 rounded bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                          Browse
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-scope"
                      className="block text-[11px] font-semibold text-[#D8E5DD]"
                    >
                      Project Scope &amp; Temperature Range
                    </label>
                    <textarea
                      id="quote-scope"
                      rows={3}
                      placeholder="Pipe sizes, approximate running meters / sq.m, operating temperature, or target timeline..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-[#F4C93B] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4C93B] py-3.5 px-4 text-xs font-bold text-[#062917] shadow-md transition-colors hover:bg-white cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send via Email Draft</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 py-3.5 px-4 text-xs font-bold text-white transition-colors hover:bg-white/20 cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#F4C93B]" />
                      <span>Send Directly on WhatsApp</span>
                    </button>
                  </div>

                  <p className="text-[10px] leading-relaxed text-[#CFE0D6]/85 text-center">
                    Direct coordination from Plot No. 5010/1, GIDC Ankleshwar •
                    Attach your selected BOQ file inside the opened email or
                    WhatsApp chat.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
