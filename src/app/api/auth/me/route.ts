import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const db = await readDb();

  if (session.role === "author" && session.authorId) {
    const author = db.authors.find((a) => a.id === session.authorId);
    if (!author) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({
      authenticated: true,
      role: "author",
      author: { id: author.id, name: author.name, email: author.email },
    });
  }

  return NextResponse.json({
    authenticated: true,
    role: "admin",
    admin: { name: db.admin.name, email: db.admin.email },
  });
}
