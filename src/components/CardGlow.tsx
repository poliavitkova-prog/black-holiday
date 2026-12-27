import styles from "./CardGlow.module.css";

/**
 * The soft indigo light around a card. Put it inside a card that has `position: relative`
 * and no `overflow: hidden`. Purely decorative.
 */
export function CardGlow() {
  return <span className={styles.glow} aria-hidden="true" />;
}
