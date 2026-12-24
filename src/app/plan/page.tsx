import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Quiz } from "@/components/quiz/Quiz";
import { questions } from "@/lib/quiz/questions";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Plan your trip — Black Holiday",
  description: `Answer ${questions.length} quick questions and get a simple plan for your metal festival holiday, ready to download as a PDF.`,
};

export default function PlanPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header variant="planner" />
      <main id="main" tabIndex={-1} className={styles.main}>
        <div className={styles.backdrop} aria-hidden="true" />
        <div className="container">
          <Quiz />
        </div>
      </main>
      <Footer />
    </>
  );
}
