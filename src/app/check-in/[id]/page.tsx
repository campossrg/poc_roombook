import { CheckInPreview } from "@/components/roombook-ui";

export default async function CheckInPage(props: PageProps<"/check-in/[id]">) {
  const params = await props.params;

  return <CheckInPreview bookingId={params.id} />;
}
