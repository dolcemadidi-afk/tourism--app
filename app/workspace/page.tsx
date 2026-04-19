import { AlertTriangle, ArrowRight, Clock3, Route, Sparkles } from "lucide-react";
import { MetricCard, PageHeader, Panel, Badge, ButtonLink } from "@/components/ui";
import { WorkspaceFooter } from "@/components/workspace-shell";
import {
  getBookingHealth,
  getBookingsByCompany,
  getMetrics,
  getNotificationsByCompany,
  getResourceConflicts,
  getReviewsByCompany,
  getTasksByCompany,
  getUser,
  getVehicle,
  primaryCompany
} from "@/lib/workspace-data";

export default function WorkspaceOverviewPage() {
  const metrics = getMetrics(primaryCompany.id);
  const notifications = getNotificationsByCompany(primaryCompany.id);
  const tasks = getTasksByCompany(primaryCompany.id);
  const reviews = getReviewsByCompany(primaryCompany.id);
  const conflicts = getResourceConflicts(primaryCompany.id);
  const liveBookings = getBookingsByCompany(primaryCompany.id);

  return (
    <>
      <PageHeader
        eyebrow="Operations Command Center"
        title="A calmer day for tourism teams, from booking intake to driver arrival."
        detail="Built for quad biking, buggy rides, camel tours, transfers, and mixed activity operators who need one place to see the full day clearly."
        actions={
          <>
            <ButtonLink href="/workspace/bookings">Open bookings board</ButtonLink>
            <ButtonLink href="/workspace/company" secondary>
              Review company setup
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Today's bookings"
          value={String(metrics.bookings).padStart(2, "0")}
          detail="Every booking, pickup, and activity in one stream"
          accent="teal"
        />
        <MetricCard
          label="Task completion"
          value={`${metrics.completionRate}%`}
          detail="Staff execution quality for the current day"
          accent="slate"
        />
        <MetricCard
          label="Drivers assigned"
          value={`${metrics.driversAssigned}/${metrics.bookings}`}
          detail="Trips with confirmed transport ownership"
          accent="orange"
        />
        <MetricCard
          label="Review score"
          value={metrics.reviewAverage.toFixed(1)}
          detail="Average rating from post-activity follow-up"
          accent="sky"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <Panel
          title="Live day flow"
          detail="Upcoming and ongoing trips, with quick visibility on transport, staff coverage, and activity health."
        >
          <div className="space-y-3">
            {liveBookings.map((booking) => (
              <div
                key={booking.id}
                className="grid gap-4 rounded-[24px] border border-white/70 bg-white/90 p-4 md:grid-cols-[1.4fr_0.9fr_0.9fr_0.7fr]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-900">{booking.customerName}</p>
                    <Badge value={booking.status} />
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {booking.activityType} • {booking.guests} guests
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{booking.notes}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Pickup</p>
                  <p className="mt-1 font-medium text-slate-800">{booking.pickupTime}</p>
                  <p className="text-sm text-slate-500">{booking.pickupLocation}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Assigned</p>
                  <p className="mt-1 font-medium text-slate-800">
                    {getUser(booking.driverId)?.name ?? "No driver"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {getVehicle(booking.vehicleId)?.name ?? "No vehicle"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Health</p>
                  <p className="mt-1 font-medium text-slate-800">
                    {getBookingHealth(booking)}
                  </p>
                  <p className="text-sm text-slate-500">{booking.startTime}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel
            title="Attention center"
            detail="Automatic flags help managers catch delays and gaps before they become client issues."
          >
            <div className="space-y-3">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-[20px] border border-white/60 bg-white/80 p-4"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-slate-900">{item.title}</p>
                      <span className="text-xs text-slate-400">{item.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Resource conflicts"
            detail="Double-booking checks across drivers and vehicles keep transport predictable."
          >
            <div className="space-y-3">
              {conflicts.map((conflict) => (
                <div
                  key={conflict.title}
                  className="rounded-[20px] border border-slate-200/70 bg-white/90 p-4"
                >
                  <p className="font-semibold text-slate-900">{conflict.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{conflict.detail}</p>
                </div>
              ))}
              {conflicts.length === 0 ? (
                <p className="text-sm text-slate-500">No active resource conflicts right now.</p>
              ) : null}
            </div>
          </Panel>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.35fr]">
        <Panel
          title="Team execution"
          detail="Tasks, reminders, and internal notes reduce WhatsApp chaos and give staff one source of truth."
        >
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col gap-3 rounded-[24px] border border-slate-200/70 bg-white/90 p-4 lg:flex-row lg:items-center lg:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-900">{task.title}</p>
                    <Badge value={task.status} />
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{task.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span>{getUser(task.assigneeId)?.name}</span>
                  <span>{task.dueTime}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                    {task.priority} priority
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Customer follow-up engine"
          detail="Positive experiences are routed into public review asks, while weaker feedback is held for private recovery."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-[26px] border border-slate-200/70 bg-white/90 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{review.customerName}</p>
                    <p className="text-sm text-slate-500">{review.channel} automation</p>
                  </div>
                  <Badge value={review.followUpState} />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel
        title="Automation loop"
        detail="Each stage of the day triggers the next action, giving managers a system instead of a pile of messages."
      >
        <div className="grid gap-4 lg:grid-cols-4">
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <Clock3 className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">Booking intake</p>
            <p className="mt-2 text-sm text-slate-500">
              Capture pickup, guest count, source, and activity requirements in one tenant-safe flow.
            </p>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <Route className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">Assignment engine</p>
            <p className="mt-2 text-sm text-slate-500">
              Confirm staff, driver, and vehicle readiness while surfacing clashes before departure.
            </p>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <Sparkles className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">Live execution</p>
            <p className="mt-2 text-sm text-slate-500">
              Track driver movement and staff progress through simple status updates on mobile.
            </p>
          </div>
          <div className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5">
            <ArrowRight className="h-5 w-5 text-teal-700" />
            <p className="mt-4 font-semibold text-slate-900">Review automation</p>
            <p className="mt-2 text-sm text-slate-500">
              Queue WhatsApp, SMS, or email follow-up automatically when activities are marked complete.
            </p>
          </div>
        </div>
      </Panel>

      <WorkspaceFooter />
    </>
  );
}
