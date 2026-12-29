"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { HomeLink } from "./HomeLink";

/**
 * A link to a page that marks itself as the current one, for styling and screen readers:
 * "page" on the page itself, and "true" on the pages below it (such as /guides on a guide).
 */
export function NavLink(props: ComponentProps<typeof Link> & { href: string }) {
  const path = usePathname();
  const current = path === props.href ? "page" : path.startsWith(`${props.href}/`) ? "true" : undefined;
  if (props.href === "/") return <HomeLink {...props} aria-current={current} />;
  return <Link {...props} aria-current={current} />;
}
