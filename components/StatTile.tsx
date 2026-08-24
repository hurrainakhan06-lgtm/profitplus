import Icon from "./Icon";
import CountUp from "./CountUp";

export default function StatTile({
  label,
  value,
  prefix = "$",
  suffix = "",
  decimals = 2,
  delta,
  positive,
  icon,
  accent = "brand",
  large = false,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  positive?: boolean;
  icon?: string;
  accent?: "brand" | "teal" | "good" | "bad" | "warn";
  large?: boolean;
}) {
  const accentText: Record<string, string> = {
    brand: "text-brand-400",
    teal: "text-teal-400",
    good: "text-good",
    bad: "text-bad",
    warn: "text-warn",
  };
  return (
    <div className="tile-hover glass-panel rounded-xl p-4 shadow-card animate-fadeUp">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12.5px] text-ink-500 font-medium">{label}</span>
        {icon && (
          <span className={`rounded-md bg-base-700/60 p-1.5 ${accentText[accent]}`}>
            <Icon name={icon} size={14} />
          </span>
        )}
      </div>
      <div className={`font-display font-bold ${large ? "text-[28px]" : "text-[22px]"} ${accentText[accent]}`}>
        <CountUp value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </div>
      {delta && (
        <div className={`mt-1.5 flex items-center gap-1 text-[12px] ${positive ? "text-good" : "text-bad"}`}>
          <Icon name={positive ? "ArrowUpRight" : "ArrowDownRight"} size={13} />
          {delta}
        </div>
      )}
    </div>
  );
}
