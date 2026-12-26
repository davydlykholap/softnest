"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

// The pages people look for first, visible on phones without opening the menu. Swipe for the rest.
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
        <path className="phone-links__fill" d="M12.5 3H20a1 1 0 0 1 1 1v7.5L12 20.5a1.5 1.5 0 0 1-2 0L3.5 14a1.5 1.5 0 0 1 0-2z" />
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
        <path className="phone-links__fill" d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    href: "/eco-cleaning/our-products/",
    label: "Our Products",
    icon: (
      <>
        <path className="phone-links__fill" d="M8 11a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v9a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
        <path d="M10.5 8V4H15l2 2M8 13.5h8M8 17.5h8" />
      </>
    ),
  },
  {
    href: "/about/",
    label: "About",
    icon: <path className="phone-links__fill" d="M12 20s-8-4.8-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5C20 15.2 12 20 12 20z" />,
  },
  {
    href: "/blog/",
    label: "Blog",
    icon: (
      <>
        <path className="phone-links__fill" d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
        <path d="M12 6.5v13" />
      </>
    ),
  },
];

export function PhoneQuickLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = (usePathname() ?? "").replace(/\/?$/, "/");
  const rowRef = useRef<HTMLElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  // The closest section wins: "Our Products" lives under "Eco".
  const current = links
    .filter(({ href }) => pathname.startsWith(href))
    .sort((left, right) => right.href.length - left.href.length)[0]?.href;

  useEffect(() => {
    const row = rowRef.current;
    const active = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !active) return;
    const rowBox = row.getBoundingClientRect();
    const activeBox = active.getBoundingClientRect();
    if (activeBox.right > rowBox.right - 24 || activeBox.left < rowBox.left) {
      row.scrollLeft += activeBox.left - rowBox.left - (rowBox.width - activeBox.width) / 2;
    }
  }, [current]);

  return (
    <nav
      ref={rowRef}
      className={atEnd ? "phone-links phone-links--end" : "phone-links"}
      aria-label="Quick links"
      onScroll={({ currentTarget: row }) => setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 8)}
    >
      {links.map(({ href, label, icon }) => (
        <Link
          prefetch={false}
          key={href}
          href={href}
          className={href === "/pricing/" ? "phone-links__gold" : href === "/our-work/" ? "phone-links__work" : undefined}
          aria-current={href !== current ? undefined : pathname === href ? "page" : "true"}
          onClick={onNavigate}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
