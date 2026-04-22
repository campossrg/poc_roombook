import { BookingList } from "@/components/roombook-ui";
import { listBookingsForUser } from "@/lib/roombook";

export default function BookingsPage() {
  return (
    <div className="stack gap24">
      <section className="card">
        <p className="eyebrow">Booking management</p>
        <h2>My bookings</h2>
        <p className="muted">
          Upcoming and historical bookings for the seeded employee, including rejected,
          cancelled, no-show, and completed cases.
        </p>
      </section>
      <BookingList bookingList={listBookingsForUser("U-123")} />
    </div>
  );
}
