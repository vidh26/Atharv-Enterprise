interface AtharvLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  showTagline?: boolean;
}

/**
 * Exact geometric brand mark matching the Atharv Enterprise brochure logo:
 * - Outer triangle with inner right-open 'E' bars & top wedge
 * - Bold chevron 'ΛTHΛRV' lettering
 * - Tracked 'ENTERPRISE' subtitle
 */
export function AtharvLogo({
  size = 'md',
  inverted = false,
  showTagline = false,
}: AtharvLogoProps) {
  const boxDims =
    size === 'lg' ? 'h-16 w-16' : size === 'sm' ? 'h-11 w-11' : 'h-13 w-13';
  const wordSize =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'sm'
        ? 'text-xl'
        : 'text-2xl';
  const subSize =
    size === 'lg' ? 'text-[11px]' : size === 'sm' ? 'text-[10px]' : 'text-[10.5px]';

  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      {/* Brochure Triangle AE Mark */}
      <div
        className={`flex ${boxDims} shrink-0 items-center justify-center rounded-xl ${
          inverted
            ? 'bg-[#0C3B24] border border-[#F4C93B]/35'
            : 'bg-[#062917] shadow-xs'
        }`}
      >
        <svg
          viewBox="0 0 80 72"
          className="h-[74%] w-[74%]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 6 L72 64 L61 64 L40 24 L19 64 L8 64 Z"
            fill="#F4C93B"
          />
          <polygon points="40,26 47,38 33,38" fill="#F4C93B" />
          <path d="M31 41 H51 V47 H31 Z" fill="#F4C93B" />
          <path d="M26 50 H54 V56 H26 Z" fill="#F4C93B" />
          <path d="M22 59 H58 V64 H22 Z" fill="#F4C93B" />
        </svg>
      </div>

      {/* Exact Chevron Wordmark Matching Brochure */}
      <div className="flex flex-col leading-none">
        <div
          className={`flex items-center gap-[1.5px] font-display ${wordSize} font-extrabold tracking-[0.06em] ${
            inverted ? 'text-[#F4C93B]' : 'text-[#062917]'
          }`}
        >
          <span>Λ</span>
          <span>TH</span>
          <span>Λ</span>
          <span>RV</span>
        </div>
        <span
          className={`mt-1 ${subSize} font-semibold tracking-[0.34em] uppercase ${
            inverted ? 'text-[#E7EFEA]' : 'text-[#3A4D42]'
          }`}
        >
          ENTERPRISE
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium ${
              inverted ? 'text-[#F4C93B]/90' : 'text-[#4D5952]'
            }`}
          >
            Insulation Engineers &amp; Contractors
          </span>
        )}
      </div>
    </div>
  );
}
