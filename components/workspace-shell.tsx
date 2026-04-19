"use client";

import Link from "next/link";
import type { Route } from "next";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building2,
  CalendarRange,
  CarFront,
  CheckCircle2,
  LayoutDashboard,
  LucideIcon,
  MessageSquare,
  ShieldCheck,
  Star,
  Users2
} from "lucide-react";
import clsx from "clsx";
import { primaryCompany } from "@/lib/workspace-data";

const navItems: { href: Route; label: string; icon: LucideIcon }[] = [
  { href: "/workspace", label: "Overview", icon: LayoutDashboard },
  { href: "/workspace/bookings", label: "Bookings", icon: CalendarRange },
  { href: "/workspace/team", label: "Team", icon: Users2 },
  { href: "/workspace/drivers", label: "Drivers", icon: CarFront },
  { href: "/workspace/reviews", label: "Reviews", icon: Star },
  { href: "/workspace/company", label: "Company", icon: Building2 }
];

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const currentPath = usePathname();

  return (
    <main className="page-enter min-h-screen bg-ops-grid bg-[length:160px_160px] bg-[center_top]">
      <div className="mx-auto grid min-h-screen max-w-[1600px] gap-6 px-4 py-4 lg:grid-cols-[270px_minmax(0,1fr)] lg:px-6">
        <aside className="panel rounded-[32px] p-5 text-slate-900">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-lg font-bold text-white">
              DO
            </div>
            <div>
              <p className="font-display text-lg font-bold">DesertOps</p>
              <p className="text-sm text-slate-500">Tourism operations SaaS</p>
            </div>
          </Link>

          <div className="mt-8 rounded-[28px] bg-slate-950 p-4 text-white">
            <p className="text-xs uppercase tracking-[0.22em] text-white/60">Workspace</p>
            <p className="mt-3 font-display text-2xl font-bold">
              {primaryCompany.name}
            </p>
            <p className="mt-2 text-sm text-white/70">
              Organize the whole day, from first pickup to final review ask.
            </p>
          </div>

          <nav className="mt-8 grid gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all",
                    isActive
                      ? "bg-slate-950 text-white"
                      : "text-slate-600 hover:bg-white/80 hover:text-slate-950"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-[28px] border border-slate-200 bg-white/80 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Automation</p>
            <div className="mt-3 space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <Bell className="mt-0.5 h-4 w-4 text-teal-700" />
                <p>Delay alerts and missing assignments surface before clients are missed.</p>
              </div>
              <div className="flex items-start gap-3">
                <MessageSquare className="mt-0.5 h-4 w-4 text-teal-700" />
                <p>Review requests are queued automatically after activity completion.</p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] border border-slate-200 bg-white/80 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Security</p>
            <div className="mt-3 flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-teal-700" />
              <p className="text-sm text-slate-600">
                Every record is company-scoped with role-based access layered on top.
              </p>
            </div>
          </div>
        </aside>

        <section className="space-y-6 pb-6">{children}</section>
      </div>
    </main>
  );
}

export function WorkspaceFooter() {
  return (
    <footer className="flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <p>DesertOps keeps bookings, transport, team coordination, and customer follow-up in one tenant-safe workspace.</p>
      <div className="flex flex-wrap gap-4">
        <span className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Daily operations
        </span>
        <span className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          Internal notes
        </span>
        <span className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" />
          Tenant isolation
        </span>
      </div>
    </footer>
  );
}
