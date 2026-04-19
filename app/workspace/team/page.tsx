import { Badge, ButtonLink, MetricCard, PageHeader, Panel } from "@/components/ui";
import { WorkspaceFooter } from "@/components/workspace-shell";
import {
  getManagersByCompany,
  getStaffByCompany,
  getTasksByCompany,
  getUser,
  primaryCompany
} from "@/lib/workspace-data";

export default function TeamPage() {
  const managers = getManagersByCompany(primaryCompany.id);
  const staff = getStaffByCompany(primaryCompany.id);
  const dayTasks = getTasksByCompany(primaryCompany.id);

  return (
    <>
      <PageHeader
        eyebrow="Team Coordination"
        title="Replace scattered team chat with clear assignments, notes, and ownership."
        detail="Managers assign the day, staff track work in one place, and internal notes stay attached to the operation instead of disappearing in messaging apps."
        actions={
          <>
            <ButtonLink href="/workspace">Open overview</ButtonLink>
            <ButtonLink href="/workspace/drivers" secondary>
              View driver operations
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Managers"
          value={String(managers.length)}
          detail="Company admins controlling operations"
          accent="slate"
        />
        <MetricCard
          label="Staff on roster"
          value={String(staff.length)}
          detail="Activity and camp team members"
          accent="teal"
        />
        <MetricCard
          label="Open tasks"
          value={String(dayTasks.filter((task) => task.status !== "completed").length)}
          detail="Assignments still in motion today"
          accent="orange"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.3fr]">
        <Panel
          title="Team roster"
          detail="Company managers and staff members are tenant-scoped and only see the areas relevant to their role."
        >
          <div className="space-y-3">
            {[...managers, ...staff].map((person) => (
              <div
                key={person.id}
                className="flex items-center justify-between rounded-[22px] border border-slate-200/70 bg-white/90 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-900">{person.name}</p>
                  <p className="text-sm text-slate-500">
                    {person.role} • {person.phone}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {person.avatar}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Task and notes stream"
          detail="Each task includes a due time, priority, notes, and a live status so managers can see where execution is stuck."
        >
          <div className="space-y-3">
            {dayTasks.map((task) => (
              <div
                key={task.id}
                className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-slate-900">{task.title}</p>
                      <Badge value={task.status} />
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{task.description}</p>
                  </div>
                  <div className="text-sm text-slate-500">
                    {getUser(task.assigneeId)?.name} • {task.dueTime}
                  </div>
                </div>
                <div className="mt-4 rounded-[20px] bg-slate-50 p-4 text-sm text-slate-600">
                  Internal note: {task.notes}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <WorkspaceFooter />
    </>
  );
}
