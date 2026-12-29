import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({
    authenticated: true,
    admin: { name: db.admin.name, email: db.admin.email },
  });
}
