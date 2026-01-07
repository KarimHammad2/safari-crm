'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  CalendarDays,
  LayoutDashboard,
  Repeat,
  Users,
  ClipboardList,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/reports", label: "Reports", icon: BarChart2 },
  { href: "/transfers", label: "Transfers", icon: Repeat },
  { href: "/tasks", label: "Tasks", icon: ClipboardList },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden border-r bg-card/60 backdrop-blur-sm lg:block lg:w-64">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold">
            SC
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Safari CRM</p>
            <p className="text-lg font-semibold tracking-tight">Travel Desk</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  buttonVariants({ variant: active ? "secondary" : "ghost" }),
                  "w-full justify-start gap-3 text-sm",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t px-6 py-4 text-sm text-muted-foreground">
          Organized ops, happier travelers.
        </div>
      </div>
    </aside>
  );
}



