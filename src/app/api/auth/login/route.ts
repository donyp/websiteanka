import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";

    const db = readDb();
    if (
      email !== db.admin.email.toLowerCase() ||
      !verifyPassword(password, db.admin.passwordHash)
    ) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const token = createSessionToken(db.admin.email);
    const res = NextResponse.json({
      ok: true,
      admin: { name: db.admin.name, email: db.admin.email },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
