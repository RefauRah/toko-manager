"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Header } from "./header";

interface DashboardShellProps {
  children: React.ReactNode;
  userName?: string;
  storeName?: string;
  tier?: string;
  role?: string;
  isPlatformAdmin?: boolean;
}

export function DashboardShell({
  children,
  userName,
  storeName,
  tier,
  role,
  isPlatformAdmin,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        storeName={storeName}
        tier={tier}
        role={role}
        isPlatformAdmin={isPlatformAdmin}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          userName={userName}
          storeName={storeName}
          tier={tier}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
