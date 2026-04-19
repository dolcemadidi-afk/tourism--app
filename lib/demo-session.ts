import { headers } from "next/headers";
import { companies, users } from "@/lib/mock-data";
import { Role, User } from "@/lib/types";

export type DemoSession = {
  userId: string;
  companyId: string;
  role: Role;
};

const defaultSession: DemoSession = {
  userId: "usr-manager-1",
  companyId: "cmp-desert-wings",
  role: "manager"
};

function isRole(value: string): value is Role {
  return ["super_admin", "manager", "staff", "driver"].includes(value);
}

function findDefaultUserForRole(role: Role, companyId: string) {
  return users.find(
    (user) =>
      user.companyId === companyId &&
      user.role === role &&
      (role === "manager" || role === "staff" || role === "driver")
  );
}

export async function getDemoSession(): Promise<DemoSession> {
  const headerStore = await headers();
  const companyId = headerStore.get("x-demo-company-id") ?? defaultSession.companyId;
  const requestedRole = headerStore.get("x-demo-role");
  const role = requestedRole && isRole(requestedRole) ? requestedRole : defaultSession.role;

  if (role === "super_admin") {
    return {
      userId: "usr-super",
      companyId: "platform",
      role
    };
  }

  const companyExists = companies.some((company) => company.id === companyId);
  const safeCompanyId = companyExists ? companyId : defaultSession.companyId;
  const fallbackUser = findDefaultUserForRole(role, safeCompanyId);

  return {
    userId: fallbackUser?.id ?? defaultSession.userId,
    companyId: safeCompanyId,
    role
  };
}

export function canAccessCompany(
  session: DemoSession,
  companyId: string,
  allowedRoles?: Role[]
) {
  if (allowedRoles && !allowedRoles.includes(session.role)) {
    return false;
  }

  if (session.role === "super_admin") {
    return true;
  }

  return session.companyId === companyId;
}

export function getSessionUser(session: DemoSession): User | undefined {
  return users.find((user) => user.id === session.userId);
}
