import { NextResponse } from "next/server";
import { badRequest, requireTenantAccess } from "@/lib/api";
import { updateTaskStatus } from "@/lib/repository";
import { TaskStatus } from "@/lib/types";

function isTaskStatus(value: string): value is TaskStatus {
  return ["pending", "in_progress", "completed"].includes(value);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ companyId: string; taskId: string }> }
) {
  const { companyId, taskId } = await params;
  const access = await requireTenantAccess(companyId, [
    "manager",
    "staff",
    "super_admin"
  ]);

  if (!access.ok) {
    return access.response;
  }

  const payload = (await request.json()) as Record<string, unknown>;

  if (typeof payload.status !== "string" || !isTaskStatus(payload.status)) {
    return badRequest("A valid task status is required.");
  }

  const task = updateTaskStatus(companyId, taskId, payload.status);

  if (!task) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }

  return NextResponse.json({ task });
}
