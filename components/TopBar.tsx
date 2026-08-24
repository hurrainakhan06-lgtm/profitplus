"use client";
import Icon from "./Icon";

export default function TopBar({
  title,
  subtitle,
  onMenuClick,
}: {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-base-700/60 bg-base-900/85 backdrop-blur px-4 lg:px-8">
      <button onClick={onMenuClick} className="focus-ring lg:hidden rounded-md p-2 hover:bg-base-800">
        <Icon name="LayoutGrid" size={18} />
      </button>
      <div className="flex-1 min-w-0">
        <h1 className="font-display font-semibold text-[19px] leading-tight truncate">{title}</h1>
        {subtitle && <p className="text-[12px] text-ink-500 truncate">{subtitle}</p>}
      </div>

      <div className="hidden md:flex items-center gap-2 rounded-lg border border-base-600 bg-base-800/60 px-3 py-1.5 text-[13px] text-ink-500">
        <Icon name="Calendar" size={14} />
        <span>Today · 15 December 2029</span>
      </div>

      <button className="focus-ring relative rounded-lg border border-base-600 bg-base-800/60 p-2 text-ink-300 hover:text-brand-400">
        <Icon name="Bell" size={16} />
        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-teal-400 ring-2 ring-base-900" />
      </button>

      <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient font-display font-bold text-[13px] text-base-950">
        SR
      </div>
    </header>
  );
}
