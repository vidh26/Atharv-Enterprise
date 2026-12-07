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
      <img
        src="/images/atharv-logo-transparent.png"
        alt="Atharv Enterprise Logo"
        className={`${heightClass} w-auto block shrink-0 object-contain transition-all duration-300 ${
          inverted
            ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)]'
            : 'drop-shadow-[0_1px_2px_rgba(6,41,23,0.3)]'
        }`}
      />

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
