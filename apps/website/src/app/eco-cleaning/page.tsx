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
import { indexableVideos, videoSchema } from "@/seo/work";
import type { Metadata } from "next";
import Link from "next/link";
import { cityList, ecoPageUrl, ecoUrl, productsUrl, salesFaqs, workGroups } from "./content";
import styles from "./products-page.module.css";

const heroSlug = "sofa-yellow-stains-from-strong-chemicals-eco-and-oxygen-cleaning-stoney-creek";
const heroProject = getWorkProjects().find((project) => project.slug === heroSlug);
const heroVideo = heroProject?.media.find((item) => item.type === "video" && item.video);
const oxygenSlug = "yellowed-sofa-after-storage-and-diy-cleaner-colour-restoration-milton";
const oxygenProject = getWorkProjects().find((project) => project.slug === oxygenSlug);
const oxygenVideo = oxygenProject?.media.find((item) => item.type === "video" && item.video);
const heroImageAlt = "Light grey sofa cushion in Stoney Creek, Hamilton, clean and even after our eco-friendly and oxygen cleaning";
// Social previews want a wide image, so the Sanity CDN crops the portrait photo to 1200 x 630.
const socialImage = heroProject?.image.startsWith("https://cdn.sanity.io/")
  ? `${heroProject.image.split("?")[0]}?w=1200&h=630&fit=crop&auto=format`
  : siteConfig.heroImage;
const title = "Plant-Based Eco Carpet & Sofa Cleaning Toronto & GTA | SoftNest";
const beforeAfterImage = "/images/eco/stoney-creek-sofa-cushion-before-after.webp";
// Real lengths of the two job videos, for VideoObject.duration.
const videoDurations: Record<string, string> = { "stoney-creek": "PT13S", milton: "PT12S" };
const description =
  "Plant-based, fragrance-free carpet, sofa and upholstery cleaning in Toronto and the GTA. Oxygen instead of chlorine. Same price for carpets and synthetics.";
