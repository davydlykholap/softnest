"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

// The logo goes to the home page. When you are already on it, a normal link does nothing,
// so the tap scrolls the page back to the top instead.
export default function BrandLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }
  return <Link {...props} onClick={handleClick} />;
}
