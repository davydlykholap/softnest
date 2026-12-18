import FaqAccordion from "@/components/FaqAccordion";
import LocationReviews from "@/components/locations/LocationReviews";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WorkVideo from "@/components/WorkVideo";
import { locations } from "@/content/locations";
import { getWorkProjects } from "@/content/work";
import Image from "next/image";
import { absoluteUrl, organizationId, organizationProvider, siteConfig } from "@/lib/site";
import { jsonLd } from "@/seo/structuredData";
import type { Metadata } from "next";
import Link from "next/link";
import { cityList, dryingAnswer, ecoPageUrl, ecoUrl, productsUrl, salesFaqs, workGroups } from "./content";
import styles from "./products-page.module.css";

const heroSlug = "sofa-yellow-stains-from-strong-chemicals-eco-and-oxygen-cleaning-stoney-creek";
const heroProject = getWorkProjects().find((project) => project.slug === heroSlug);
const heroVideo = heroProject?.media.find((item) => item.type === "video" && item.video);
const heroImageAlt = "Light grey sofa cushion in Stoney Creek, Hamilton, clean and even after our eco-friendly and oxygen cleaning";
// Social previews want a wide image, so the Sanity CDN crops the portrait photo to 1200 x 630.
const socialImage = heroProject?.image.startsWith("https://cdn.sanity.io/")
  ? `${heroProject.image.split("?")[0]}?w=1200&h=630&fit=crop&auto=format`
  : siteConfig.heroImage;
const title = "Eco-Friendly Carpet & Sofa Cleaning Toronto & GTA | SoftNest";
const description =
  "Non-toxic, kid- and pet-friendly carpet, sofa and upholstery cleaning in Toronto and across the GTA. Plant-based, certified products, same price.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: ecoUrl },
  openGraph: {
    title: "Eco-Friendly Carpet & Sofa Cleaning for Homes with Kids and Pets | SoftNest",
    description,
    url: ecoUrl,
    type: "website",
    images: [{ url: socialImage, alt: heroImageAlt }],
  },
};

const ecoLine = [
  { name: "Plant-based cleaner", tag: "Carpets, rugs and sofas", text: "Made from plant-based ingredients, biodegradable, and holds the CRI Seal of Approval. Its maker describes it as safe around children and pets." },
  { name: "Oxygen stain remover", tag: "Stains", text: "ECOLOGO certified and made in Canada. It cleans with oxygen instead of chlorine and breaks down into water and oxygen." },
  { name: "Oxygen booster", tag: "Brightening", text: "Brings colour back to dull fabric and lifts yellowing with active oxygen. No chlorine, and only a little is needed." },
];

