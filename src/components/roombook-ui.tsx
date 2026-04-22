import Link from "next/link";
import {
  bookings,
  defaultPolicy,
  formatDateTime,
  getRoom,
  metrics,
  roomUtilization,
  rooms,
  simulateBookingDecision,
  simulateCancellation,
  simulateCheckIn,
  statusTone,
  type Booking,
  type BookingDecision,
  type BookingStatus,
  type Room,
} from "@/lib/roombook";

export function HeroPanel() {
  return (
    <section className="hero card">
      <div>
        <p className="eyebrow">Knowledge-base-driven prototype</p>
        <h2>Room search, booking, check-in, cancellation, and reporting in one flow.</h2>
        <p className="muted">
          This proof of concept encodes the seven booking states, the transition matrix,
          and the main validation rules from `roombook_sdd_kb.md`.
        </p>
      </div>
      <div className="heroStats">
        <Stat label="States" value="7" />
        <Stat label="Core screens" value="9" />
        <Stat label="Check-in grace" value={`${defaultPolicy.checkInGraceMinutes}m`} />
      </div>
    </section>
  );
}

export function MetricsGrid() {
  return (
    <section className="grid twoCol">
      {metrics().map((item) => (
        <article className="card statCard" key={item.label}>
          <p className="muted small">{item.label}</p>
          <strong className="metricValue">{item.value}</strong>
        </article>
      ))}
    </section>
  );
}

export function StatusLegend() {
  const statuses = Object.keys(statusTone) as BookingStatus[];

  return (
    <section className="card">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Lifecycle</p>
          <h3>Status display rules</h3>
        </div>
      </div>
      <div className="badgeRow">
        {statuses.map((status) => (
          <span className={`badge ${statusTone[status]}`} key={status}>
            {status}
          </span>
        ))}
      </div>
    </section>
  );
}

