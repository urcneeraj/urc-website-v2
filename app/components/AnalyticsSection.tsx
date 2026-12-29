export default function AnalyticsSection() {
  return (
    <section className="mist block" id="dashboard">
      <div className="shell company">
        <div>
          <div className="kicker">Fleet management</div>
          <h2>Cleaning cycle report</h2>
          <p>
            Compare time spent scrubbing with travel and charging time to plan
            the next cleaning shift.
          </p>
        </div>
        <div className="report">
          <h3>
            Example cycle <small>Sample data only</small>
          </h3>
          {Object.entries({
            Scrubbing: 46,
            Travel: 29,
            Charging: 17,
            Idle: 8,
          }).map(([label, n]) => (
            <div key={label}>
              <span>{label}</span>
              <meter aria-label={label} min={0} max={100} value={n} />
              <b>{n}%</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
