import { NextResponse } from "next/server";
import { canAccessCompany, DemoSession, getDemoSession } from "@/lib/demo-session";
import { getCompany } from "@/lib/repository";
import { Role } from "@/lib/types";

export async function requireTenantAccess(
  companyId: string,
  allowedRoles?: Role[]
): Promise<{ ok: true; session: DemoSession } | { ok: false; response: NextResponse }> {
  const session = await getDemoSession();

  if (!getCompany(companyId)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Company not found." },
        { status: 404 }
      )
    };
  }

  if (!canAccessCompany(session, companyId, allowedRoles)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "You do not have access to this company workspace." },
        { status: 403 }
      )
    };
  }

  return { ok: true, session };
}

export function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}
