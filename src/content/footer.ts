// The footer's tagline and links live here, so they can change without touching layout code.

export const tagline = "Plan the trip. Live the riff.";

export const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/plan", label: "Start planning" },
      { href: "/#features", label: "What you get" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/questions", label: "The questions" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About Polya" },
      { href: "/about#background", label: "Background" },
      { href: "/about#projects", label: "Projects" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
] as const;

export type SocialIcon = "github";

export const socialLinks: { icon: SocialIcon; label: string; href: string }[] = [
  { icon: "github", label: "GitHub", href: "https://github.com/poliavitkova-prog/black-holiday" },
];
