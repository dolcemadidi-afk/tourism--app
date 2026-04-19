import { NextResponse } from "next/server";
import { badRequest, requireTenantAccess } from "@/lib/api";
import { updateBookingStatus } from "@/lib/repository";
import { BookingStatus } from "@/lib/types";

function isBookingStatus(value: string): value is BookingStatus {
  return [
    "pending",
    "confirmed",
    "arrived",
    "started",
    "completed",
    "cancelled"
  ].includes(value);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ companyId: string; bookingId: string }> }
) {
  const { companyId, bookingId } = await params;
  const access = await requireTenantAccess(companyId, [
    "manager",
    "driver",
    "super_admin"
  ]);

  if (!access.ok) {
    return access.response;
  }

  const payload = (await request.json()) as Record<string, unknown>;

  if (typeof payload.status !== "string" || !isBookingStatus(payload.status)) {
    return badRequest("A valid booking status is required.");
  }

  const booking = updateBookingStatus(companyId, bookingId, payload.status);

  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  return NextResponse.json({ booking });
}
