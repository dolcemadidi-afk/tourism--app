import { NextResponse } from "next/server";
import { requireTenantAccess } from "@/lib/api";
import {
  listBookingsByCompany,
  listDriversByCompany,
  listVehiclesByCompany
} from "@/lib/repository";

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
    drivers: listDriversByCompany(companyId),
    assignedTrips: listBookingsByCompany(companyId).filter((booking) => booking.driverId),
    vehicles: listVehiclesByCompany(companyId)
  });
}
