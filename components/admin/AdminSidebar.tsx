"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
  Truck,
  Settings,
  LogOut,
} from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/dashboard/products", label: "المنتجات", icon: Package },
  { href: "/admin/dashboard/categories", label: "الفئات", icon: Tags },
  { href: "/admin/dashboard/orders", label: "الطلبيات", icon: ClipboardList },
  { href: "/admin/dashboard/delivery", label: "أسعار التوصيل", icon: Truck },
  { href: "/admin/dashboard/settings", label: "إعدادات الموقع", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
  }

  return (
    <aside className="w-64 bg-[var(--walnut)] text-[var(--cream)] min-h-screen flex flex-col p-5 shrink-0">
      <h2 className="font-display text-2xl mb-8 px-2">لوحة التحكم</h2>
      <nav className="flex flex-col gap-1 flex-1">
        {links.map((l) => {
          const Icon = l.icon;
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active ? "bg-[var(--terracotta)] text-white" : "hover:bg-white/10"
              }`}
            >
              <Icon size={17} />
              {l.label}
            </Link>
          );
        })}
      </nav>
      <button
        onClick={logout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-white/10 transition-colors mt-4"
      >
        <LogOut size={17} />
        تسجيل الخروج
      </button>
      <Link href="/" className="text-xs text-[var(--gold)] mt-4 px-3 hover:underline">
        ← عرض الموقع
      </Link>
    </aside>
  );
}
