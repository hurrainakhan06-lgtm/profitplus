const COLORS: Record<string, string> = {
  ebay: "bg-ebay/15 text-ebay border-ebay/30",
  shopify: "bg-shopify/15 text-shopify border-shopify/30",
  amazon: "bg-amazon/15 text-amazon border-amazon/30",
  walmart: "bg-walmart/15 text-walmart border-walmart/30",
};

export default function PlatformBadge({ platform, letter }: { platform: string; letter: string }) {
  const cls = COLORS[platform] ?? "bg-brand-500/15 text-brand-400 border-brand-500/30";
  return (
    <span
      className={`inline-flex h-6 w-6 items-center justify-center rounded-md border text-[13px] font-bold font-display ${cls}`}
    >
      {letter}
    </span>
  );
}
