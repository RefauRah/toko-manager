import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminShell } from "@/components/layout/admin-shell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (!session.isPlatformAdmin) {
    redirect("/dashboard");
  }

  return <AdminShell userName={session.user.name}>{children}</AdminShell>;
}
