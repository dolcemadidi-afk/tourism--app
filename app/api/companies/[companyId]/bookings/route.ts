import { NextResponse } from "next/server";
import { badRequest, requireTenantAccess } from "@/lib/api";
import { createBooking, listBookingsByCompany } from "@/lib/repository";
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

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  const { companyId } = await params;
  const access = await requireTenantAccess(companyId);

  if (!access.ok) {
    return access.response;
  }

  return NextResponse.json({
    companyId,
    items: listBookingsByCompany(companyId)
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  const { companyId } = await params;
  const access = await requireTenantAccess(companyId, ["manager", "super_admin"]);

  if (!access.ok) {
    return access.response;
  }

  const payload = (await request.json()) as Record<string, unknown>;

  if (
    typeof payload.customerName !== "string" ||
    typeof payload.customerPhone !== "string" ||
    typeof payload.activityType !== "string" ||
    typeof payload.guests !== "number" ||
    typeof payload.startTime !== "string" ||
    typeof payload.pickupTime !== "string" ||
    typeof payload.pickupLocation !== "string" ||
    typeof payload.dropoffLocation !== "string" ||
    typeof payload.notes !== "string" ||
    typeof payload.source !== "string"
  ) {
    return badRequest("Booking payload is missing required fields.");
  }

  if (
    payload.status !== undefined &&
    (typeof payload.status !== "string" || !isBookingStatus(payload.status))
  ) {
    return badRequest("Booking status is invalid.");
  }

  const booking = createBooking(companyId, {
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    activityType: payload.activityType,
    guests: payload.guests,
    startTime: payload.startTime,
    pickupTime: payload.pickupTime,
    pickupLocation: payload.pickupLocation,
    dropoffLocation: payload.dropoffLocation,
    notes: payload.notes,
    source: payload.source as "hotel" | "website" | "partner" | "walk_in",
    status: payload.status as BookingStatus | undefined,
    staffIds: Array.isArray(payload.staffIds)
      ? payload.staffIds.filter((value): value is string => typeof value === "string")
      : undefined,
    driverId: typeof payload.driverId === "string" ? payload.driverId : undefined,
    vehicleId: typeof payload.vehicleId === "string" ? payload.vehicleId : undefined
  });

  return NextResponse.json({ booking }, { status: 201 });
}
