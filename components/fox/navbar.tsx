"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Search,
  Kanban,
  Bell,
  CalendarDays,
  BarChart3,
  Settings,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/portfolio", label: "Portfolio", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-fox-border bg-fox-bg-primary/95 backdrop-blur-md">
        <div className="flex h-full items-center justify-between px-4 lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <FoxLogo />
            <span className="font-display text-xl font-bold text-fox-text-primary">
              Auction<span className="text-fox-amber">Fox</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                pathname?.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-fox-amber/10 text-fox-amber"
                      : "text-fox-text-secondary hover:text-fox-text-primary hover:bg-fox-bg-card"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fox-text-muted" />
              <input
                type="text"
                placeholder="Search lots..."
                className="h-9 w-56 rounded-lg border border-fox-border bg-fox-bg-secondary pl-9 pr-3 text-sm text-fox-text-primary placeholder:text-fox-text-muted focus:outline-none focus:ring-2 focus:ring-fox-amber focus:border-transparent transition-all"
              />
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-fox-text-secondary hover:text-fox-text-primary hover:bg-fox-bg-card"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <div className="hidden md:flex h-8 w-8 items-center justify-center rounded-full bg-fox-amber/20 text-fox-amber text-sm font-semibold">
              U
            </div>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-16 left-0 right-0 bg-fox-bg-primary border-b border-fox-border p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                pathname?.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                    isActive
                      ? "bg-fox-amber/10 text-fox-amber"
                      : "text-fox-text-secondary hover:text-fox-text-primary hover:bg-fox-bg-card"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

function FoxLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6L10 2L16 8L22 2L28 6L24 16L28 28H20L16 22L12 28H4L8 16L4 6Z"
        fill="#7C3AED"
        fillOpacity="0.9"
      />
      <path
        d="M12 18C12 18 14 20 16 20C18 20 20 18 20 18"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="13" r="1.5" fill="#FFFFFF" />
      <circle cx="20" cy="13" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}
