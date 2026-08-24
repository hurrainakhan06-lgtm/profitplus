import GenericFeaturePage from "@/components/GenericFeaturePage";

export function generateStaticParams() {
  return ["lost-damaged", "returns", "fba-fee-changes", "reimbursement-gap"].map((section) => ({ section }));
}

export default function Page({ params }: { params: { section: string } }) {
  return <GenericFeaturePage top="moneyback" section={params.section} />;
}
