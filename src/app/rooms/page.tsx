import { RoomCatalog } from "@/components/roombook-ui";
import { listRooms } from "@/lib/roombook";

export default async function RoomsPage(props: PageProps<"/rooms">) {
  const searchParams = await props.searchParams;
  const capacity = Number(searchParams.capacity ?? 0);
  const location = typeof searchParams.location === "string" ? searchParams.location : "all";
  const amenity = typeof searchParams.amenity === "string" ? searchParams.amenity : "all";
  const start = typeof searchParams.start === "string" ? searchParams.start : "";
  const end = typeof searchParams.end === "string" ? searchParams.end : "";

  const roomList = listRooms({
    capacity: Number.isNaN(capacity) ? 0 : capacity,
    location,
    amenity,
    start,
    end,
  });

  return (
    <div className="stack gap24">
      <section className="card">
        <p className="eyebrow">Room search</p>
        <h2>Filtered availability</h2>
        <p className="muted">
          Query parameters drive this page. Try `?capacity=4&location=Barcelona%20HQ&amenity=Video`.
        </p>
      </section>
      <RoomCatalog roomList={roomList} />
    </div>
  );
}
