"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, Menu, Search, Settings2, UserCircle2, X } from "lucide-react";
import { useMemo, useState } from "react";

import { dashboardNavigation } from "@/constants/navigation";
import { roles } from "@/mocks/domain-data";
import { cn } from "@/lib/utils";
import { useSessionStore } from "@/store/session-store";
import { Role } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

interface AppShellProps {
  children: React.ReactNode;
}

const roleLabels: Record<Role, string> = {
  brand_corporate: "Brand Corporate",
  brand_it: "Brand IT",
  franchisee_operator: "Franchisee Operator",
  super_admin: "Super Admin"
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = useSessionStore((state) => state.role);
  const setRole = useSessionStore((state) => state.setRole);

  const activeSection = useMemo(
    () => dashboardNavigation.find((item) => pathname?.startsWith(item.href))?.label ?? "Overview",
    [pathname]
  );

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-border bg-card lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-border px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">MenuOS</p>
            <h2 className="text-lg font-bold">Enterprise Boards</h2>
          </div>
          <nav className="space-y-1 p-3">
            {dashboardNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition",
                    isActive
                      ? "bg-secondary text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span className={cn("h-5 w-1 rounded-full", isActive ? "bg-foreground" : "bg-transparent")} />
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto border-t border-border p-4">
            <p className="mb-1 text-xs font-medium text-muted-foreground">Current Role</p>
            <Select value={role} onValueChange={(value) => setRole(value as Role)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((option) => (
                  <SelectItem key={option} value={option}>
                    {roleLabels[option]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 lg:px-6">
            <div className="flex items-center gap-2 lg:hidden">
              <Button size="icon" variant="ghost" onClick={() => setMobileOpen((open) => !open)}>
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
            <div className="hidden max-w-md flex-1 items-center gap-2 md:flex">
              <div className="relative w-full">
                <Search className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input className="pl-8" placeholder="Search dashboard..." />
              </div>
            </div>

            <div className="mr-auto hidden text-sm font-semibold md:block">{activeSection}</div>

            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
              </Button>
              <Button size="icon" variant="ghost">
                <Settings2 className="h-4 w-4" />
              </Button>
              <div className="hidden items-center gap-1 rounded-md border border-input bg-card px-2 py-1.5 text-sm md:flex">
                <UserCircle2 className="h-4 w-4 text-muted-foreground" />
                Admin
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          {mobileOpen ? (
            <nav className="space-y-1 border-t border-border bg-card p-3 lg:hidden">
              {dashboardNavigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                      isActive ? "bg-secondary text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </header>

        <main className="px-4 py-5 lg:px-6">{children}</main>
      </div>
    </div>
  );
}
