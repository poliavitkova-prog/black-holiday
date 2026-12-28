import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { HowItWorks } from "@/components/HowItWorks";
import { howItWorksCta } from "@/content/cta";

export const metadata: Metadata = {
  title: "How it works — Black Holiday",
  description:
    "Five stops on the way to your metal festival holiday: questions, festivals, budget, travel and packing.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorks />
      <CallToAction cta={howItWorksCta} />
    </>
  );
}
