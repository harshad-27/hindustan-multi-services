"use client";

import { useCallback, type MouseEvent } from "react";
import Link from "next/link";
import { navigate } from "./page-transition";

interface TransitionLinkProps extends React.ComponentPropsWithoutRef<typeof Link> {
  href: string;
}

/**
 * Drop-in replacement for Next.js <Link>.
 * Plays the page exit animation before navigating.
 * Use for all internal navigation links.
 */
export function TransitionLink({ href, onClick, children, ...props }: TransitionLinkProps) {
  const handleClick = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    // Skip for external links, anchors, modifier keys
    const isExternal = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");
    const isAnchor   = href.startsWith("#");
    const isModified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

    if (isExternal || isAnchor || isModified) {
      onClick?.(e);
      return;
    }

    e.preventDefault();
    onClick?.(e);
    navigate(href);
  }, [href, onClick]);

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
