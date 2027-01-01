import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = await readDb();
  const { admin, authors, ...rest } = db;

  return (
    <AdminDashboardClient
      initialData={{
        ...rest,
        authors: authors.map(({ passwordHash, ...a }) => {
          void passwordHash;
          return a;
        }),
        adminProfile: { name: admin.name, email: admin.email },
      }}
    />
  );
}
