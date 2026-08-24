import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["dashboard", "settings"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="alerts" section={params.section} />;
}
