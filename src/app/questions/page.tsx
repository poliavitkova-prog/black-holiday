import type { Metadata } from "next";
import { QuestionPreview } from "@/components/QuestionPreview";
import { questions } from "@/lib/quiz/questions";

export const metadata: Metadata = {
  title: "The questions — Black Holiday",
  description: `See the ${questions.length} questions Black Holiday asks before it plans your metal festival trip.`,
};

export default function QuestionsPage() {
  return <QuestionPreview />;
}
