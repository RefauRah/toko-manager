"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  LayoutDashboard,
  Store,
  CreditCard,
  TrendingUp,
  Megaphone,
  Settings,
  ArrowLeft,
  X,
} from "lucide-react";

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ isOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard Platform", href: "/admin", icon: LayoutDashboard },
    { label: "Manajemen Toko (Client)", href: "/admin/stores", icon: Store },
    { label: "Konfirmasi Pembayaran", href: "/admin/payments", icon: CreditCard },
    { label: "Revenue & Subscription", href: "/admin/revenue", icon: TrendingUp },
    { label: "Pengumuman / Broadcast", href: "/admin/announcements", icon: Megaphone },
    { label: "Pengaturan Platform", href: "/admin/settings", icon: Settings },
  ];

  const sidebarContent = (
    <>
      {/* Admin Brand */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between space-x-2">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold border border-amber-500/30 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-white text-sm leading-tight">Admin Platform</h2>
            <span className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider">
              Penyedia Layanan
            </span>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-amber-500/10 text-amber-400 font-semibold border-r-2 border-amber-400"
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-amber-400" : "text-slate-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Switch back to Store Dashboard */}
      <div className="p-3 border-t border-slate-800">
        <Link
          href="/dashboard"
          onClick={onClose}
          className="flex items-center justify-center space-x-2 w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Toko Demo</span>
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:flex w-64 bg-slate-900 text-slate-300 flex-col h-screen sticky top-0 shrink-0 no-print border-r border-slate-800">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-slate-900 text-slate-300 flex flex-col h-full shadow-2xl z-10 border-r border-slate-800">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
