"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The pages people look for first, visible on phones without opening the menu.
const links: { href: string; label: string; icon: ReactNode }[] = [
  {
    href: "/services/",
    label: "Services",
    icon: (
      <>
        <path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" />
        <path className="phone-links__fill" d="M3 12.5a2 2 0 0 1 4 0V14h10v-1.5a2 2 0 0 1 4 0V18H3z" />
        <path d="M6 18v2M18 18v2" />
      </>
    ),
  },
  {
    href: "/pricing/",
    label: "Prices",
    icon: (
      <>
        <path className="phone-links__fill" d="M12.5 3H20a1 1 0 0 1 1 1v7.5L12 20.5a1.5 1.5 0 0 1-2 0L3.500 14a1.5 1.5 0 0 1 0-2z" />
        <circle cx="16.5" cy="7.5" r="1.4" />
      </>
    ),
  },
  {
    href: "/our-work/",
    label: "Our Work",
    icon: (
      <>
        <path className="phone-links__fill" d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8z" />
        <path d="M18.5 3v4M16.5 5h4M18.5 16v4M16.5 18h4" />
      </>
    ),
  },
  {
    href: "/eco-cleaning/",
    label: "Eco",
    icon: (
      <>
        <path className="phone-links__fill" d="M5 19c0-9 5-14 15-14 0 10-5 15-12 14" />
        <path d="M4 21c2-5 5-8 9-10" />
      </>
    ),
  },
  {
    href: "/location/",
    label: "Areas",
    icon: (
      <>
        <path className="phone-links__fill" d="M12 21s7-6.2 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

export function PhoneQuickLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname() ?? "";
  return (
    <nav className="phone-links" aria-label="Quick links">
      {links.map(({ href, label, icon }) => (
        <Link
          prefetch={false}
          key={href}
          href={href}
          className={href === "/pricing/" ? "phone-links__gold" : undefined}
          aria-current={pathname.replace(/\/?$/, "/") === href ? "page" : pathname.startsWith(href) ? "true" : undefined}
          onClick={onNavigate}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
