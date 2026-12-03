"use client";

import { useRouter } from "next/navigation";
import { LogOut, User as UserIcon, Menu } from "lucide-react";

interface HeaderProps {
  userName?: string;
  storeName?: string;
  tier?: string;
  isAdminArea?: boolean;
  onMenuClick?: () => void;
}

export function Header({ userName, storeName, isAdminArea, onMenuClick }: HeaderProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const today = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const compactToday = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  return (
    <header
      className={`h-16 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 no-print border-b ${
        isAdminArea
          ? "bg-slate-900 border-slate-800 text-slate-100"
          : "bg-white border-slate-200 text-slate-900"
      }`}
    >
      <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Buka menu navigasi"
            className={`lg:hidden p-2 -ml-1 rounded-lg transition ${
              isAdminArea
                ? "text-slate-300 hover:text-white hover:bg-slate-800"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <span
          className={`hidden md:inline text-xs font-medium truncate ${
            isAdminArea ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {today}
        </span>
        <span
          className={`md:hidden text-xs font-medium truncate ${
            isAdminArea ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {compactToday}
        </span>

        {isAdminArea && (
          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase whitespace-nowrap">
            Master Console
          </span>
        )}
      </div>

      <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
        <div className="flex items-center space-x-2 text-right">
          <div className="hidden sm:block">
            <p
              className={`text-xs font-bold leading-tight ${
                isAdminArea ? "text-white" : "text-slate-800"
              }`}
            >
              {userName || "Pengguna"}
            </p>
            <p className={`text-[11px] ${isAdminArea ? "text-slate-400" : "text-slate-500"}`}>
              {storeName || (isAdminArea ? "Administrator" : "Toko")}
            </p>
          </div>
          <div
            className={`w-8 h-8 rounded-full border flex items-center justify-center ${
              isAdminArea
                ? "bg-slate-800 border-slate-700 text-amber-400"
                : "bg-slate-100 border-slate-200 text-slate-600"
            }`}
          >
            <UserIcon className="w-4 h-4" />
          </div>
        </div>

        <button
          onClick={handleLogout}
          title="Keluar dari akun"
          className={`p-2 rounded-lg transition ${
            isAdminArea
              ? "text-slate-400 hover:text-rose-400 hover:bg-slate-800"
              : "text-slate-400 hover:text-rose-600 hover:bg-rose-50"
          }`}
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
