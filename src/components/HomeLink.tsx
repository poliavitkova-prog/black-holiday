"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

/** Set when a home link is followed from another page, until the home page is showing. */
let goingHome = false;

/** Moves keyboard focus to the top too, so the next Tab lands on the skip link and header. */
export function goToTop(behavior: ScrollBehavior) {
  window.scrollTo({ top: 0, behavior });
  document.getElementById("top")?.focus({ preventScroll: true });
}

export function smoothUnlessReduced(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

/**
 * Next.js can keep the old scroll position on a new page; a home link should start at the top.
 * Used once, in a component that stays on every page: a link itself may be gone by then.
 */
export function useStartHomeAtTop() {
  const pathname = usePathname();
  useEffect(() => {
    if (goingHome && pathname === "/") goToTop("instant");
    goingHome = false;
  }, [pathname]);
}

/** A link that always leads to the top of the home page, also when you're already on it. */
export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href" | "onNavigate">) {
  const onHome = usePathname() === "/";

  function goHome(event: { preventDefault: () => void }) {
    if (!onHome) {
      goingHome = true;
      return;
    }
    // Already home: scroll up and drop any #section from the address.
    event.preventDefault();
    window.history.replaceState(null, "", "/");
    goToTop(smoothUnlessReduced());
  }

  return <Link {...props} href="/" onNavigate={goHome} />;
}
