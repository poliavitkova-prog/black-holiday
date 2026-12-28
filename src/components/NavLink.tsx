"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** A link to a page that marks itself as the current one, for styling and screen readers. */
export function NavLink(props: ComponentProps<typeof Link> & { href: string }) {
  const current = usePathname() === props.href;
  return <Link {...props} aria-current={current ? "page" : undefined} />;
}
