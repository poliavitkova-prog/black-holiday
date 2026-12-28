import type { Metadata } from "next";
import { GuidePage } from "@/components/GuidePage";
import { subgenres } from "@/content/guides";

export const metadata: Metadata = {
  title: `${subgenres.label} — Black Holiday`,
  description: subgenres.summary,
};

export default function SubgenresPage() {
  return <GuidePage guide={subgenres} />;
}
