import { NextRequest, NextResponse } from "next/server";
import { api } from "@/lib/api";
import { isSignedIn } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Open-lead counts for the sidebar, or a customer search when ?q= is given. */
export async function GET(request: NextRequest) {
  if (!(await isSignedIn())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  try {
    const q = request.nextUrl.searchParams.get("q")?.trim().slice(0, 60);
    return NextResponse.json(await api(q ? `/pulse?q=${encodeURIComponent(q)}` : "/pulse"));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
