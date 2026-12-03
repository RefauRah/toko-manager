import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const store = session.store;

  return (
    <DashboardShell
      userName={session.user.name}
      storeName={store?.name}
      tier={store?.tier || "free"}
      role={store?.role || "owner"}
      isPlatformAdmin={session.isPlatformAdmin}
    >
      {children}
    </DashboardShell>
  );
}
