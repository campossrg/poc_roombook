import { BookingFormPreview } from "@/components/roombook-ui";

export default async function NewBookingPage(props: PageProps<"/bookings/new">) {
  const searchParams = await props.searchParams;
  const roomId = typeof searchParams.roomId === "string" ? searchParams.roomId : undefined;

  return <BookingFormPreview roomId={roomId} />;
}
