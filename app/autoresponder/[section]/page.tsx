import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["campaigns", "products", "orders"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="autoresponder" section={params.section} />;
}
