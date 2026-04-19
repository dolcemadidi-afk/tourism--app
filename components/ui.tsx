import clsx from "clsx";
import { ReactNode } from "react";
import { statusTone, statusLabel } from "@/lib/workspace-data";

export function PageHeader({
  eyebrow,
  title,
  detail,
  actions
}: {
  eyebrow: string;
  title: string;
  detail: string;
  actions?: ReactNode;
}) {
  return (
    <div className="panel rounded-[32px] p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal-700">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-slate-950 md:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">
            {detail}
          </p>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}

export function Panel({
  title,
  detail,
  children
}: {
  title: string;
  detail?: string;
  children: ReactNode;
}) {
  return (
    <section className="panel rounded-[32px] p-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold text-slate-950">{title}</h2>
        {detail ? <p className="text-sm text-slate-500">{detail}</p> : null}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function MetricCard({
  label,
  value,
  detail,
  accent = "teal"
}: {
  label: string;
  value: string;
  detail: string;
  accent?: "teal" | "orange" | "slate" | "sky";
}) {
  const accents = {
    teal: "from-teal-600/20 to-teal-500/5 text-teal-900",
    orange: "from-orange-500/20 to-orange-500/5 text-orange-900",
    slate: "from-slate-800/12 to-slate-800/5 text-slate-900",
    sky: "from-sky-600/20 to-sky-500/5 text-sky-900"
  };

  return (
    <div
      className={clsx(
        "panel rounded-[28px] border p-5 transition-transform duration-300 hover:-translate-y-1",
        "bg-gradient-to-br",
        accents[accent]
      )}
    >
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="font-display text-3xl font-bold">{value}</p>
        <p className="max-w-[10rem] text-right text-xs text-slate-500">{detail}</p>
      </div>
    </div>
  );
}

export function Badge({ value }: { value: string }) {
  return (
    <span
      className={clsx(
        "rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
        statusTone[value] ?? "bg-slate-100 text-slate-700"
      )}
    >
      {statusLabel(value)}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  secondary = false
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <a
      href={href}
      className={clsx(
        "rounded-full px-5 py-3 text-sm font-semibold transition",
        secondary
          ? "border border-slate-300 bg-white text-slate-700 hover:border-slate-400"
          : "bg-slate-950 text-white hover:bg-slate-800"
      )}
    >
      {children}
    </a>
  );
}
