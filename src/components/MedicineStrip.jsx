// Back of a medicine strip with six numbered parts. Colours and font come from the theme.
const markers = [
  [38, 165, 1],
  [84, 104, 2],
  [84, 166, 3],
  [84, 206, 4],
  [84, 246, 5],
  [84, 286, 6],
]

export default function MedicineStrip() {
  return (
    <svg viewBox="0 0 520 330" role="img" aria-label="Back of a medicine strip with six numbered parts" className="h-auto w-full font-sans">
      <defs>
        <linearGradient id="foil" x2="1" y2="1">
          <stop stopColor="#f8fafb" />
          <stop offset=".5" stopColor="#dae1e6" />
          <stop offset="1" stopColor="#f1f4f6" />
        </linearGradient>
      </defs>
      <rect x="4" y="10" width="512" height="310" rx="20" fill="url(#foil)" stroke="#b7c3cb" />
      <rect x="34" y="10" width="9" height="310" fill="#c9253a" />
      <g className="fill-ink" fontSize="18">
        <text x="112" y="62" fontSize="28" className="font-display font-semibold">Amoxera 625</text>
        <text x="112" y="104">Amoxicillin 500 mg +</text>
        <text x="112" y="129">clavulanic acid 125 mg tablets</text>
        <text x="112" y="172">Batch no. <tspan fontWeight="700">AX2604</tspan></text>
        <text x="112" y="212">Mfg 05/2026, Exp <tspan fontWeight="700">04/2028</tspan></text>
        <text x="112" y="252">MRP <tspan fontWeight="700">₹175.00</tspan> for 10, incl. taxes</text>
        <text x="112" y="292" fontSize="16">Made by Meridon Pharma</text>
      </g>
      <g textAnchor="middle" fontSize="18" fontWeight="700">
        {markers.map(([x, y, n]) => (
          <g key={n}>
            <circle cx={x} cy={y} r="16" className="fill-brand" stroke="#fff" strokeWidth="2" />
            <text x={x} y={y + 6} fill="#fff">{n}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
