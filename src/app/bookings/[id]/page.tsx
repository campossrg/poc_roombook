import { notFound } from "next/navigation";
import { BookingDecisionCard, CancellationPreview } from "@/components/roombook-ui";
import { getBooking } from "@/lib/roombook";

export default async function BookingDetailsPage(props: PageProps<"/bookings/[id]">) {
  const params = await props.params;
  const booking = getBooking(params.id);

  if (!booking) {
    notFound();
  }

  return (
    <div className="stack gap24">
      <BookingDecisionCard
        title="Current booking snapshot"
        decision={{ booking, auditEvents: [], notifications: [] }}
      />
      <CancellationPreview bookingId={booking.id} />
    </div>
  );
}
