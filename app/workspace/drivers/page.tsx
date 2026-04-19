import { Badge, ButtonLink, MetricCard, PageHeader, Panel } from "@/components/ui";
import { WorkspaceFooter } from "@/components/workspace-shell";
import {
  getBookingsByCompany,
  getDriversByCompany,
  getUser,
  getVehiclesByCompany,
  primaryCompany
} from "@/lib/workspace-data";

export default function DriversPage() {
  const drivers = getDriversByCompany(primaryCompany.id);
  const dayBookings = getBookingsByCompany(primaryCompany.id).filter(
    (booking) => booking.driverId
  );
  const fleet = getVehiclesByCompany(primaryCompany.id);

  return (
    <>
      <PageHeader
        eyebrow="Driver Operations"
        title="Give every driver a mobile-first trip board with clean handoffs."
        detail="Drivers only see their pickups, route details, transport assignments, and the status changes they need to send back to the manager."
        actions={
          <>
            <ButtonLink href="/workspace/bookings">See booking assignments</ButtonLink>
            <ButtonLink href="/workspace/reviews" secondary>
              Review customer outcomes
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Active drivers"
          value={String(drivers.length)}
          detail="Drivers currently available to dispatch"
          accent="teal"
        />
        <MetricCard
          label="Trips assigned"
          value={String(dayBookings.length)}
          detail="Bookings with a driver already attached"
          accent="orange"
        />
        <MetricCard
          label="Fleet tracked"
          value={String(fleet.length)}
          detail="Vehicles with availability and status visibility"
          accent="slate"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.35fr]">
        <Panel
          title="Driver roster"
          detail="Each driver is tied to a tenant and can only update their own route work."
        >
          <div className="space-y-3">
            {drivers.map((driver) => (
              <div
                key={driver.id}
                className="rounded-[22px] border border-slate-200/70 bg-white/90 p-4"
              >
                <p className="font-semibold text-slate-900">{driver.name}</p>
                <p className="mt-1 text-sm text-slate-500">{driver.phone}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge value="assigned" />
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    Driver workspace
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Trip board"
          detail="Managers can inspect every pickup and drivers can progress through a simple status ladder while out in the field."
        >
          <div className="space-y-3">
            {dayBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{booking.customerName}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {booking.pickupTime} • {booking.pickupLocation}
                    </p>
                  </div>
                  <div className="text-sm text-slate-500">
                    {getUser(booking.driverId)?.name}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["assigned", "on_the_way", "picked_up", "arrived", "completed"].map(
                    (state) => (
                      <Badge key={`${booking.id}-${state}`} value={state} />
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel
        title="Fleet availability"
        detail="Vehicle readiness and maintenance status help prevent transport surprises before departure."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {fleet.map((vehicle) => (
            <div
              key={vehicle.id}
              className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5"
            >
              <p className="font-semibold text-slate-900">{vehicle.name}</p>
              <p className="mt-1 text-sm text-slate-500">
                {vehicle.plateNumber} • {vehicle.seats} seats
              </p>
              <div className="mt-4">
                <Badge value={vehicle.status} />
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <WorkspaceFooter />
    </>
  );
}
