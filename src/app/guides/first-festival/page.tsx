import type { Metadata } from "next";
import { GuidePage } from "@/components/GuidePage";
import { firstFestival } from "@/content/guides";

export const metadata: Metadata = {
  title: `${firstFestival.label} — Black Holiday`,
  description: firstFestival.summary,
};

export default function FirstFestivalPage() {
  return <GuidePage guide={firstFestival} />;
}
