import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["planner", "purchase-orders", "reseller-workflow", "fba-shipments", "suppliers"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="inventory" section={params.section} />;
}
