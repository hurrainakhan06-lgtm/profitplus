import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["dashboard", "recommendations", "automation-log", "attribution"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="ppc" section={params.section} />;
}
