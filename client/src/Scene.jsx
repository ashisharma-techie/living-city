// A drawing of one district that reacts to live data.
const HEIGHTS = {
  residential: [34, 46, 30, 42, 36, 48],
  commercial: [60, 82, 50, 90, 68, 74],
  industrial: [40, 56, 34, 48, 62, 38],
  green: [22, 30, 18, 26, 20, 28],
};

export default function Scene({ district: d }) {
  const cars = Math.round(d.traffic / 14); // more traffic, more cars
  const jam = d.activeEvent?.type === "TRAFFIC_JAM";

  return (
    <svg className="scene" viewBox="0 0 300 130" role="img" aria-label={`${d.name} skyline`}>
      <circle className="sun" cx="262" cy="24" r="13" />
      {HEIGHTS[d.id].map((h, i) => (
        <g key={i} transform={`translate(${10 + i * 47} ${105 - h})`}>
          <rect className="building" width="36" height={h} />
          {d.id === "residential" && <path className="roof" d="M-3 0 L18 -16 L39 0Z" />}
          {d.id === "industrial" && i % 2 === 0 && (
            <>
              <rect className="building" x="24" y="-18" width="8" height="18" />
              <circle className="smoke" cx="28" cy="-22" r="7" />
            </>
          )}
          {d.id === "green" && <circle className="tree" cx="18" cy="-10" r="17" />}
          {[8, 22].map((x) =>
            Array.from({ length: Math.floor(h / 16) }, (_, row) => (
              <rect key={`${x}-${row}`} className="window" x={x} y={7 + row * 15} width="6" height="7" />
            ))
          )}
        </g>
      ))}
      <rect className="smog" width="300" height="105" style={{ opacity: d.pollution / 160 }} />
      <rect className="road" y="105" width="300" height="25" />
      <line className="lane" x1="0" x2="300" y1="117" y2="117" />
      {Array.from({ length: cars }, (_, i) => (
        <rect
          key={i}
          className="car"
          y={i % 2 ? 120 : 108}
          width="17"
          height="7"
          rx="3"
          style={{ animationDuration: jam ? "30s" : "6s", animationDelay: `-${i * (jam ? 4.3 : 0.85)}s` }}
        />
      ))}
    </svg>
  );
}
