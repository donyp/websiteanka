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

    const db = await readDb();

    // 1. Check Admin account
    if (
      email === db.admin.email.toLowerCase() &&
      verifyPassword(password, db.admin.passwordHash)
    ) {
      const token = createSessionToken(db.admin.email, "admin");
      const res = NextResponse.json({
        ok: true,
        role: "admin",
        redirectTo: "/admin",
        user: { name: db.admin.name, email: db.admin.email },
      });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    // 2. Check Author account
    const author = db.authors.find(
      (a) => a.active && a.email.toLowerCase() === email
    );
    if (author && verifyPassword(password, author.passwordHash)) {
      const token = createSessionToken(author.email, "author", author.id);
      const res = NextResponse.json({
        ok: true,
        role: "author",
        redirectTo: "/publisher",
        user: { id: author.id, name: author.name, email: author.email },
      });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    return NextResponse.json(
      { error: "Email atau password salah." },
      { status: 401 }
    );
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
