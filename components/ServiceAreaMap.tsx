/**
 * A schematic (not to scale) of the Volusia County coast: the four beach
 * towns north to south along the Atlantic, with DeLand inland.
 */
const towns = [
  { name: "Ormond Beach", x: 196, y: 52 },
  { name: "Daytona Beach", x: 214, y: 118 },
  { name: "Port Orange", x: 228, y: 172, home: true },
  { name: "New Smyrna Beach", x: 252, y: 262 },
  { name: "DeLand", x: 78, y: 196, inland: true },
];

export default function ServiceAreaMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 320"
      role="img"
      aria-label="Service area: Ormond Beach, Daytona Beach, Port Orange and New Smyrna Beach along the Atlantic coast, and DeLand inland"
      className={className}
      fontFamily="var(--font-sans)"
    >
      {/* Ocean */}
      <path d="M190 0 C200 80 232 170 268 320 L340 320 L340 0 Z" fill="var(--color-teal-100)" />
      {/* Coastline */}
      <path d="M190 0 C200 80 232 170 268 320" fill="none" stroke="var(--color-teal)" strokeWidth="2" />
      {/* Barrier island */}
      <path d="M204 10 C214 86 244 172 280 310" fill="none" stroke="var(--color-teal)" strokeWidth="1.5" strokeDasharray="2 5" strokeLinecap="round" />
      <text x="300" y="150" fontSize="12" fontWeight="600" fill="var(--color-teal)" transform="rotate(76 300 150)" textAnchor="middle">
        Atlantic Ocean
      </text>
      {/* Road inland to DeLand */}
      <path d="M78 196 C130 190 180 150 214 118" fill="none" stroke="var(--color-line)" strokeWidth="2" />

      {towns.map((town) => (
        <g key={town.name}>
          <circle
            cx={town.x}
            cy={town.y}
            r={town.home ? 8 : 5}
            fill={town.home ? "var(--color-terracotta)" : "var(--color-navy)"}
            stroke="var(--color-sand)"
            strokeWidth="2"
          />
          <text
            x={town.inland ? town.x : town.x - 14}
            y={town.inland ? town.y - 14 : town.y + 5}
            textAnchor={town.inland ? "middle" : "end"}
            fontSize={town.home ? 16 : 14}
            fontWeight={town.home ? 700 : 600}
            fill="var(--color-navy)"
          >
            {town.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
