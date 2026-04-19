import { NextResponse } from "next/server";
import { requireTenantAccess } from "@/lib/api";
import {
  getCompany,
  getPlatformSummary,
  listManagersByCompany,
  listStaffByCompany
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
    company: getCompany(companyId),
    managers: listManagersByCompany(companyId),
    staff: listStaffByCompany(companyId),
    platform: access.session.role === "super_admin" ? getPlatformSummary() : undefined
  });
}
