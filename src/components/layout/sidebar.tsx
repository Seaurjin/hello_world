"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LayoutDashboard, CreditCard, History, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app/dashboard", labelKey: "dashboard", icon: LayoutDashboard },
  { href: "/app/billing", labelKey: "billing", icon: CreditCard },
  { href: "/app/usage", labelKey: "usage", icon: History },
] as const;

export function Sidebar() {
  const t = useTranslations("common");
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-56 border-e bg-background min-h-screen">
      <div className="p-4 border-b">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary">
          <Layers className="h-5 w-5" />
          <span>{t("appName")}</span>
        </Link>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ href, labelKey, icon: Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {t(labelKey)}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