const certificateImage = "/images/eco/cri-seal-certificate-benefect-impact.jpg";
const ecologoImage = "/images/eco/ecologo-certificate-safeblend-oxy-blend-spray-away.jpg";
const ecologoMakerUrl = "https://www.safeblend.com/en/products/safeblend-oxy-blend-spray-away/";
const criRegistryUrl = "https://carpet-rug.org/soa-solutions/e9c50298-506f-ed11-9562-0022482a49ac/";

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
    audience: { "@type": "Audience", audienceType: "Households with children or pets" },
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
  const videoSchemas = [heroProject, oxygenProject].flatMap((project) =>
    project ? indexableVideos(project).map((video) => {
      const key = Object.keys(videoDurations).find((name) => project.slug.includes(name));
      return { "@context": "https://schema.org", ...videoSchema(video), ...(key ? { duration: videoDurations[key] } : {}) };
    }) : [],
  );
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
              <p className={styles.eyebrow}>Eco cleaning · Plant-based &amp; oxygen</p>
              <h1>
                <span>Eco-friendly</span> carpet and sofa cleaning in Toronto &amp; the GTA, for homes with kids and pets
              </h1>
              <p>
                We clean carpets, couches and upholstery with plant-based and oxygen products, so you get a deep
                clean with almost no smell left behind. Carpets and synthetic sofas cost the same as regular cleaning.
              </p>
              <ul className={styles.ticks}>
                <li>Plant-based cleaner, free of added fragrance and dyes.</li>
                <li>Oxygen instead of chlorine bleach and harsh chemicals.</li>
                <li>Professional products, the key ones independently certified (CRI, ECOLOGO).</li>
              </ul>
              <div className={styles.heroReview}>
                <p className={styles.stars}>
                  <span aria-hidden="true">★★★★★</span> 5.0 on Google ·{" "}
                  <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer">Read our Google reviews</a>
                </p>
                <blockquote>
                  &ldquo;He managed to completely remove stains in our fabric couch that had been there for years.&rdquo;
                  <cite>Kiko44, Google review</cite>
                </blockquote>
              </div>
              <div className={styles.heroActions}>
                <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
                <Link className={styles.outline} href="/quote/">Get a free quote</Link>
                <small>
                  We usually reply within minutes and tell you honestly what to expect. <Link href={productsUrl}>See the products we use →</Link>
                </small>
              </div>
            </div>
            {heroProject ? (
              <figure className={styles.heroPhoto}>
                <Link href={`/our-work/projects/${heroProject.slug}/`}>
                  <span className={styles.beforeAfter}>
                    <Image src={beforeAfterImage} alt="The same light grey sofa cushion in Stoney Creek, Hamilton: yellow chemical stains before, clean and even after our plant-based and oxygen cleaning" width={1080} height={720} priority sizes="(max-width: 860px) 92vw, 460px" />
                    <em>Before</em>
                    <em>After</em>
                  </span>
                </Link>
                <figcaption>A real sofa cushion in Stoney Creek, before and after our plant-based cleaner and oxygen. Frames from our job video.</figcaption>
              </figure>
            ) : null}
          </header>

          <nav className={styles.themeNav} aria-label="Why our cleaning is gentler">
            <a href="#plant-based"><span>1</span>Plant-based cleaners</a>
            <a href="#oxygen"><span>2</span>Oxygen, not harsh chemicals</a>
            <a href="#certified"><span>3</span>Certified where it counts</a>
          </nav>

          <section className={styles.section} aria-labelledby="plant-based">
            <p className={styles.themeNumber}>1 · Eco-friendly</p>
            <h2 id="plant-based">Plant-based, fragrance-free, and it really cleans</h2>
            <p className={styles.lead}>
              Our main cleaner for carpets, rugs and sofas is plant-based. It lifts the dirt with almost no smell.
            </p>
            <ul className={styles.benefits}>
              <li><strong>It really cleans.</strong> It passed an independent lab test, the CRI Seal of Approval, for cleaning power and for leaving no sticky, dirt-attracting residue.</li>
              <li><strong>No added fragrance or dye.</strong> Fragrance-free products are often advised for people with asthma or sensitive noses.</li>
              <li><strong>No VOCs in the formula,</strong> according to its maker, so there is no strong &ldquo;chemical smell&rdquo; after we leave.</li>
              <li><strong>Chosen for homes with kids and pets.</strong> Its maker describes it as safe around children, pets and people sensitive to chemicals, and as readily biodegradable with no phosphates.</li>
            </ul>
            <figure className={styles.certificate}>
              <a href={certificateImage} target="_blank" rel="noopener">
                <Image
                  src={certificateImage}
                  alt="Carpet and Rug Institute Seal of Approval certificate SOA100788 for Benefect Botanical Impact Cleaner, valid from June 24, 2026 to June 30, 2027"
                  width={1200}
                  height={927}
                  sizes="(max-width: 860px) 90vw, 460px"
                />
              </a>
              <figcaption>
                <strong>See it for yourself</strong>
                <span>Benefect Botanical Impact Cleaner holds the Carpet and Rug Institute Seal of Approval for cleaning power.</span>
                <a href={criRegistryUrl} target="_blank" rel="noopener">Check it on the CRI&rsquo;s official registry →</a>
                <small>Certificate SOA100788, valid to June 30, 2027. Checked December 2026.</small>
              </figcaption>
            </figure>
            <p className={styles.note}>
              See it on a <Link href="/blog/do-eco-friendly-products-clean-a-rug-grey-synthetic-rug-mississauga/">grey rug in Mississauga</Link>, cleaned with our eco-friendly products only.
            </p>
          </section>

          {heroProject && heroVideo?.type === "video" ? (
            <section className={styles.section} aria-labelledby="result">
              <div className={styles.story}>
                <WorkVideo item={heroVideo} showTitle={false} />
                <div>
                  <h2 id="result">A real sofa, a real result</h2>
                  <p>
                    This sofa in Stoney Creek had yellow stains from strong DIY chemicals that looked permanent. Our
                    plant-based cleaner cleaned most of it, and oxygen finished the yellowing.
                  </p>
                  <p>
                    <Link href="/blog/eco-friendly-sofa-cleaning-yellow-stains-strong-chemicals-stoney-creek/">Read the whole story →</Link>
                  </p>
                </div>
              </div>
            </section>
          ) : null}

          <section className={styles.section} aria-labelledby="oxygen">
            <p className={styles.themeNumber}>2 · Oxygen</p>
            <h2 id="oxygen">Oxygen cleaning instead of harsh chemicals</h2>
            <p className={styles.lead}>
              For stains, dull fabric and yellowing, we use oxygen, the same idea as the hydrogen peroxide in your
              first-aid kit. It does the hard work, and then it breaks down.
            </p>
            <ul className={styles.benefits}>
              <li><strong>No chlorine bleach, ever.</strong> No bleach fumes on your furniture, and we always test a hidden spot first.</li>
              <li><strong>Breaks down after use.</strong> The stain remover becomes water and oxygen. The booster leaves a little soda ash, and we rinse it out.</li>
              <li><strong>A certified stain remover.</strong> Our oxygen stain remover is ECOLOGO certified and made in Canada.</li>
              <li><strong>Brings tired fabric back.</strong> Our oxygen booster brightens grey traffic lanes and lifts yellowing and browning.</li>
              <li><strong>Treats smells at the source.</strong> Oxygen breaks down many odour sources instead of masking them with perfume.</li>
            </ul>
            <figure className={styles.certificate}>
              <a href={ecologoImage} target="_blank" rel="noopener">
                <Image
                  src={ecologoImage}
                  alt="UL ECOLOGO certificate of compliance 417341-4270 for Safeblend Oxy Blend Spray Away, UL 2700, valid to July 2, 2027"
                  width={900}
                  height={1165}
                  sizes="(max-width: 860px) 90vw, 300px"
                />
              </a>
              <figcaption>
                <strong>See it for yourself</strong>
                <span>Our oxygen stain remover, Safeblend Oxy-Blend Spray Away, is ECOLOGO certified (UL 2700).</span>
                <a href={ecologoMakerUrl} target="_blank" rel="noopener">See the product and its certificate on the maker&rsquo;s site →</a>
                <small>Certificate 417341-4270, valid to July 2, 2027. Checked December 2026.</small>
              </figcaption>
            </figure>
            {oxygenProject && oxygenVideo?.type === "video" ? (
              <div className={styles.story}>
                <WorkVideo item={oxygenVideo} showTitle={false} />
                <div>
                  <h3>Yellowing gone, on video</h3>
                  <p>
                    This light sofa in Milton turned yellow in storage, and a strong DIY cleaner made it worse. A mild
                    acidic corrector and our oxygen booster lifted the yellowing and brought the colour back.
                  </p>
                  <p>
                    <Link href={`/our-work/projects/${oxygenProject.slug}/`}>See the project →</Link>{" "}
                    <Link href="/blog/sofa-turned-yellow-after-storage-or-strong-cleaner-milton/">Read the story →</Link>
                  </p>
                </div>
              </div>
            ) : null}
            <div className={styles.inlineCta}>
              <strong>Yellowing or old stains on your sofa or carpet?</strong>
              <span>Text us a photo and we will tell you honestly what oxygen cleaning can do.</span>
              <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
              <a className={styles.outline} href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
            <h3 className={styles.subhead}>How oxygen cleaning works</h3>
            <ol className={styles.howSteps}>
              <li>
                <strong>Mixed fresh</strong>
                <span>We mix the oxygen booster at your home, because it is strongest right after mixing.</span>
              </li>
              <li>
                <strong>Oxygen lifts the stain</strong>
                <span>Tiny oxygen bubbles loosen stains and the yellow tint from the fibres.</span>
              </li>
              <li>
                <strong>Rinsed and extracted</strong>
                <span>We rinse and extract, so very little is left in the fabric.</span>
              </li>
            </ol>
            <p className={styles.note}>
              Oxygen is colour-safe on most fabrics, but a few delicate fibres such as some wool, silk and natural dyes
              can react, so we always check the fibre and test a hidden spot first.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="certified">
            <p className={styles.themeNumber}>3 · Certified</p>
            <h2 id="certified">Professional products, certified where it counts</h2>
            <p className={styles.lead}>
              We never use store-shelf cleaners. Every product we bring comes from a trusted professional maker, and
              our key products carry independent certifications you can check yourself.
            </p>
            <div className={styles.certMeaning}>
              <div>
                <strong>CRI Seal of Approval</strong>
                <span>Our plant-based cleaner is lab-tested for cleaning power and low re-soiling, with no sticky residue.</span>
                <a href={criRegistryUrl} target="_blank" rel="noopener">Check it →</a>
              </div>
              <div>
                <strong>ECOLOGO certified</strong>
                <span>Our oxygen stain remover meets an independent environmental standard that restricts ingredients linked to cancer and other serious health effects.</span>
                <a href={ecologoMakerUrl} target="_blank" rel="noopener">Check it →</a>
              </div>
              <div><strong>WoolSafe approved</strong><span>Our fine-fabric pre-treatment is tested and approved to WoolSafe&rsquo;s standard for wool.</span></div>
              <div><strong>Safety Data Sheet for every product</strong><span>Every product meets Canada&rsquo;s WHMIS rules and has an official safety sheet. Ask, and we will send it to you.</span></div>
            </div>
            <p className={styles.note}>These certifications belong to the products we use, not to SoftNest as a company.</p>
            <ul className={styles.benefits}>
              <li><strong>The right product for each job.</strong> We carry about 30 products, so we match the cleaner to your fabric and your stain instead of using one strong formula for everything.</li>
              <li><strong>Soft, clean fibres.</strong> A gentle acidic rinse removes leftover detergent and leaves the fabric soft for little hands and paws.</li>
              <li><strong>No guesswork mixing.</strong> We use measured amounts of products made to work together. Health Canada warns that mixing household cleaners can release harmful gases.</li>
            </ul>
            <Link className={styles.productsCard} href={productsUrl}>
              <strong>Want to know exactly what we clean with?</strong>
              <span>Every product, its certifications and safety data, which fabric gets which product, and how we remove pet urine.</span>
              <em>See the products we use →</em>
            </Link>
          </section>

          <section className={styles.section} aria-labelledby="how-it-works">
            <h2 id="how-it-works">How to book</h2>
            <ol className={styles.howSteps}>
              <li>
                <strong>Text us a photo</strong>
                <span>Send a photo of your sofa, carpet or rug, and tell us you want the eco option. We usually reply within minutes.</span>
              </li>
              <li>
                <strong>Get your price</strong>
                <span>
                  Carpets and synthetic sofas cost the same as regular cleaning. Wool and other natural fabrics usually
                  cost only about $10 to $20 more on an average sofa. You know the price before we start.{" "}
                  <Link href="/pricing/">See our prices →</Link>
                </span>
              </li>
              <li>
                <strong>We clean, rinse and dry</strong>
                <span>Andrey, Michael or David cleans with our eco products and rinses well. Carpets are dry the same day, usually in about 3 to 4 hours. We leave our air movers running for an extra 15 to 20 minutes before we go to speed it up.</span>
              </li>
            </ol>
            <div className={styles.ctaBand}>
              <p>Same price, gentler products. Text us a photo and get your price today.</p>
              <div>
                <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
                <Link className={styles.outline} href="/quote/">Get a free quote</Link>
              </div>
            </div>
            <p className={styles.note}>Kids or pets at home? Keep them off until it is dry, and we will tell you when.</p>
          </section>

          <div className={styles.reviews}>
            <LocationReviews />
          </div>

          {projectGroups.length > 0 ? (
            <section className={styles.section} aria-labelledby="eco-work">
              <h2 id="eco-work">More of our work</h2>
              <p className={styles.lead}>Real jobs from homes across the GTA, many of them on video.</p>
              <div className={styles.workGrid}>
                {projectGroups.map((group) => {
                  const project = group.projects[0];
                  return (
                    <Link key={project.slug} href={`/our-work/projects/${project.slug}/`} className={styles.workCard}>
                      <span className={styles.workImage}>
                        <Image src={project.image} alt={project.title} fill sizes="(max-width: 760px) 100vw, 30vw" />
                      </span>
                      <em>{group.title}</em>
                      <strong>{project.title}</strong>
                      <span>{project.note}</span>
                    </Link>
                  );
                })}
              </div>
              <p><Link className={styles.outline} href="/our-work/">See all our work →</Link></p>
              <p className={styles.note}>
                Read more: <Link href="/blog/do-eco-friendly-products-clean-a-rug-grey-synthetic-rug-mississauga/">do eco-friendly products really clean a rug?</Link>,{" "}
                <Link href="/blog/how-to-remove-pet-urine-smell-from-couch/">how to remove pet urine smell from a couch</Link>,{" "}
                <Link href="/blog/uv-light-hidden-stains-linen-sofa-etobicoke/">what a UV light shows on a sofa</Link>{" "}
                and <Link href="/blog/milky-foam-from-sofa-diy-cleaning-residue-hamilton/">milky foam from a sofa after DIY cleaning</Link>. Or browse <Link href="/our-work/">all our work</Link>.
              </p>
            </section>
          ) : null}

          <section className={styles.section} aria-labelledby="pets">
            <h2 id="pets">Homes with pets: urine and odour removal</h2>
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
            <h2 id="faq">Eco-friendly cleaning questions</h2>
            <FaqAccordion items={salesFaqs.map((item) => ({ question: item.q, answer: item.a }))} groupName="eco-faq" />
            <p className={styles.note}>
              More questions about the products themselves? See <Link href={`${productsUrl}#faq`}>the products we use</Link>.
            </p>
          </section>

          <section className={styles.cta} aria-labelledby="cta">
            <h2 id="cta">Ready to book your eco clean?</h2>
            <p>Send us a photo and we will tell you honestly what we can do and what it will cost. No pressure, ever.</p>
            <div className={styles.ctaLinks}>
              <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
              <Link className={styles.secondary} href="/quote/">Get a free quote</Link>
              <Link className={styles.secondary} href={productsUrl}>Our products</Link>
            </div>
          </section>
        </article>
      </main>

      <nav className={styles.mobileBar} aria-label="Contact us">
        <a href={siteConfig.smsHref}>Text a photo</a>
        <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <Link href="/quote/">Free quote</Link>
      </nav>

      <SiteFooter />

      {[pageSchema, serviceSchema, breadcrumbSchema, faqSchema, ...videoSchemas].map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}
    </>
  );
}
