import type { Metadata } from "next";
import { GuidePage } from "@/components/GuidePage";
import { pitAndSafety } from "@/content/guides";

export const metadata: Metadata = {
  title: `${pitAndSafety.label} — Black Holiday`,
  description: pitAndSafety.summary,
};

export default function PitAndSafetyPage() {
  return <GuidePage guide={pitAndSafety} />;
}
