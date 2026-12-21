import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { QuestionPreview } from "@/components/QuestionPreview";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <span id="top" aria-hidden="true" />
        <Hero />
        <HowItWorks />
        <QuestionPreview />
        <Features />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
