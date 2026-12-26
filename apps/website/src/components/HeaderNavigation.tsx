"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MobileHeaderNavigation } from "@/components/navigation/MobileHeaderNavigation";
import { ServiceIcon, iconBySlug, mobileServiceSlugs, navigation, type NavigationService } from "@/components/navigation/navigationData";

type HeaderNavigationProps = {
  current?: "blog" | "locations" | "services" | "work";
  actions: ReactNode;
  services: NavigationService[];
  quoteHref: string;
};

const serviceMenuOrder = [
  "sofa-cleaning",
  "mattress-cleaning",
  "sectional-furniture-cleaning",
  "carpet-area-rug-cleaning",
  "leather-upholstery-cleaning",
  "stairs-hallways-cleaning",
  "dining-chair-cleaning",
  "pet-stain-odour-removal",
  "armchair-cleaning",
];

const serviceMenuLabels: Record<string, string> = {
  "sofa-cleaning": "Sofa & Couch",
  "mattress-cleaning": "Mattresses",
  "sectional-furniture-cleaning": "Sectional & Furniture",
  "carpet-area-rug-cleaning": "Carpet & Area Rugs",
  "leather-upholstery-cleaning": "Leather Upholstery",
  "stairs-hallways-cleaning": "Stairs & Hallways",
  "dining-chair-cleaning": "Dining Chairs",
  "pet-stain-odour-removal": "Pet Stains & Odours",
  "armchair-cleaning": "Armchairs",
};

