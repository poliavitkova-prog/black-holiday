import type { Metadata } from "next";
import { Quiz } from "@/components/quiz/Quiz";
import { questions } from "@/lib/quiz/questions";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Plan your trip — Black Holiday",
  description: `Answer ${questions.length} quick questions and get a simple plan for your metal festival holiday, ready to download as a PDF.`,
};

export default function PlanPage() {
  return (
    <div className={styles.main}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className="container">
        <Quiz />
      </div>
    </div>
  );
}
