import GoogleReviewCarousel from "@/components/GoogleReviewCarousel";
import Image from "next/image";
import { siteConfig } from "@/lib/site";

export type CustomerReview = {
  initial: string;
  name: string;
  text: string;
};

type CustomerReviewsSectionProps = {
  heading: string;
  description: string;
  reviews: CustomerReview[];
  headingId?: string;
  compactDesktop?: boolean;
  sampleSize?: number;
};

export default function CustomerReviewsSection({
  heading,
  description,
  reviews,
  headingId = "customer-reviews-heading",
  compactDesktop = false,
  sampleSize,
}: CustomerReviewsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <section
      className={`customer-reviews${compactDesktop ? " customer-reviews--compact-desktop" : ""}`}
      id="reviews"
      aria-labelledby={headingId}
    >
      <div className="customer-reviews__heading">
        <div className="customer-reviews__title-group">
          <span className="customer-reviews__rule" aria-hidden="true" />
          <h2 id={headingId}>
            <span className="customer-reviews__full-title">{heading}</span>
            {compactDesktop && (
              <span className="customer-reviews__compact-title">
                Google Reviews
                <Image src="/images/brand/google-g.svg" alt="" width={32} height={32} />
              </span>
            )}
          </h2>
        </div>
        <p>{description}</p>
        <div className="customer-reviews__five-star">
          <span className="customer-reviews__five-star-g" aria-hidden="true"><Image src="/images/brand/google-g.svg" alt="" width={18} height={18} /></span>
          <svg className="customer-reviews__five-star-stars" viewBox="0 0 120 22" width="96" height="18" aria-hidden="true" focusable="false">
            {[0, 1, 2, 3, 4].map((n) => (
              <path key={n} transform={`translate(${n * 24} 0)`} d="M11 1.5l2.8 6.3 6.9.6-5.2 4.6 1.6 6.7L11 16l-6.1 3.7 1.6-6.7L1.3 8.4l6.9-.6z" />
            ))}
          </svg>
          <span>100% five-star Google reviews</span>
        </div>
        {compactDesktop && (
          <div className="customer-reviews__rating" role="img" aria-label="5 out of 5 stars">
            <span aria-hidden="true">5</span>
            <span className="customer-reviews__rating-stars" aria-hidden="true">★★★★★</span>
            <span className="customer-reviews__rating-note" aria-hidden="true">100% five-star Google reviews</span>
          </div>
        )}
      </div>
      <GoogleReviewCarousel
        reviews={reviews}
        sampleSize={sampleSize}
        variant="city"
        googleProfileUrl={siteConfig.googleReviewsUrl}
      />
    </section>
  );
}
