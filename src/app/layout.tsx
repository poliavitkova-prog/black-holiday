import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

const sans = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Black Holiday — Plan your metal festival trip",
  description:
    "Answer a few quick questions and Black Holiday helps you plan your metal festival holiday: dates, budget, travel, camping and your crew. No account: download your plan as a PDF.",
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {/* Focus target for the back-to-top button. */}
        <div id="top" tabIndex={-1} className="visually-hidden">
          Top of page
        </div>
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
