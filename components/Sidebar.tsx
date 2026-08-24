"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";
import PlatformBadge from "./PlatformBadge";
import { NAV, MARKETPLACES } from "@/lib/nav";

export default function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const activeSectionLabel = NAV.find((s) => s.children?.some((c) => pathname?.startsWith(c.href)))?.label;
  const [open, setOpen] = useState<string | null>(activeSectionLabel ?? "Profit");

  const marketplaceKeys = MARKETPLACES.map((m) => m.key.toLowerCase());

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed z-40 lg:z-0 lg:sticky top-0 h-screen w-[264px] shrink-0 border-r border-base-700/60 bg-base-950
        transition-transform duration-300 lg:translate-x-0
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-16 items-center gap-2 px-5 border-b border-base-700/60">
          <div className="relative h-8 w-8 rounded-lg bg-brand-gradient flex items-center justify-center">
            <span className="absolute inline-flex h-8 w-8 rounded-lg bg-brand-500/50 animate-pulseRing" />
            <Icon name="Sparkles" size={16} className="text-base-950 relative" />
          </div>
          <span className="font-display font-bold text-[17px] tracking-tight">
            profit<span className="text-brand-400">pulse</span>
          </span>
        </div>

        <nav className="sidebar-scroll overflow-y-auto h-[calc(100vh-64px)] px-3 py-4 space-y-1">
          {NAV.map((section) => {
            const isOpen = open === section.label;
            const isMarketplace = marketplaceKeys.includes(section.label.toLowerCase());
            const activeChild = section.children?.some((c) => pathname?.startsWith(c.href));
            return (
              <div key={section.label}>
                <button
                  onClick={() => setOpen(isOpen ? null : section.label)}
                  className={`focus-ring w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors
                  ${activeChild ? "text-brand-400 bg-brand-500/10" : "text-ink-300 hover:bg-base-800 hover:text-ink-100"}`}
                >
                  {isMarketplace ? (
                    <PlatformBadge platform={section.label.toLowerCase()} letter={section.icon} />
                  ) : (
                    <Icon name={section.icon} size={18} className="shrink-0" />
                  )}
                  <span className="flex-1 text-left">{section.label}</span>
                  <Icon
                    name="ChevronRight"
                    size={15}
                    className={`transition-transform duration-300 ${isOpen ? "rotate-90 text-brand-400" : "text-ink-700"}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && section.children && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="ml-[19px] border-l border-base-700 pl-3 py-1 space-y-0.5">
                        {section.children.map((child) => {
                          const active = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={onClose}
                              className={`focus-ring flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors
                              ${active ? "bg-brand-500/15 text-brand-400 font-medium" : "text-ink-500 hover:text-ink-100 hover:bg-base-800/60"}`}
                            >
                              <Icon name={child.icon} size={14} />
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
