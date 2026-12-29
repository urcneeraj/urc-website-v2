const metrics = [
  [
    "550",
    "mm",
    "Cleaning width",
    "M4 6v24M32 6v24M4 18h28M11 11l-7 7 7 7m14-14 7 7-7 7",
  ],
  ["6–8", "hrs", "Working time", "M3 11h27v16H3zM33 16v6M18 14l-4 6h5l-3 5"],
  [
    "40 / 45",
    "L",
    "Fresh / recovery tanks",
    "M18 3C15 9 7 17 7 22a11 11 0 0 0 22 0c0-5-8-13-11-19ZM12 22q0 5 6 6",
  ],
  [
    "LiDAR",
    "SLAM",
    "Navigation",
    "M18 18 29 7M32 18a14 14 0 1 1-14-14M26 18a8 8 0 1 1-8-8M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  ],
];
export function Metrics() {
  return (
    <section className="metrics" aria-label="X40 specifications" id="x40-specs">
      <div className="shell">
        {metrics.map(([value, unit, label, d]) => (
          <div key={label}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              aria-hidden
            >
              <path d={d} />
            </svg>
            <div>
              <strong>
                {value} <small>{unit}</small>
              </strong>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
