import { metrics, rooms } from "@/lib/roombook";

export default function ReportsPage() {
  return (
    <div className="stack gap24">
      <section className="card">
        <p className="eyebrow">Reporting</p>
        <h2>Operational metrics</h2>
        <p className="muted">
          Utilization and lifecycle rates generated from the seeded booking portfolio.
        </p>
      </section>

      <section className="grid twoCol">
        {metrics().map((item) => (
          <article className="card statCard" key={item.label}>
            <p className="muted small">{item.label}</p>
            <strong className="metricValue">{item.value}</strong>
          </article>
        ))}
      </section>

      <section className="card">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Inventory insights</p>
            <h3>Demand by room</h3>
          </div>
        </div>
        <div className="stack gap12">
          {rooms.map((room) => (
            <div className="rowCard" key={room.id}>
              <div>
                <strong>{room.name}</strong>
                <p className="muted small">{room.location}</p>
              </div>
              <span className="badge neutral">{room.capacity} seats</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
