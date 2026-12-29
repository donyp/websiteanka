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

  const db = readDb();
  const { admin, ...rest } = db;

  return (
    <AdminDashboardClient
      initialData={{
        ...rest,
        adminProfile: { name: admin.name, email: admin.email },
      }}
    />
  );
}
