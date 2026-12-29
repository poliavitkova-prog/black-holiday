"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { routeStops } from "@/content/route";
import { CardGlow } from "./CardGlow";
import { Icon } from "./Icon";
import { LogoMark } from "./Logo";
import styles from "./Route.module.css";

/** How far below the map a card's top must come before scrolling highlights it, in pixels. */
const READING_LINE = 120;
/** A jump to a stop counts as finished after this long without scrolling, in milliseconds. */
const JUMP_PAUSE = 150;

/**
 * The route map, with an explanation of each stop below it. Picking either one highlights both,
 * and so does scrolling to an explanation.
 */
export function Route() {
  const [activeId, setActiveId] = useState<string>(routeStops[0].id);
  const mapRef = useRef<HTMLElement>(null);
  /** Runs while the page glides to a stop you clicked, so the stops it passes don't light up. */
  const jumpTimer = useRef<number | undefined>(undefined);

  const holdForJump = () => {
    window.clearTimeout(jumpTimer.current);
    jumpTimer.current = window.setTimeout(() => {
      jumpTimer.current = undefined;
    }, JUMP_PAUSE);
  };

  useEffect(() => {
    const pickFromScroll = () => {
      if (jumpTimer.current !== undefined) {
        holdForJump();
        return;
      }
      if (!mapRef.current) return;
      const line = mapRef.current.getBoundingClientRect().bottom + READING_LINE;
      // On very tall screens the last card can't reach the line, so the end of the page counts too.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const reached = routeStops.filter(
        (stop) => (document.getElementById(stop.id)?.getBoundingClientRect().top ?? Infinity) <= line,
      );
      setActiveId((atEnd ? routeStops.at(-1) : reached.at(-1))?.id ?? routeStops[0].id);
    };
    window.addEventListener("scroll", pickFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", pickFromScroll);
      window.clearTimeout(jumpTimer.current);
      jumpTimer.current = undefined;
    };
  }, []);

  // Links such as /how-it-works#budget arrive with that stop already picked.
  useEffect(() => {
    const pickFromHash = () => {
      const stop = routeStops.find((item) => `#${item.id}` === window.location.hash);
      if (stop) setActiveId(stop.id);
    };
    const frame = requestAnimationFrame(pickFromHash);
    window.addEventListener("hashchange", pickFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", pickFromHash);
    };
  }, []);

  return (
    <div className={styles.route}>
      <nav ref={mapRef} className={styles.map} aria-label="Stops on the route">
        {/* The six stops sit in the middle of six equal columns, on the bends of this line. */}
        <svg className={styles.line} viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 75C20 75 20 25 30 25S40 75 50 75S60 25 70 25S80 75 90 75S100 25 110 25" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className={styles.stops}>
          {routeStops.map((stop) => (
            <li key={stop.id} className={styles.stop}>
              <a
                href={`#${stop.id}`}
                className={styles.stopLink}
                aria-current={stop.id === activeId ? "step" : undefined}
                onClick={() => {
                  holdForJump();
                  setActiveId(stop.id);
                }}
              >
                <span className={`${styles.marker} ${stop.icon === "logo" ? styles.finish : ""}`}>
                  {stop.icon === "logo" ? <LogoMark height={32} /> : <Icon name={stop.icon} />}
                </span>
                <span className={styles.label}>{stop.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <ol className={styles.explanations}>
        {routeStops.map((stop, index) => (
          <li
            key={stop.id}
            id={stop.id}
            className={`${styles.card} card-clickable ${stop.id === activeId ? styles.active : ""}`}
            onClick={() => setActiveId(stop.id)}
          >
            <CardGlow />
            <p className={styles.number}>{index === routeStops.length - 1 ? "End of the route" : `Stop ${index + 1}`}</p>
            <h2 className={styles.title}>
              {/* A button, so the whole card also works from the keyboard. Its click reaches the card. */}
              <button type="button" className={styles.titleButton} aria-pressed={stop.id === activeId}>
                {stop.title}
              </button>
            </h2>
            <p className={styles.body}>{stop.body}</p>
            <ul className={styles.points}>
              {stop.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {stop.link && (
              <Link href={stop.link.href} className={styles.link}>
                {stop.link.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
