import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, hashPassword, verifyPassword } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { SiteDatabase } from "@/lib/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const { admin, ...rest } = db;
  return NextResponse.json({
    ...rest,
    adminProfile: { name: admin.name, email: admin.email },
  });
}

type UpdateSectionBody =
  | { section: "settings"; data: SiteDatabase["settings"] }
  | { section: "hero"; data: SiteDatabase["hero"] }
  | { section: "about"; data: SiteDatabase["about"] }
  | { section: "brands"; data: SiteDatabase["brands"] }
  | { section: "categories"; data: SiteDatabase["categories"] }
  | { section: "products"; data: SiteDatabase["products"] }
  | { section: "events"; data: SiteDatabase["events"] }
  | { section: "tutorials"; data: SiteDatabase["tutorials"] }
  | { section: "contacts"; data: SiteDatabase["contacts"] }
  | { section: "inquiries"; data: SiteDatabase["inquiries"] }
  | {
      section: "adminProfile";
      data: {
        name: string;
        email: string;
        currentPassword?: string;
        newPassword?: string;
      };
    };

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as UpdateSectionBody;

    if (body.section === "adminProfile") {
      const db = readDb();
      const { name, email, currentPassword, newPassword } = body.data;
      if (!name?.trim() || !email?.trim()) {
        return NextResponse.json(
          { error: "Nama dan email admin wajib diisi." },
          { status: 400 }
        );
      }
      if (newPassword) {
        if (
          !currentPassword ||
          !verifyPassword(currentPassword, db.admin.passwordHash)
        ) {
          return NextResponse.json(
            { error: "Password saat ini tidak cocok." },
            { status: 400 }
          );
        }
        if (newPassword.length < 6) {
          return NextResponse.json(
            { error: "Password baru minimal 6 karakter." },
            { status: 400 }
          );
        }
      }

      const updated = updateDb((draft) => {
        draft.admin.name = name.trim();
        draft.admin.email = email.trim();
        if (newPassword) {
          draft.admin.passwordHash = hashPassword(newPassword);
        }
      });

      return NextResponse.json({
        ok: true,
        adminProfile: { name: updated.admin.name, email: updated.admin.email },
      });
    }

    const updated = updateDb((draft) => {
      switch (body.section) {
        case "settings":
          draft.settings = body.data;
          break;
        case "hero":
          draft.hero = body.data;
          break;
        case "about":
          draft.about = body.data;
          break;
        case "brands":
          draft.brands = body.data;
          break;
        case "categories":
          draft.categories = body.data;
          break;
        case "products":
          draft.products = body.data;
          break;
        case "events":
          draft.events = body.data;
          break;
        case "tutorials":
          draft.tutorials = body.data;
          break;
        case "contacts":
          draft.contacts = body.data;
          break;
        case "inquiries":
          draft.inquiries = body.data;
          break;
        default:
          throw new Error("Invalid section");
      }
    });

    const { admin, ...rest } = updated;
    return NextResponse.json({
      ok: true,
      ...rest,
      adminProfile: { name: admin.name, email: admin.email },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan." },
      { status: 400 }
    );
  }
}
