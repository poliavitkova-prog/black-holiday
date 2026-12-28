import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata: Metadata = {
  title: "How it works — Black Holiday",
  description:
    "Three steps to your metal festival holiday: answer a few questions, get your festival and plan, go to the show.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorks />
      <CallToAction />
    </>
  );
}
