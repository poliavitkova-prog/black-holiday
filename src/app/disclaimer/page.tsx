import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { disclaimer } from "@/content/legal";

export const metadata: Metadata = {
  title: "Disclaimer — Black Holiday",
  description: "Black Holiday's dates, prices and travel costs are estimates. Check the official sources before you book.",
};

export default function DisclaimerPage() {
  return <TextPage title="Disclaimer" lead="Good to know before you book anything." sections={disclaimer} />;
}
