import { defaultPolicy } from "@/lib/roombook";

export default function PoliciesPage() {
  return (
    <div className="stack gap24">
      <section className="card">
        <p className="eyebrow">Admin</p>
        <h2>Policy engine defaults</h2>
        <p className="muted">
          These are the v1 assumptions encoded from the knowledge base open questions.
        </p>
      </section>

      <section className="card detailGrid">
        <div>
          <p className="muted small">Maximum duration</p>
          <strong>{defaultPolicy.maxDurationHours} hours</strong>
        </div>
        <div>
          <p className="muted small">Minimum notice</p>
          <strong>{defaultPolicy.minNoticeMinutes} minutes</strong>
        </div>
        <div>
          <p className="muted small">Cancellation window</p>
          <strong>{defaultPolicy.cancellationWindowMinutes} minutes</strong>
        </div>
        <div>
          <p className="muted small">Check-in opens</p>
          <strong>{defaultPolicy.checkInOpenMinutesBeforeStart} minutes before start</strong>
        </div>
        <div>
          <p className="muted small">Check-in grace</p>
          <strong>{defaultPolicy.checkInGraceMinutes} minutes after start</strong>
        </div>
        <div>
          <p className="muted small">Confirmation mode</p>
          <strong>Automatic in PoC</strong>
        </div>
      </section>
    </div>
  );
}
