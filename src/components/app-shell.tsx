import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/rooms", label: "Search rooms" },
  { href: "/bookings", label: "My bookings" },
  { href: "/admin/rooms", label: "Admin rooms" },
  { href: "/admin/policies", label: "Policies" },
  { href: "/admin/reports", label: "Reports" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">RoomBook PoC</p>
          <h1>Reservable space lifecycle prototype</h1>
          <p className="muted">
            TypeScript frontend derived from the SDD knowledge base with mocked state
            machine behavior.
          </p>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="navLink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebarCard">
          <p className="eyebrow">v1 defaults</p>
          <ul className="compactList">
            <li>Automatic confirmation</li>
            <li>10 minute check-in grace period</li>
            <li>Cancel and rebook instead of edit</li>
            <li>No waitlist or external integrations</li>
          </ul>
        </div>
      </aside>

      <main className="content">{children}</main>
    </div>
  );
}
