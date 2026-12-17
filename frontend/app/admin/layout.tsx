import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDashboardPathForRole } from "@/lib/auth-routing";
import { getAuthenticatedUser } from "@/lib/auth-session";
import styles from "./admin.module.css";
import AdminShell from "./_components/AdminShell";

export const metadata: Metadata = {
  title: "Dineo Admin",
  description: "Dineo system management dashboard",
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "admin") {
    redirect("/login");
  }

  return <div className={styles.adminShell}><AdminShell initialAdmin={user}>{children}</AdminShell></div>;
}
