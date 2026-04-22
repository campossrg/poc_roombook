import { notFound } from "next/navigation";
import { RoomDetailCard } from "@/components/roombook-ui";
import { getRoom } from "@/lib/roombook";

export default async function RoomDetailsPage(props: PageProps<"/rooms/[id]">) {
  const params = await props.params;
  const room = getRoom(params.id);

  if (!room) {
    notFound();
  }

  return <RoomDetailCard room={room} />;
}
