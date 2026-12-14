interface CourtProps {
  children?: React.ReactNode; // players and ball go here later
}

// NBA half court, measured in feet. Baseline at the top (y = 0).
const BASKET = { x: 25, y: 5.25 };

export default function Court({ children }: CourtProps) {
  return (
    <svg
      className="court"
      viewBox="0 0 50 47"
      role="img"
      aria-label="Basketball half court"
    >
      {/* floor */}
      <rect x="0" y="0" width="50" height="47" className="floor" />

      <g className="lines">
        {/* outer boundary */}
        <rect x="0" y="0" width="50" height="47" />
        {/* lane (the paint): 16 ft wide, 19 ft deep */}
        <rect x="17" y="0" width="16" height="19" />
        {/* free throw circle */}
        <circle cx="25" cy="19" r="6" />
        {/* three-point line: straight corners, then a 23.75 ft arc */}
        <path d="M 3 14.2 L 3 0" />
        <path d="M 3 14.2 A 23.75 23.75 0 0 0 47 14.2" />
        <path d="M 47 14.2 L 47 0" />
        {/* restricted area: 4 ft half-circle under the basket */}
        <path d="M 21 5.25 A 4 4 0 0 0 29 5.25" />
        {/* half-court circle */}
        <path d="M 19 47 A 6 6 0 0 1 31 47" />
        {/* backboard */}
        <line x1="22" y1="4" x2="28" y2="4" />
      </g>

      {/* rim */}
      <circle cx={BASKET.x} cy={BASKET.y} r="0.75" className="rim" />

      {children}
    </svg>
  );
}