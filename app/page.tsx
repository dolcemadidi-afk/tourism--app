import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarRange,
  CarFront,
  MessageSquare,
  ShieldCheck,
  Star,
  Users2
} from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { primaryCompany, roleLabels } from "@/lib/workspace-data";

const features = [
  {
    title: "Daily operations dashboard",
    detail:
      "Track upcoming, ongoing, and completed activities with assignments, delays, and missing resources in one view.",
    icon: CalendarRange
  },
  {
    title: "Team and task control",
    detail:
      "Replace scattered team chat with daily notes, priorities, reminders, and clear ownership.",
    icon: Users2
  },
  {
    title: "Driver and transport flow",
    detail:
      "Assign pickups, routes, vehicles, and driver statuses with mobile-friendly updates.",
    icon: CarFront
  },
  {
    title: "Review automation",
    detail:
      "Trigger post-activity follow-up automatically and separate happy customers from recovery cases.",
    icon: Star
  }
];

export default function HomePage() {
  return (
    <main className="page-enter min-h-screen bg-ops-grid bg-[length:160px_160px] bg-[center_top] px-4 py-4 lg:px-6">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <section className="panel overflow-hidden rounded-[36px] p-6 lg:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.2fr_0.95fr]">
            <div className="fade-up">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
                  Multi-tenant SaaS for tourism operators
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Built for quad, buggy, camel, tours, and transport
                </span>
              </div>
              <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.02] text-slate-950 md:text-6xl">
                A system that organizes your entire day automatically. No more chaos, no missed clients.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
                DesertOps turns bookings, transport, staff coordination, reminders, and customer follow-up into one operational command center for tourism activity companies.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/workspace">Enter demo workspace</ButtonLink>
                <ButtonLink href="#architecture" secondary>
                  Review architecture
                </ButtonLink>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px] bg-slate-950 p-5 text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.36),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.28),transparent_24%)]" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                      Demo tenant
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold">
                      {primaryCompany.name}
                    </p>
                  </div>
                  <Building2 className="h-7 w-7 text-teal-300" />
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-4">
                  <p className="text-sm text-white/70">Operations today</p>
                  <p className="mt-2 font-display text-4xl font-bold">14 live movements</p>
                  <p className="mt-2 text-sm text-white/65">
                    Bookings, pickups, staff tasks, and review asks moving through one day plan.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(roleLabels).map(([role, label]) => (
                    <div
                      key={role}
                      className="rounded-[20px] border border-white/10 bg-white/10 p-4"
                    >
                      <p className="text-sm font-semibold">{label}</p>
                      <p className="mt-2 text-sm text-white/60">
                        {role === "super_admin"
                          ? "Platform settings and tenant oversight."
                          : role === "manager"
                            ? "Operations, assignments, reports."
                            : role === "staff"
                              ? "Tasks, notes, and schedules."
                              : "Pickups, routes, and status updates."}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="panel rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal-700">
              Core Value
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950">
              One workspace for bookings, team communication, driver tracking, and customer follow-up.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Instead of juggling calls, spreadsheets, WhatsApp messages, and memory, the company runs the day from a single source of truth designed for non-technical tourism teams.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5"
                  >
                    <Icon className="h-5 w-5 text-teal-700" />
                    <p className="mt-4 font-semibold text-slate-900">{feature.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{feature.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal-700">
              Why it fits tourism companies
            </p>
            <div className="mt-4 space-y-4">
              <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-teal-700" />
                  <p className="font-semibold text-slate-900">Reduce WhatsApp chaos</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Daily notes, task ownership, reminders, and driver updates stay attached to the work itself.
                </p>
              </div>
              <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
                <div className="flex items-center gap-3">
                  <CarFront className="h-5 w-5 text-teal-700" />
                  <p className="font-semibold text-slate-900">Prevent missed pickups</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Booking, pickup time, driver, vehicle, and guest notes are visible together before the trip starts.
                </p>
              </div>
              <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-teal-700" />
                  <p className="font-semibold text-slate-900">Secure multi-tenant SaaS</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Every company has its own private workspace, branding, users, and records with strict role-based access.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="architecture" className="panel rounded-[32px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal-700">
            Architecture
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <p className="font-semibold text-slate-900">Tenant workspace</p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Every booking, task, driver, vehicle, review, and notification belongs to one company and is filtered by tenant boundary.
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <p className="font-semibold text-slate-900">Role-based access</p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Super admins manage the platform. Company managers control operations. Staff and drivers only access their own execution views.
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <p className="font-semibold text-slate-900">Automation layer</p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Reminders, assignment checks, delay alerts, and review requests turn the app into a true day-by-day operating system.
              </p>
            </div>
          </div>
        </section>

        <section className="panel rounded-[32px] p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal-700">
                Explore the product
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950">
                Open the workspace and walk through the operational flow.
              </h2>
            </div>
            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Enter workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
