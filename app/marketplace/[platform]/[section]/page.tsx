import { MARKETPLACES, MARKETPLACE_SUBNAV } from "@/lib/nav";
import MarketplaceView from "@/components/MarketplaceView";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const params: { platform: string; section: string }[] = [];
  for (const m of MARKETPLACES) {
    for (const s of MARKETPLACE_SUBNAV) {
      params.push({ platform: m.key, section: s.key });
    }
  }
  return params;
}

export default function Page({ params }: { params: { platform: string; section: string } }) {
  const platformValid = MARKETPLACES.some((m) => m.key === params.platform);
  const sectionValid = MARKETPLACE_SUBNAV.some((s) => s.key === params.section);
  if (!platformValid || !sectionValid) notFound();

  return <MarketplaceView platform={params.platform} section={params.section} />;
}
