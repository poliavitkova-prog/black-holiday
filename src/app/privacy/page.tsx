import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy — Black Holiday",
  description: "What Black Holiday does with your answers and feedback, and what it doesn't collect or save.",
};

export default function PrivacyPage() {
  return <TextPage title="Privacy" lead="The short version: your plan stays with you, and a message is only sent if you write one." sections={privacy} />;
}
