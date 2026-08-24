"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { NAV } from "@/lib/nav";

function deriveTitle(pathname: string | null) {
  if (!pathname) return { title: "Dashboard" };
  for (const section of NAV) {
    const child = section.children?.find((c) => pathname.startsWith(c.href));
    if (child) return { title: `${section.label} · ${child.label}`, section: section.label };
  }
  return { title: "Dashboard" };
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { title } = deriveTitle(pathname);

  return (
    <div className="flex min-h-screen bg-base-900">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar title={title} subtitle="Multichannel profit analytics" onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
