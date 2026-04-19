import { Building2, LockKeyhole, Shield, Users } from "lucide-react";
import { ButtonLink, MetricCard, PageHeader, Panel } from "@/components/ui";
import { WorkspaceFooter } from "@/components/workspace-shell";
import {
  getManagersByCompany,
  getPlatformSummary,
  getStaffByCompany,
  primaryCompany
} from "@/lib/workspace-data";

export default function CompanyPage() {
  const platform = getPlatformSummary();
  const managers = getManagersByCompany(primaryCompany.id);
  const staff = getStaffByCompany(primaryCompany.id);

  return (
    <>
      <PageHeader
        eyebrow="Company Profile and SaaS Controls"
        title="Tenant branding, business identity, and access control all live in one private workspace."
        detail="Each tourism company gets its own branded area with isolated data, its own managers and team members, and room to scale without sharing records with other businesses."
        actions={
          <>
            <ButtonLink href="/workspace">Return to workspace</ButtonLink>
            <ButtonLink href="/" secondary>
              View landing page
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Managers"
          value={String(managers.length)}
          detail="Admins allowed to run company operations"
          accent="slate"
        />
        <MetricCard
          label="Staff members"
          value={String(staff.length)}
          detail="Team members tied to this company only"
          accent="teal"
        />
        <MetricCard
          label="Platform tenants"
          value={String(platform.companies)}
          detail="Shown here to illustrate multi-tenant SaaS scale"
          accent="sky"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Panel
          title="Company profile"
          detail="Brand identity and business information that personalize the workspace per tenant."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Brand</p>
              <p className="mt-2 font-display text-2xl font-bold text-slate-950">
                {primaryCompany.name}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Logo, colors, and company presentation are tenant-specific.
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Contact</p>
              <p className="mt-2 text-sm text-slate-700">{primaryCompany.email}</p>
              <p className="mt-1 text-sm text-slate-700">{primaryCompany.phone}</p>
              <p className="mt-1 text-sm text-slate-500">{primaryCompany.address}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5 md:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Activity types
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {primaryCompany.activityTypes.map((activityType) => (
                  <span
                    key={activityType}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {activityType}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          title="Tenant isolation model"
          detail="The app is designed so one tourism company cannot see or query another company's data."
        >
          <div className="space-y-4">
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-teal-700" />
                <p className="font-semibold text-slate-900">Company-scoped records</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Every booking, task, driver, review, and notification carries a company identifier and is always queried within that tenant boundary.
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-teal-700" />
                <p className="font-semibold text-slate-900">Role-based permissions</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Super admins manage the SaaS platform globally. Managers operate inside their company. Staff and drivers only get the views they need for execution.
              </p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
              <div className="flex items-center gap-3">
                <LockKeyhole className="h-5 w-5 text-teal-700" />
                <p className="font-semibold text-slate-900">Authentication boundary</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                The next implementation step is company-scoped auth sessions with server-side authorization checks and row-level policies in PostgreSQL.
              </p>
            </div>
          </div>
        </Panel>
      </div>

      <Panel
        title="Super admin SaaS snapshot"
        detail="A platform owner can manage subscriptions, companies, and global settings without exposing tenant data across workspaces."
      >
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <Building2 className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">{platform.companies} companies</p>
            <p className="mt-2 text-sm text-slate-500">Active tenant workspaces on the platform.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <Users className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">{platform.users} users</p>
            <p className="mt-2 text-sm text-slate-500">Managers, staff, and drivers across tenants.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <Shield className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">{platform.bookings} bookings</p>
            <p className="mt-2 text-sm text-slate-500">Cross-tenant operational volume view.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <LockKeyhole className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">
              {platform.scalePlanCompanies} scale plans
            </p>
            <p className="mt-2 text-sm text-slate-500">Tenants on higher-value SaaS plans.</p>
          </div>
        </div>
      </Panel>

      <WorkspaceFooter />
    </>
  );
}
