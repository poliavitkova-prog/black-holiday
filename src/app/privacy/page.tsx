import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy — Black Holiday",
  description: "What Black Holiday saves in your browser, and what it doesn't collect.",
};

export default function PrivacyPage() {
  return <TextPage title="Privacy" lead="The short version: your plan stays with you." sections={privacy} />;
}
