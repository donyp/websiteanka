import { NextRequest, NextResponse } from "next/server";
import { getAuthorSession, hashPassword, verifyPassword } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { generateId, slugify } from "@/lib/format";
import { ArticleStatus, Author, EventItem } from "@/lib/types";

function sanitizeAuthor(a: Author) {
  const { passwordHash, ...rest } = a;
  void passwordHash;
  return rest;
}

export async function GET() {
  const session = await getAuthorSession();
  if (!session || !session.authorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readDb();
  const author = db.authors.find((a) => a.id === session.authorId);
  if (!author) {
    return NextResponse.json({ error: "Author not found" }, { status: 404 });
  }

  const articles = db.events.filter(
    (e) => e.authorId === author.id || (!e.authorId && e.departure === author.name)
  );

  return NextResponse.json({
    author: sanitizeAuthor(author),
    articles,
  });
}

export async function PUT(req: NextRequest) {
  const session = await getAuthorSession();
  if (!session || !session.authorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as
      | {
          action: "updateProfile";
          data: {
            name: string;
            slug?: string;
            roleTitle: string;
            bio: string;
            avatarUrl: string;
            expertise: string[];
            socials: Author["socials"];
            email: string;
            currentPassword?: string;
            newPassword?: string;
          };
        }
      | {
          action: "saveArticle";
          data: Partial<EventItem> & { id?: string; title: string; content: string };
        }
      | {
          action: "deleteArticle";
          id: string;
        };

    if (body.action === "updateProfile") {
      const db = await readDb();
      const existing = db.authors.find((a) => a.id === session.authorId);
      if (!existing) {
        return NextResponse.json({ error: "Author not found" }, { status: 404 });
      }
      const d = body.data;
      if (!d.name?.trim() || !d.email?.trim()) {
        return NextResponse.json(
          { error: "Nama dan email wajib diisi." },
          { status: 400 }
        );
      }

      if (d.newPassword) {
        if (
          !d.currentPassword ||
          !verifyPassword(d.currentPassword, existing.passwordHash)
        ) {
          return NextResponse.json(
            { error: "Password saat ini tidak cocok." },
            { status: 400 }
          );
        }
        if (d.newPassword.length < 6) {
          return NextResponse.json(
            { error: "Password baru minimal 6 karakter." },
            { status: 400 }
          );
        }
      }

      const updated = await updateDb((draft) => {
        const idx = draft.authors.findIndex((a) => a.id === session.authorId);
        if (idx === -1) return;
        const nextName = d.name.trim();
        const prev = draft.authors[idx];
        const slugUntouched =
          !d.slug?.trim() ||
          d.slug.trim() === prev.slug ||
          d.slug.trim() === slugify(prev.name);
        const nextSlug =
          nextName !== prev.name && slugUntouched
            ? slugify(nextName)
            : d.slug?.trim()
              ? slugify(d.slug)
              : slugify(nextName);
        draft.authors[idx] = {
          ...prev,
          name: nextName,
          slug: nextSlug,
          roleTitle: d.roleTitle?.trim() || "",
          bio: d.bio?.trim() || "",
          avatarUrl: d.avatarUrl?.trim() || "",
          expertise: Array.isArray(d.expertise) ? d.expertise : [],
          socials: d.socials || { instagram: "", linkedin: "", website: "" },
          email: d.email.trim(),
          passwordHash: d.newPassword
            ? hashPassword(d.newPassword)
            : draft.authors[idx].passwordHash,
        };
        // Sync author display name on their articles
        draft.events = draft.events.map((ev) =>
          ev.authorId === session.authorId ? { ...ev, departure: nextName } : ev
        );
      });

      const savedAuthor = updated.authors.find(
        (a) => a.id === session.authorId
      )!;
      return NextResponse.json({
        ok: true,
        author: sanitizeAuthor(savedAuthor),
      });
    }

    if (body.action === "saveArticle") {
      const db = await readDb();
      const author = db.authors.find((a) => a.id === session.authorId);
      if (!author) {
        return NextResponse.json({ error: "Author not found" }, { status: 404 });
      }
      const d = body.data;
      if (!d.title?.trim() || !d.content?.trim()) {
        return NextResponse.json(
          { error: "Judul dan isi artikel wajib diisi." },
          { status: 400 }
        );
      }

      const status: ArticleStatus =
        d.status === "Draft" || d.status === "Archived" ? d.status : "Published";
      const words = d.content.trim().split(/\s+/).filter(Boolean).length;
      const readMinutes = Math.max(1, Math.ceil(words / 180));

      const article: EventItem = {
        id: d.id || generateId("art"),
        title: d.title.trim(),
        slug: d.slug?.trim() ? slugify(d.slug) : slugify(d.title),
        dateLabel:
          d.dateLabel?.trim() ||
          new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }),
        period: d.period?.trim() || "Artikel",
        rewardTarget: d.rewardTarget?.trim() || "",
        departure: author.name,
        authorId: author.id,
        status,
        readTime: d.readTime?.trim() || `${readMinutes} menit`,
        tags: Array.isArray(d.tags) ? d.tags : [],
        seoTitle: d.seoTitle?.trim() || "",
        seoDescription: d.seoDescription?.trim() || "",
        summary:
          d.summary?.trim() || d.content.trim().slice(0, 160).replace(/\n/g, " "),
        content: d.content,
        imageUrl: d.imageUrl?.trim() || "/images/event-chengdu.svg",
        featured: d.featured ?? true,
        active: status === "Published",
      };

      const updated = await updateDb((draft) => {
        const idx = draft.events.findIndex((e) => e.id === article.id);
        if (idx >= 0) {
          draft.events[idx] = article;
        } else {
          draft.events.unshift(article);
        }
      });

      const articles = updated.events.filter(
        (e) =>
          e.authorId === author.id || (!e.authorId && e.departure === author.name)
      );
      return NextResponse.json({ ok: true, article, articles });
    }

    if (body.action === "deleteArticle") {
      const updated = await updateDb((draft) => {
        draft.events = draft.events.filter(
          (e) => !(e.id === body.id && e.authorId === session.authorId)
        );
      });
      const articles = updated.events.filter(
        (e) => e.authorId === session.authorId
      );
      return NextResponse.json({ ok: true, articles });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses permintaan." },
      { status: 400 }
    );
  }
}
