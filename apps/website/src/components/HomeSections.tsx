import { siteConfig } from "@/lib/site";
import { pageText } from "@/content/pages";
import { homeContent } from "@/content/pages";
import { getWorkProjects } from "@/content/work";
import Link from "next/link";
import { homeFaqs } from "@/content/homeFaqs";
import { getService } from "@/content/services";
import { DirectoryCard, DirectoryFinalCta } from "@/components/DirectoryHubSections";
import WorkVideo from "@/components/WorkVideo";
import HomeFaqExplorer from "@/components/HomeFaqExplorer";
import ScrollReveal from "@/components/ScrollReveal";
import SocialMediaLinks from "@/components/SocialMediaLinks";

// The home page shows the four main directions; related services are linked as chips below the cards.
const homeDirections = [
  {
    slug: "sofa-cleaning",
    title: "Sofa Cleaning",
    featured: true,
    image: "/images/home/home-service-sofa.webp",
    mobileImage: "/images/home/home-service-sofa-mobile.webp",
    imageAlt: "Rounded cream sofa with a round cushion in a sunlit living room",
  },
  { slug: "carpet-area-rug-cleaning", title: "Carpets, Rugs & Stairs", featured: false, image: "/images/home/home-service-carpets.webp", imageAlt: "Patterned rug in a bright room with carpeted stairs" },
  { slug: "mattress-cleaning", title: "Mattresses", featured: false, image: "/images/home/home-service-mattresses.webp", imageAlt: "White quilted mattress beside a green upholstered headboard" },
  { slug: "dining-chair-cleaning", title: "Chairs & Armchairs", featured: false },
].flatMap((item) => {
  const service = getService(item.slug);
  return service ? [{ ...item, service }] : [];
});
const homeRelatedServices = [
  { href: "/services/sectional-furniture-cleaning/", label: "Sectionals" },
  { href: "/services/armchair-cleaning/", label: "Recliners" },
  { href: "/services/leather-upholstery-cleaning/", label: "Leather" },
  { href: "/services/stairs-hallways-cleaning/", label: "Stairs & hallways" },
  { href: "/services/pet-stain-odour-removal/", label: "Pet stains & odours" },
];

const bramptonProject = getWorkProjects({ city: "brampton" })
  .find((project) => project.slug === "cream-sofa-cleaning-brightening-treatment-brampton");
const bramptonVideo = bramptonProject?.media
  .find((item) => item.type === "video" && item.id === "669b7e0ba67c");

const oakvilleProject = getWorkProjects({ city: "oakville" })
  .find((project) => project.slug === "cream-sofa-and-loveseat-cleaning-oakville");
const oakvilleVideo = oakvilleProject?.media
  .find((item) => item.type === "video" && item.id === "e645c135d73a");

export default function HomeSections() {
  return (
<div className="home-sections">
  <ScrollReveal selector=".home-section-heading, .home-service-card, .home-related-services, .home-prices-cta, .gallery-intro, .home-result-videos > article, .home-result-videos-link, .home-faq, #faq, .site-final-cta" />
  {/* SECTION 2: SERVICES */}
  <section id="services" className="home-services-section">
    <div className="home-section-inner">
      <div className="home-section-heading">
        <span className="home-section-rule" aria-hidden="true" />
        <h2 className="home-section-title">{"" + pageText(homeContent.copy, "sections-37") + ""}</h2>
        <p className="home-services-intro">{"" + pageText(homeContent.copy, "sections-38") + ""}</p>
      </div>
      <div className="home-services-grid home-services-grid--directions">
        {homeDirections.map(({ service, title, featured, image, mobileImage, imageAlt }) => (
          <DirectoryCard
            href={`/services/${service.slug}/`}
            image={image ?? service.image}
            mobileImage={mobileImage}
            imageAlt={imageAlt ?? service.imageAlt}
            title={title}
            ariaLabel={`Learn about ${service.name.toLowerCase()}`}
            className={`locations-city-card--location home-service-card${featured ? " home-service-card--featured" : ""}`}
            key={service.slug}
          />
        ))}
      </div>
      <nav className="home-related-services" aria-label="More cleaning services">
        <span>Also cleaned:</span>
        <ul>
          {homeRelatedServices.map((item) => (
            <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
          ))}
        </ul>
      </nav>
      <div className="home-prices-cta">
        <Link href="/pricing/">See our prices</Link>
        <span>Tax included. Send us a photo and we will confirm your exact price, free of charge.</span>
      </div>
    </div>
  </section>
  <section id="results" className="gallery-section-v2" aria-labelledby="gallery-heading">
    <div className="gallery-intro">
      <div className="gallery-intro__copy">
        <h2 id="gallery-heading"><span className="gallery-heading__line gallery-heading__line--primary">See The</span>{" "}<span className="gallery-heading__line">Results.</span></h2>
        <p className="gallery-description">Real cleanings from homes across the GTA. Watch the dirt come out.</p>
      </div>
      <div className="gallery-intro__aside">
        <div className="gallery-social" aria-label="SoftNest social media">
          <p className="gallery-social__heading">{"" + pageText(homeContent.copy, "sections-28") + ""}</p>
          <SocialMediaLinks variant="gallery" />
        </div>
      </div>
    </div>
    <div className="home-result-videos">
      {bramptonVideo?.type === "video" ? <article>
        <h3>Cream Sofa Cleaning · Brampton</h3>
        <WorkVideo item={bramptonVideo} showTitle={false} />
      </article> : null}
      <article>
        <h3>Carpet Cleaning</h3>
        <WorkVideo item={{
          id: "carpet-cleaning-demo",
          type: "video",
          title: "SoftNest carpet extraction demonstration",
          video: "https://cdn.sanity.io/files/u0x0al83/prod/cf58fee29bb26110c67a4b1b2e1082c9ea86a41f.mp4",
          poster: "/videos/carpet-cleaning-demo.jpg",
          transcript: "A technician passes a carpet extraction wand across the carpet, leaving a lighter strip alongside the area ahead of the wand.",
        }} showTitle={false} />
      </article>
      {oakvilleVideo?.type === "video" ? <article>
        <h3>Cream Sofa &amp; Loveseat Cleaning · Oakville</h3>
        <WorkVideo item={{ ...oakvilleVideo, poster: "/videos/oakville-sofa-cover.jpg" }} showTitle={false} />
      </article> : null}
    </div>
    <p className="home-result-videos-link"><Link href="/our-work/">View more results →</Link></p>
  </section>
  <HomeFaqExplorer items={homeFaqs.map((item) => item.question === "Are your cleaning products safe for kids and pets?"
    // Parents and pet owners asking this are exactly who the eco page is for.
    ? { ...item, link: { href: "/eco-cleaning/", label: "For homes with kids and pets we also offer eco cleaning with plant-based and oxygen products →" } }
    : item)} />
  <DirectoryFinalCta
    id="quote-cta"
    title={pageText(homeContent.copy, "sections-96")}
    description={pageText(homeContent.copy, "sections-97")}
    action={{ href: "/quote/", label: siteConfig.quoteLabel }}
    image="/images/home/softnest-sofa-living-room.webp"
    imageAlt="Bright living room with a deep green sofa"
    className="site-final-cta"
  />
</div>

  );
}
