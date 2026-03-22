"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CATEGORIES, nights } from "@/data/nights";

export function SidebarNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-[#b9d9eb] bg-white shadow-sm transition-colors hover:bg-[#e8f1f8]"
        aria-label="Open navigation"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00254b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 overflow-y-auto bg-white p-0">
        <SheetHeader className="border-b border-[#b9d9eb] p-4">
          <SheetTitle className="text-left text-base text-foreground">
            Bohra Prayer Guide
          </SheetTitle>
          <p className="text-left text-xs text-[#e07800]">
            Husainali Barodawala Curated
          </p>
        </SheetHeader>

        <nav className="p-2">
          {/* Home */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
              pathname === "/"
                ? "bg-[#e07800]/10 font-medium text-[#e07800]"
                : "text-foreground hover:bg-[#e8f1f8]"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Home
          </Link>

          {/* Calendar link */}
          <Link
            href="/calendar"
            onClick={() => setOpen(false)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
              pathname === "/calendar"
                ? "bg-[#e07800]/10 font-medium text-[#e07800]"
                : "text-foreground hover:bg-[#e8f1f8]"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Misri Calendar
          </Link>

          <div className="my-2 border-t border-[#b9d9eb]/50" />

          {/* Prayers grouped by category */}
          {CATEGORIES.map((cat) => {
            const items = nights.filter((n) => n.category === cat.id);
            if (items.length === 0) return null;
            return (
              <div key={cat.id} className="mb-2">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {cat.icon} {cat.label}
                </p>
                {items.map((night) => {
                  const isActive = pathname === `/${night.slug}`;
                  return (
                    <Link
                      key={night.slug}
                      href={`/${night.slug}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-[#e07800]/10 font-medium text-[#e07800]"
                          : "text-foreground hover:bg-[#e8f1f8]"
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px]">
                        {night.steps.some((s) => s.audioSrc) ? "🔊" : "📖"}
                      </span>
                      <span className="truncate">{night.title}</span>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
