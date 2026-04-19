import { Badge, ButtonLink, PageHeader, Panel } from "@/components/ui";
import { WorkspaceFooter } from "@/components/workspace-shell";
import {
  getBookingsByCompany,
  getBookingHealth,
  getUser,
  getVehicle,
  primaryCompany
} from "@/lib/workspace-data";

export default function BookingsPage() {
  const dayBookings = getBookingsByCompany(primaryCompany.id);

  return (
    <>
      <PageHeader
        eyebrow="Bookings"
        title="A full operational board for every pickup, activity, and drop-off."
        detail="Managers can create, confirm, and monitor bookings without losing the transport and staff context that makes the day work."
        actions={
          <>
            <ButtonLink href="/workspace">Back to overview</ButtonLink>
            <ButtonLink href="/workspace/company" secondary>
              View company profile
            </ButtonLink>
          </>
        }
      />

      <Panel
        title="Bookings board"
        detail="Each booking keeps customer details, pickup flow, activity type, assigned resources, and operational notes together."
      >
        <div className="space-y-3">
          {dayBookings.map((booking) => (
            <div
              key={booking.id}
              className="grid gap-4 rounded-[26px] border border-slate-200/70 bg-white/90 p-5 lg:grid-cols-[0.9fr_1.2fr_1fr_0.8fr]"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Booking ID
                </p>
                <p className="mt-2 font-display text-2xl font-bold text-slate-950">
                  {booking.id}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge value={booking.status} />
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {booking.source}
                  </span>
                </div>
              </div>

              <div>
                <p className="font-semibold text-slate-900">{booking.customerName}</p>
                <p className="mt-1 text-sm text-slate-500">{booking.customerPhone}</p>
                <p className="mt-4 text-sm font-medium text-slate-900">{booking.activityType}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {booking.guests} guests • Start {booking.startTime}
                </p>
                <p className="mt-3 text-sm text-slate-600">{booking.notes}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Pickup and transport
                </p>
                <p className="mt-2 font-medium text-slate-900">{booking.pickupTime}</p>
                <p className="text-sm text-slate-500">{booking.pickupLocation}</p>
                <p className="mt-3 text-sm font-medium text-slate-900">
                  {getUser(booking.driverId)?.name ?? "No driver assigned"}
                </p>
                <p className="text-sm text-slate-500">
                  {getVehicle(booking.vehicleId)?.name ?? "No vehicle assigned"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Operational health
                </p>
                <p className="mt-2 font-medium text-slate-900">
                  {getBookingHealth(booking)}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Drop-off: {booking.dropoffLocation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <WorkspaceFooter />
    </>
  );
}
