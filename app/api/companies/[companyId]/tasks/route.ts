import { NextResponse } from "next/server";
import { badRequest, requireTenantAccess } from "@/lib/api";
import { createTask, listTasksByCompany } from "@/lib/repository";
import { Priority, TaskStatus } from "@/lib/types";

function isTaskStatus(value: string): value is TaskStatus {
  return ["pending", "in_progress", "completed"].includes(value);
}

function isPriority(value: string): value is Priority {
  return ["low", "medium", "high"].includes(value);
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
    items: listTasksByCompany(companyId)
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
    typeof payload.title !== "string" ||
    typeof payload.description !== "string" ||
    typeof payload.assigneeId !== "string" ||
    typeof payload.dueTime !== "string" ||
    typeof payload.priority !== "string" ||
    typeof payload.notes !== "string"
  ) {
    return badRequest("Task payload is missing required fields.");
  }

  if (!isPriority(payload.priority)) {
    return badRequest("Task priority is invalid.");
  }

  if (
    payload.status !== undefined &&
    (typeof payload.status !== "string" || !isTaskStatus(payload.status))
  ) {
    return badRequest("Task status is invalid.");
  }

  const task = createTask(companyId, {
    title: payload.title,
    description: payload.description,
    assigneeId: payload.assigneeId,
    dueTime: payload.dueTime,
    priority: payload.priority,
    notes: payload.notes,
    status: payload.status as TaskStatus | undefined
  });

  return NextResponse.json({ task }, { status: 201 });
}
