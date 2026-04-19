import { NextResponse } from "next/server";
import { getDemoSession, getSessionUser } from "@/lib/demo-session";

export async function GET() {
  const session = await getDemoSession();
  const user = getSessionUser(session);

  return NextResponse.json({
    session,
    user
  });
}