export function RoomCatalog({ roomList }: { roomList: Room[] }) {
  return (
    <section className="grid roomGrid">
      {roomList.map((room) => (
        <article className="card roomCard" key={room.id}>
          <div className="roomCardTop">
            <div>
              <p className="eyebrow">{room.location}</p>
              <h3>{room.name}</h3>
            </div>
            <span className="badge neutral">{room.capacity} seats</span>
          </div>
          <p className="muted">{room.floor}</p>
          <div className="badgeRow">
            {room.amenities.map((amenity) => (
              <span className="badge muted" key={amenity}>
                {amenity}
              </span>
            ))}
          </div>
          <div className="detailGrid compactGap">
            <div>
              <p className="muted small">Operating hours</p>
              <strong>
                {room.operatingHours.startHour}:00 - {room.operatingHours.endHour}:00 UTC
              </strong>
            </div>
            <div>
              <p className="muted small">Utilization</p>
              <strong>{roomUtilization(room.id)}%</strong>
            </div>
          </div>
          <div className="cardActions">
            <Link href={`/rooms/${room.id}`} className="button secondary">
              View details
            </Link>
            <Link href={`/bookings/new?roomId=${room.id}`} className="button primary">
              Book now
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}

export function BookingList({ bookingList }: { bookingList: Booking[] }) {
  return (
    <section className="stack gap16">
      {bookingList.map((booking) => {
        const room = getRoom(booking.roomId);

        return (
          <article className="card" key={booking.id}>
            <div className="sectionHeader">
              <div>
                <p className="eyebrow">{booking.id}</p>
                <h3>{booking.purpose}</h3>
              </div>
              <span className={`badge ${statusTone[booking.status]}`}>{booking.status}</span>
            </div>

            <div className="detailGrid">
              <Detail label="Room" value={room ? room.name : booking.roomId} />
              <Detail label="Start" value={formatDateTime(booking.startTime)} />
              <Detail label="End" value={formatDateTime(booking.endTime)} />
              <Detail label="Participants" value={String(booking.participantCount)} />
            </div>

            {booking.rejectionReason ? (
              <p className="callout danger">Rejected with rule `{booking.rejectionReason}`.</p>
            ) : null}

            {booking.noShowFlag ? (
              <p className="callout warning">Marked as no-show by the timeout job.</p>
            ) : null}

            <div className="cardActions">
              <Link href={`/bookings/${booking.id}`} className="button secondary">
                Open details
              </Link>
              <Link href={`/check-in/${booking.id}`} className="button secondary">
                Check-in simulation
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function BookingDecisionCard({
  title,
  decision,
}: {
  title: string;
  decision: BookingDecision;
}) {
  return (
    <section className="card">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Simulation output</p>
          <h3>{title}</h3>
        </div>
        <span className={`badge ${statusTone[decision.booking.status]}`}>
          {decision.booking.status}
        </span>
      </div>

      {decision.errorCode ? (
        <p className="callout danger">Validation returned `{decision.errorCode}`.</p>
      ) : (
        <p className="callout success">Transition succeeded with lifecycle side effects.</p>
      )}

      <div className="detailGrid">
        <Detail label="Booking" value={decision.booking.id} />
        <Detail label="Room" value={decision.booking.roomId} />
        <Detail label="Window" value={`${formatDateTime(decision.booking.startTime)} to ${formatDateTime(decision.booking.endTime)}`} />
        <Detail label="Participants" value={String(decision.booking.participantCount)} />
      </div>

      <div className="stack gap12 topPad">
        <div>
          <p className="muted small">Audit trail</p>
          <ul className="compactList">
            {decision.auditEvents.map((event) => (
              <li key={event.id}>
                {event.eventType}
                {event.oldState ? ` ${event.oldState} -> ${event.newState}` : ` -> ${event.newState}`}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="muted small">Notifications</p>
          <ul className="compactList">
            {decision.notifications.map((notification) => (
              <li key={notification}>{notification}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function RoomDetailCard({ room }: { room: Room }) {
  const roomBookings = bookings.filter((booking) => booking.roomId === room.id);

  return (
    <section className="stack gap16">
      <article className="hero card">
        <div>
          <p className="eyebrow">{room.id}</p>
          <h2>{room.name}</h2>
          <p className="muted">
            {room.location}, {room.floor}. {room.capacity} seats with {room.amenities.join(", ")}.
          </p>
        </div>
        <div className="heroStats">
          <Stat label="Approval" value={room.requiresApproval ? "Manual later" : "Auto"} />
          <Stat label="Utilization" value={`${roomUtilization(room.id)}%`} />
          <Stat label="Hours" value={`${room.operatingHours.startHour}-${room.operatingHours.endHour}`} />
        </div>
      </article>

      <article className="card">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Availability snapshot</p>
            <h3>Existing bookings for this room</h3>
          </div>
        </div>
        <div className="stack gap12">
          {roomBookings.map((booking) => (
            <div className="rowCard" key={booking.id}>
              <div>
                <strong>{booking.purpose}</strong>
                <p className="muted small">
                  {formatDateTime(booking.startTime)} to {formatDateTime(booking.endTime)}
                </p>
              </div>
              <span className={`badge ${statusTone[booking.status]}`}>{booking.status}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export function BookingFormPreview({ roomId }: { roomId?: string }) {
  const selectedRoom = roomId ? getRoom(roomId) ?? rooms[0] : rooms[0];
  const decision = simulateBookingDecision({
    roomId: selectedRoom.id,
    requesterId: "U-123",
    participantCount: 4,
    participantIds: ["U-123", "U-222", "U-333"],
    startTime: "2026-01-10T10:30:00.000Z",
    endTime: "2026-01-10T11:30:00.000Z",
    purpose: "Project workshop",
  });

  return (
    <section className="stack gap16">
      <article className="card">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Booking request</p>
            <h3>Prototype request form</h3>
          </div>
        </div>
        <div className="detailGrid">
          <Detail label="Room" value={`${selectedRoom.name} (${selectedRoom.id})`} />
          <Detail label="Requester" value="Marta Soler" />
          <Detail label="Participants" value="4" />
          <Detail label="Purpose" value="Project workshop" />
          <Detail label="Start" value={formatDateTime("2026-01-10T10:30:00.000Z")} />
          <Detail label="End" value={formatDateTime("2026-01-10T11:30:00.000Z")} />
        </div>
        <p className="callout neutral topPad">
          In this PoC the form is read-only and evaluated against the spec rules.
        </p>
      </article>

      <BookingDecisionCard title="Immediate booking evaluation" decision={decision} />
    </section>
  );
}

export function CheckInPreview({ bookingId }: { bookingId: string }) {
  return <BookingDecisionCard title="Check-in result" decision={simulateCheckIn(bookingId)} />;
}

export function CancellationPreview({ bookingId }: { bookingId: string }) {
  return (
    <BookingDecisionCard title="Cancellation result" decision={simulateCancellation(bookingId)} />
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="muted small">{label}</p>
      <strong>{value}</strong>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="statBox">
      <span className="muted small">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
