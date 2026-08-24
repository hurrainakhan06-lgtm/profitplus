import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["general", "users", "automation", "tell-a-friend", "billing"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="settings" section={params.section} />;
}
