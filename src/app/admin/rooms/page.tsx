import { RoomCatalog } from "@/components/roombook-ui";
import { rooms } from "@/lib/roombook";

export default function AdminRoomsPage() {
  return (
    <div className="stack gap24">
      <section className="card">
        <p className="eyebrow">Admin</p>
        <h2>Room inventory</h2>
        <p className="muted">
          Seeded room catalog showing capacity, amenities, utilization, and operating hours.
        </p>
      </section>
      <RoomCatalog roomList={rooms} />
    </div>
  );
}
