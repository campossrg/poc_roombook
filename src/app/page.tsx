import Link from "next/link";
import { HeroPanel, MetricsGrid, RoomCatalog, StatusLegend } from "@/components/roombook-ui";
import { listRooms } from "@/lib/roombook";

export default function HomePage() {
  return (
    <div className="stack gap24">
      <HeroPanel />
      <MetricsGrid />
      <StatusLegend />

      <section className="sectionHeader">
        <div>
          <p className="eyebrow">Search and discovery</p>
          <h2>Featured rooms</h2>
        </div>
        <Link href="/rooms" className="button secondary">
          Open room search
        </Link>
      </section>

      <RoomCatalog roomList={listRooms({ location: "Barcelona HQ" })} />
    </div>
  );
}