export default function HeaderNavigation({
  current,
  actions,
  services,
  quoteHref,
}: HeaderNavigationProps) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesPosition, setServicesPosition] = useState({
    left: 24,
    top: 104,
    pointer: 180,
  });
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLAnchorElement>(null);
  const servicesCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuServices = [...services].sort(
    (left, right) => {
      const leftRank = serviceMenuOrder.indexOf(left.slug);
      const rightRank = serviceMenuOrder.indexOf(right.slug);
      return (leftRank < 0 ? Infinity : leftRank) -
        (rightRank < 0 ? Infinity : rightRank);
    },
  );
  const mobileServices = mobileServiceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is NavigationService => Boolean(service));

  useEffect(() => {
    const root = document.documentElement;
    let lastY = window.scrollY;
    const updateScrollState = () => {
      const y = window.scrollY;
      root.classList.toggle("is-page-scrolled", y > 48);
      // Phones: the quick links step aside while reading down and return on the way up.
      if (y <= 120) root.classList.remove("is-reading-down");
      else if (Math.abs(y - lastY) > 6) root.classList.toggle("is-reading-down", y > lastY);
      if (Math.abs(y - lastY) > 6) lastY = y;
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      root.classList.remove("is-page-scrolled", "is-reading-down");
    };
  }, []);

  const cancelServicesClose = useCallback(() => {
    if (servicesCloseTimerRef.current) {
      clearTimeout(servicesCloseTimerRef.current);
      servicesCloseTimerRef.current = null;
    }
  }, []);

  const updateServicesPosition = useCallback(() => {
    const trigger = servicesTriggerRef.current;
    if (!trigger || typeof window === "undefined") return;

    const triggerRect = trigger.getBoundingClientRect();
    const headerRect = trigger.closest(".site-header")?.getBoundingClientRect();
    const viewportPadding = 24;
    const desktopMenuMax = 650;
    const menuWidth = Math.min(
      desktopMenuMax,
      window.innerWidth - viewportPadding * 2,
    );
    const desiredPointer = 90;
    const triggerCenter = triggerRect.left + triggerRect.width / 2;
    const maxLeft = Math.max(
      viewportPadding,
      window.innerWidth - menuWidth - viewportPadding,
    );
    const viewportLeft = Math.min(
      Math.max(triggerCenter - desiredPointer, viewportPadding),
      maxLeft,
    );
    const pointer = Math.min(
      Math.max(triggerCenter - viewportLeft, 34),
      menuWidth - 34,
    );

    setServicesPosition({
      // The header's backdrop-filter makes it the containing block for this
      // fixed-position menu, so convert viewport coordinates to header-local
      // coordinates before applying them.
      left: viewportLeft - (headerRect?.left ?? 0),
      top: triggerRect.bottom + 18 - (headerRect?.top ?? 0),
      pointer,
    });
  }, []);

  const openServices = useCallback(() => {
    cancelServicesClose();
    updateServicesPosition();
    setServicesOpen(true);
  }, [cancelServicesClose, updateServicesPosition]);

  const scheduleServicesClose = useCallback(() => {
    cancelServicesClose();
    servicesCloseTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
      servicesCloseTimerRef.current = null;
    }, 360);
  }, [cancelServicesClose]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileServicesOpen(false);
        setOpen(false);
      }
    };

    const handleResize = () => {
      if (servicesOpen) updateServicesPosition();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleResize, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleResize);
      cancelServicesClose();
    };
  }, [cancelServicesClose, servicesOpen, updateServicesPosition]);

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        <div
          className={`services-menu ${servicesOpen ? "services-menu--open" : ""}`}
          ref={servicesRef}
          onMouseLeave={scheduleServicesClose}
        >
          <Link prefetch={false}
            ref={servicesTriggerRef}
            href="/services/"
            className={`desktop-nav__services-trigger ${
              current === "services" ? "is-active" : ""
            }`}
            aria-expanded={servicesOpen}
            aria-controls="services-mega-menu"
            aria-haspopup="true"
            onMouseEnter={openServices}
            onClick={() => {
              cancelServicesClose();
              setServicesOpen(false);
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) openServices();
            }}
          >
            Services
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Link>

          <div
            className="services-mega"
            id="services-mega-menu"
            aria-label="Cleaning services"
            aria-hidden={!servicesOpen}
            inert={!servicesOpen}
            onMouseEnter={cancelServicesClose}
            onMouseLeave={scheduleServicesClose}
            style={
              {
                "--services-left": `${servicesPosition.left}px`,
                "--services-top": `${servicesPosition.top}px`,
                "--services-pointer": `${servicesPosition.pointer}px`,
              } as CSSProperties
            }
          >
            <h2 className="services-mega__heading">Services</h2>
            <div className="services-mega__list">
              {menuServices.map((service) => (
                <Link prefetch={false}
                  href={`/services/${service.slug}/`}
                  className="services-mega__item"
                  key={service.slug}
                  onClick={() => {
                    cancelServicesClose();
                    setServicesOpen(false);
                  }}
                >
                  <span className="services-mega__item-icon">
                    <ServiceIcon name={iconBySlug[service.slug] ?? "sofa"} />
                  </span>
                  <span>{serviceMenuLabels[service.slug] ?? service.menuLabel}</span>
                </Link>
              ))}
            </div>
            <div className="services-mega__footer">
              <Link prefetch={false}
                className="services-mega__all"
                href="/services/"
                onClick={() => setServicesOpen(false)}
              >
                View all services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <Link prefetch={false}
          href="/location/"
          className={current === "locations" ? "is-active" : undefined}
        >
          Locations
        </Link>
        {navigation.map((item) => (
          <Link prefetch={false}
            href={item.href}
            key={item.label}
            className={[
              item.href === "/eco-cleaning/" ? "desktop-nav__eco" : item.href === "/our-work/" ? "desktop-nav__work" : "",
              (current === "blog" && item.href === "/blog/") ||
              (current === "work" && item.href === "/our-work/")
                ? "is-active"
                : "",
            ].filter(Boolean).join(" ") || undefined}
            aria-current={current === "work" && item.href === "/our-work/" ? "page" : undefined}
          >
            {item.href === "/eco-cleaning/" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1 5-1 11-7 12m-1 6c0-3 1-7 5-10" />
              </svg>
            ) : null}
            {item.href === "/our-work/" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8zM18.5 3v4M16.5 5h4M18.5 16v4M16.5 18h4" />
              </svg>
            ) : null}
            {item.label}
          </Link>
        ))}
      </nav>

      {actions}

      <MobileHeaderNavigation
        quoteHref={quoteHref}
        open={open}
        mobileServicesOpen={mobileServicesOpen}
        setOpen={setOpen}
        setMobileServicesOpen={setMobileServicesOpen}
        mobileServices={mobileServices}
      />
    </>
  );
}
