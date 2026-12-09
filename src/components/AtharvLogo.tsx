interface AtharvLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  showTagline?: boolean;
}

export function AtharvLogo({
  size = 'md',
  inverted = false,
  showTagline = false,
}: AtharvLogoProps) {
  const heightClass =
    size === 'lg'
      ? 'h-22 sm:h-26'
      : size === 'sm'
        ? 'h-15 sm:h-17'
        : 'h-18';

  return (
    <div className="inline-flex items-center gap-3.5 select-none bg-transparent">
      <div className="relative shrink-0">
        <img
          src="/images/atharv-logo-transparent.png"
          alt="Atharv Enterprise Logo"
          className={`${heightClass} w-auto block object-contain transition-opacity duration-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)] ${
            inverted ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <img
          src="/images/atharv-logo-green.png"
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full block object-contain transition-opacity duration-300 ${
            inverted ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {showTagline && (
        <span
          className={`hidden sm:inline-block text-xs font-medium tracking-wide ${
            inverted ? 'text-[#F4C93B]/90' : 'text-[#4D5952]'
          }`}
        >
          Insulation Engineers &amp; Contractors
        </span>
      )}
    </div>
  );
}
