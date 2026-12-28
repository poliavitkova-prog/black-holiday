import type { Metadata, Viewport } from "next";
import { Archivo_Black, DM_Sans } from "next/font/google";
import { ClearOldPlan } from "@/components/ClearOldPlan";
import { Feedback } from "@/components/Feedback";
import { FloatingButtons } from "@/components/FloatingButtons";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

// Google Fonts, downloaded when the site is built and served from the site itself.
const heading = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Link previews need full addresses, also for opengraph-image.png.
  metadataBase: new URL("https://black-holiday.vercel.app"),
  title: "Black Holiday — Plan your metal festival trip",
  description:
    "Answer a few quick questions and Black Holiday helps you plan your metal festival holiday: dates, budget, travel, camping and your crew. No account: download your plan as a PDF.",
  // Each page's own title and description are filled in by Next.js.
  openGraph: { siteName: "Black Holiday", type: "website", locale: "en_GB" },
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The data attribute makes Next.js jump straight to the top on a new page. Without it, the
    // smooth scrolling set in globals.css can stop halfway down.
    <html lang="en" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`}>
      <body>
        {/* Focus target for the back-to-top button. */}
        <div id="top" tabIndex={-1} className="visually-hidden">
          Top of page
        </div>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {/* Here rather than in each page: Next.js keeps recent pages in the document, hidden, and
            the skip link needs exactly one #main to go to. */}
        <main id="main" tabIndex={-1}>
          {children}
          <Feedback />
        </main>
        <Footer />
        <FloatingButtons />
        <ClearOldPlan />
      </body>
    </html>
  );
}
