import { LogoMark } from "./Logo";
import styles from "./Eyebrow.module.css";

interface EyebrowProps {
  children: React.ReactNode;
  /** Turns the horns to the right, so they point at the label. */
  pointing?: boolean;
}

/** The short label above a section title, with the logo mark in front of it. */
export function Eyebrow({ children, pointing = false }: EyebrowProps) {
  return (
    <p className="eyebrow">
      {pointing ? (
        <span className={styles.pointing}>
          <LogoMark height={30} />
        </span>
      ) : (
        <LogoMark height={30} />
      )}
      {children}
    </p>
  );
}
