import type { Metadata } from "next";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "FAQ — Black Holiday",
  description:
    "Short answers about Black Holiday: accounts, AI, booking, keeping your plan and which festivals it can recommend.",
};

export default function FaqPage() {
  return <Faq />;
}
