import { homeContent, pageText } from "@/content/pages";
import Image from "@/components/ResponsiveImage";
import { responsiveImageSet } from "@/lib/responsiveImages";
import HeroActionButtons from "@/components/HeroActionButtons";
import Link from "next/link";

export default function HomeHero() {
  return (
    <main className="site-shell">
      <section className="hero mobile-page-hero" aria-labelledby="home-hero-heading">
        <div className="hero__photo" aria-hidden="true">
          <picture className="hero__photo-picture">
            <source
              media="(max-width: 640px)"
              srcSet={responsiveImageSet("/images/home/softnest-sofa-living-room-mobile.webp") ?? "/images/home/softnest-sofa-living-room-mobile.webp"}
              sizes="100vw"
            />
            <Image
              src="/images/home/softnest-sofa-living-room.webp"
              alt=""
              fill
              loading="eager"
              sizes="100vw"
            />
          </picture>
        </div>
        <div className="hero__wash mobile-page-hero__wash" aria-hidden="true" />

        <div className="hero__content mobile-page-hero__copy">
          <h1 id="home-hero-heading" className="hero__title mobile-page-hero__title">
            A Cleaner Home{" "}
            <span className="hero__title-line">Feels <em>Better.</em></span>
          </h1>
          <p className="hero__description mobile-page-hero__description">
            Professional cleaning for the furniture and carpets you live with every
            day—using fabric-safe products, professional equipment, and meticulous
            care to refresh your home’s comfort.
          </p>
          <HeroActionButtons primaryTone="gold" />
          {/* Phones hide the benefits row below, so this one quiet line keeps eco cleaning visible there. */}
          <Link prefetch={false} href="/eco-cleaning/" className="hero__eco-mobile">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1 5-1 11-7 12m-1 6c0-3 1-7 5-10" />
            </svg>
            <span>Plant-based and oxygen cleaning: <u>see what we use&nbsp;→</u></span>
          </Link>
          <ul className="hero__benefits" aria-label="Service benefits">
            <li>
              <Link prefetch={false} href="/eco-cleaning/our-products/" className="hero__benefit-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1 5-1 11-7 12m-1 6c0-3 1-7 5-10" />
                </svg>
                <span>
                  {" " + pageText(homeContent.copy, "hero-7") + " "}<br />
                  {" " + pageText(homeContent.copy, "hero-8") + " "}
                  <small className="hero__benefit-more">See what we use&nbsp;→</small>
                </span>
              </Link>
            </li>
            <li>
              <Link prefetch={false} href="/eco-cleaning/" className="hero__benefit-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3v8Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>
                  {" " + pageText(homeContent.copy, "hero-9") + " "}<br />
                  {" " + pageText(homeContent.copy, "hero-10") + " "}
                  <small className="hero__benefit-more">How we keep it safe&nbsp;→</small>
                </span>
              </Link>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>
                {" " + pageText(homeContent.copy, "hero-11") + " "}<br />
                {" " + pageText(homeContent.copy, "hero-12") + " "}</span>
            </li>
          </ul>
        </div>
      </section>

    </main>
  );
}
