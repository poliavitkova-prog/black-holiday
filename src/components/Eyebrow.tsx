import { LogoMark } from "./Logo";

/** The short label above a section title, with the logo mark in front of it. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <LogoMark height={30} />
      {children}
    </p>
  );
}
