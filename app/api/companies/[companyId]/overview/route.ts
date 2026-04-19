import { NextResponse } from "next/server";
import { requireTenantAccess } from "@/lib/api";
import { getWorkspaceSnapshot } from "@/lib/repository";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  const { companyId } = await params;
  const access = await requireTenantAccess(companyId);

  if (!access.ok) {
    return access.response;
  }

  const snapshot = getWorkspaceSnapshot(companyId);

  return NextResponse.json({
    companyId,
    role: access.session.role,
    snapshot
  });
}
