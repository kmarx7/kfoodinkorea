import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { Brand } from "./site-header";

export function DashboardShell({
  role,
  nav,
  children,
}: {
  role: string;
  nav: Array<{ href: string; label: string; icon: LucideIcon }>;
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-shell">
      <aside className="desktop-only border-r border-[var(--line)] bg-[#eee8dd] p-5">
        <Brand />
        <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--brand)]">
          {role}
        </p>
        <nav className="mt-3 space-y-1" aria-label={`${role} 메뉴`}>
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              href={href}
              key={`${href}-${label}`}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-extrabold text-[#56605a] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="mt-8 flex items-center gap-2 text-xs font-bold text-[var(--muted)]">
          <ChevronLeft size={15} /> 소비자 화면으로
        </Link>
      </aside>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