export default function EcoCleaningPage() {
  const workProjects = getWorkProjects();
  const projectGroups = workGroups
    .map((group) => ({
      title: group.title,
      lead: group.lead,
      projects: group.items.flatMap((item) => {
        const project = workProjects.find((candidate) => candidate.slug === item.slug);
        return project ? [{ ...project, note: item.note }] : [];
      }),
    }))
    .filter((group) => group.projects.length > 0);
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${ecoPageUrl}#webpage`,
    url: ecoPageUrl,
    name: "Eco-friendly carpet and sofa cleaning for homes with kids and pets",
    description,
    inLanguage: "en-CA",
    about: { "@id": organizationId },
    mainEntity: { "@id": `${ecoPageUrl}#service` },
    primaryImageOfPage: { "@type": "ImageObject", url: socialImage },
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${ecoPageUrl}#service`,
    name: "Eco-friendly carpet, sofa and upholstery cleaning",
    serviceType: "Eco-friendly carpet and upholstery cleaning",
    url: ecoPageUrl,
    description,
    image: socialImage.startsWith("http") ? socialImage : absoluteUrl(socialImage),
    audience: { "@type": "Audience", audienceType: "Households with children, pets or allergies" },
    provider: organizationProvider(),
    areaServed: locations.map((location) => ({ "@type": "City", name: location.name, containedInPlace: { "@type": "AdministrativeArea", name: "Ontario" } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Eco Cleaning", item: ecoPageUrl },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: salesFaqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <div className="new-hero-root service-header">
        <SiteHeader />
      </div>

      <main className={styles.page}>
        <article className={styles.shell}>
          <header className={styles.hero}>
            <div className={styles.introduction}>
              <p className={styles.eyebrow}>Eco cleaning · Toronto &amp; GTA</p>
              <h1>
                <span>Eco-friendly</span> carpet and sofa cleaning for homes with kids and pets
              </h1>
              <p>Gentle plant-based and oxygen products, at the same price as our regular cleaning.</p>
              <ul className={styles.ticks}>
                <li>We rinse everything out, so no cleaning product is left in the fabric.</li>
                <li>Same price as regular cleaning for carpets and synthetic sofas.</li>
                <li>No chlorine bleach. Oxygen does the brightening.</li>
              </ul>
              <div className={styles.heroActions}>
                <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
                <Link className={styles.outline} href="/quote/">Get a free quote</Link>
                <Link className={styles.productsButton} href={productsUrl}>See the products we use →</Link>
                <small>We tell you honestly what to expect before we start. No pressure, ever.</small>
              </div>
            </div>
            {heroProject ? (
              <figure className={styles.heroPhoto}>
                <Link href={`/our-work/projects/${heroProject.slug}/`}>
                  <Image src={heroProject.image} alt={heroImageAlt} width={1080} height={1440} priority sizes="(max-width: 860px) 90vw, 360px" />
                </Link>
                <figcaption>A sofa in Stoney Creek, cleaned with our eco-friendly products and oxygen.</figcaption>
              </figure>
            ) : null}
          </header>

          {heroProject && heroVideo?.type === "video" ? (
            <section className={styles.section} aria-labelledby="result">
              <h2 id="result">A real sofa, a real result</h2>
              <div className={styles.story}>
                <WorkVideo item={heroVideo} showTitle={false} />
                <div>
                  <p>
                    The owners of this sofa in Stoney Creek had cleaned it with very strong chemicals, and it was left
                    with yellow stains that looked permanent.
                  </p>
                  <p>
                    We started with our eco-friendly products, and they cleaned most of the sofa beautifully. Then
                    oxygen broke down the yellow stains. After three cleans the sofa was even and light again, and the
                    family was very happy.
                  </p>
                  <p>
                    <Link href="/blog/eco-friendly-sofa-cleaning-yellow-stains-strong-chemicals-stoney-creek/">Read the whole story →</Link>
                  </p>
                </div>
              </div>
            </section>
          ) : null}

          <section className={styles.section} aria-labelledby="how-it-works">
            <h2 id="how-it-works">How it works</h2>
            <ol className={styles.howSteps}>
              <li>
                <strong>Text us a photo</strong>
                <span>Send a photo of your sofa, carpet or rug, and tell us if you want the eco option.</span>
              </li>
              <li>
                <strong>Get your price</strong>
                <span>
                  Carpets and synthetic sofas cost the same as regular cleaning. Wool and other natural fabrics usually
                  cost only about $10 to $20 more on an average sofa. You know the price before we start.
                </span>
              </li>
              <li>
                <strong>We clean, rinse and dry</strong>
                <span>{dryingAnswer.replace("Much sooner than you might think. ", "")}</span>
              </li>
            </ol>
            <div className={styles.ctaBand}>
              <p>Kids or pets at home? Keep them off until it is dry, and we will tell you when.</p>
              <div>
                <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
                <Link className={styles.outline} href="/quote/">Get a free quote</Link>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="eco">
            <h2 id="eco">Our eco-friendly line</h2>
            <p className={styles.lead}>Three products we are proud of: gentle, chlorine-free, and they really clean.</p>
            <div className={styles.lineGrid}>
              {ecoLine.map((item) => (
                <div key={item.name} className={styles.lineCard}>
                  <span className={styles.tag}>{item.tag}</span>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <ul className={styles.badges} aria-label="Certifications">
              <li>CRI Seal of Approval</li>
              <li>ECOLOGO certified</li>
              <li>WoolSafe approved</li>
              <li>Safety Data Sheet for every product</li>
            </ul>
            <Link className={styles.productsCard} href={productsUrl}>
              <strong>Want to know exactly what we clean with?</strong>
              <span>Every product, its certifications and safety data, which fabric gets which product, and how we remove pet urine.</span>
              <em>See the products we use →</em>
            </Link>
          </section>

          {projectGroups.length > 0 ? (
            <section className={styles.section} aria-labelledby="eco-work">
              <h2 id="eco-work">More of our work</h2>
              <p className={styles.lead}>Real jobs from homes across the GTA, many of them on video.</p>
              {projectGroups.map((group) => (
                <section key={group.title} className={styles.workGroup} aria-label={group.title}>
                  <h3>{group.title}</h3>
                  {group.lead ? <p>{group.lead}</p> : null}
                  <div className={styles.workGrid}>
                    {group.projects.map((project) => (
                      <Link key={project.slug} href={`/our-work/projects/${project.slug}/`} className={styles.workCard}>
                        <span className={styles.workImage}>
                          <Image src={project.image} alt={project.title} fill sizes="(max-width: 760px) 100vw, 30vw" />
                        </span>
                        <strong>{project.title}</strong>
                        <span>{project.note}</span>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
              <p className={styles.note}>
                Read more: <Link href="/blog/do-eco-friendly-products-clean-a-rug-grey-synthetic-rug-mississauga/">do eco-friendly products really clean a rug?</Link>,{" "}
                <Link href="/blog/how-to-remove-pet-urine-smell-from-couch/">how to remove pet urine smell from a couch</Link>,{" "}
                <Link href="/blog/uv-light-hidden-stains-linen-sofa-etobicoke/">what a UV light shows on a sofa</Link>{" "}
                and <Link href="/blog/milky-foam-from-sofa-diy-cleaning-residue-hamilton/">milky foam from a sofa after DIY cleaning</Link>. Or browse <Link href="/our-work/">all our work</Link>.
              </p>
            </section>
          ) : null}

          <div className={styles.reviews}>
            <LocationReviews />
          </div>

          <section className={styles.section} aria-labelledby="pets">
            <h2 id="pets">Pets at home?</h2>
            <p className={styles.lead}>
              Pet urine is one of the most common reasons people reach out to us. We find every spot with a UV light,
              break the urine down with a biological treatment, flush it out and finish the smell, instead of covering
              it with fragrance. See <Link href={`${productsUrl}#odour`}>exactly how we remove pet urine</Link> or our{" "}
              <Link href="/services/pet-stain-odour-removal/">pet stain and odour removal</Link> service.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="areas">
            <h2 id="areas">Eco-friendly cleaning across the GTA</h2>
            <p className={styles.lead}>We bring our eco line to homes in {cityList}. Choose your city:</p>
            <ul className={styles.cityList}>
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/location/${location.slug}/`}>Eco-friendly cleaning in {location.name}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq">Questions</h2>
            <FaqAccordion items={salesFaqs.map((item) => ({ question: item.q, answer: item.a }))} groupName="eco-faq" />
            <p className={styles.note}>
              More questions about the products themselves? See <Link href={`${productsUrl}#faq`}>the products we use</Link>.
            </p>
          </section>

          <section className={styles.cta} aria-labelledby="cta">
            <h2 id="cta">Ready for a safer clean?</h2>
            <p>Send us a photo and we will tell you honestly what we can do and what it will cost. No pressure, ever.</p>
            <div className={styles.ctaLinks}>
              <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
              <Link className={styles.secondary} href="/quote/">Get a free quote</Link>
              <Link className={styles.secondary} href={productsUrl}>Our products</Link>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />

      {[pageSchema, serviceSchema, breadcrumbSchema, faqSchema].map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}
    </>
  );
}
