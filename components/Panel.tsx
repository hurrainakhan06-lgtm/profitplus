import Icon from "./Icon";

export function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`glass-panel rounded-xl shadow-card ${className}`}>
      {title && (
        <div className="flex items-center justify-between border-b border-base-700/60 px-5 py-3.5">
          <h2 className="font-display font-semibold text-[15px]">{title}</h2>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Table({
  columns,
  rows,
}: {
  columns: { key: string; label: string; align?: "left" | "right" | "center" }[];
  rows: Record<string, React.ReactNode>[];
}) {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full text-[13px]">
        <thead>
          <tr className="text-ink-500 border-b border-base-700/60">
            {columns.map((c) => (
              <th
                key={c.key}
                className={`px-3 py-2.5 font-medium whitespace-nowrap text-${c.align ?? "left"}`}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-base-800 hover:bg-base-800/40 transition-colors"
            >
              {columns.map((c) => (
                <td key={c.key} className={`px-3 py-2.5 whitespace-nowrap text-${c.align ?? "left"}`}>
                  {row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Shipped: "bg-brand-500/15 text-brand-400",
    Delivered: "bg-good/15 text-good",
    Processing: "bg-warn/15 text-warn",
    Refunded: "bg-bad/15 text-bad",
  };
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${map[status] ?? "bg-base-700 text-ink-300"}`}>
      {status}
    </span>
  );
}

export function TrendArrow({ trend }: { trend: string }) {
  return trend === "up" ? (
    <span className="inline-flex items-center gap-1 text-good text-[12px]">
      <Icon name="ArrowUpRight" size={13} /> up
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-bad text-[12px]">
      <Icon name="ArrowDownRight" size={13} /> down
    </span>
  );
}
