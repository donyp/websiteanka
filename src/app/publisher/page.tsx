import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthorSession } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { PublisherStudioClient } from "@/components/publisher/PublisherStudioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Publisher Studio",
};

export default async function PublisherPage() {
  const session = await getAuthorSession();
  if (!session || !session.authorId) {
    redirect("/admin/login");
  }

  const db = await readDb();
  const author = db.authors.find((a) => a.id === session.authorId);
  if (!author) {
    redirect("/admin/login");
  }

  const { passwordHash, ...safeAuthor } = author;
  void passwordHash;

  const articles = db.events.filter(
    (e) =>
      e.authorId === author.id || (!e.authorId && e.departure === author.name)
  );

  return (
    <PublisherStudioClient
      initialAuthor={safeAuthor}
      initialArticles={articles}
    />
  );
}
