import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["dashboard", "products", "shipping", "indirect-expenses", "variable-expenses", "search-terms", "ltv", "cashflow", "reports"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="profit" section={params.section} />;
}
