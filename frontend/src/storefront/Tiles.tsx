/**
 * Cement floor tile (بلاط بلدي). One quarter tile, mirrored four ways, the way
 * the real ones are laid. Colours come from the restaurant's own --sf-* tokens.
 */
function Quarter() {
  return (
    <>
      <rect width="40" height="40" className="sf-t-ground" />
      <path d="M40 0A40 40 0 0 1 0 40V27A27 27 0 0 0 27 0Z" className="sf-t-main" />
      <path d="M0 0H15A15 15 0 0 1 0 15Z" className="sf-t-accent" />
      <path d="M40 40C27 37 21 31 18 18C31 21 37 27 40 40Z" className="sf-t-accent" />
      <path d="M40 40V30L30 40Z" className="sf-t-main" />
    </>
  );
}

export function Tiles({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="sf-tile" width="80" height="80" patternUnits="userSpaceOnUse">
          <Quarter />
          <g transform="matrix(-1 0 0 1 80 0)"><Quarter /></g>
          <g transform="matrix(1 0 0 -1 0 80)"><Quarter /></g>
          <g transform="matrix(-1 0 0 -1 80 80)"><Quarter /></g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sf-tile)" />
    </svg>
  );
}
