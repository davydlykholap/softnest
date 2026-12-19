import FaqAccordion from "@/components/FaqAccordion";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { organizationId, siteConfig } from "@/lib/site";
import { jsonLd } from "@/seo/structuredData";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  certifications, ecoPageUrl, ecoProducts, ecoUrl, fabricGroups, productFaqs,
  productsPageUrl, productsUrl, stainGroups,
} from "../content";
import styles from "../products-page.module.css";

const title = "Eco-Friendly Cleaning Products We Use: CRI & ECOLOGO | SoftNest";
const description =
  "The plant-based, oxygen and certified professional products we clean carpets, sofas and upholstery with, how each one works, and how we remove pet urine.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: productsUrl },
  openGraph: { title, description, url: productsUrl, type: "website" },
};

export default function OurProductsPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${productsPageUrl}#webpage`,
    url: productsPageUrl,
    name: "The eco-friendly and certified cleaning products we use",
    description,
    inLanguage: "en-CA",
    about: { "@id": organizationId },
    isPartOf: { "@id": `${ecoPageUrl}#webpage` },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Eco Cleaning", item: ecoPageUrl },
      { "@type": "ListItem", position: 3, name: "Our products", item: productsPageUrl },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: productFaqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <div className="new-hero-root service-header">
        <SiteHeader />
      </div>

      <main className={styles.page}>
        <article className={styles.shell}>
          <header className={styles.introduction}>
            <p className={styles.back}><Link href={ecoUrl}>← Eco Cleaning</Link></p>
            <p className={styles.eyebrow}>Our products</p>
            <h1>
              Eco-friendly and certified <span>products</span> we clean carpets and sofas with
            </h1>
            <p>
              Want to know exactly what we bring into your home? Here is all of it: our eco-friendly line first, then
              the certified professional products we use when a job needs more, which fabric gets which product, and
              how we remove stains and pet urine.
            </p>
            <nav className={styles.jump} aria-label="On this page">
              <a href="#eco">Eco-friendly line</a>
              <a href="#certified">Certifications</a>
              <a href="#by-fabric">By fabric</a>
              <a href="#stains">Stains and whitening</a>
              <a href="#odour">Pet urine</a>
              <a href="#how-we-use">How we use them</a>
              <a href="#faq">Questions</a>
            </nav>
          </header>

          <section className={styles.section} aria-labelledby="eco">
            <h2 id="eco">Our eco-friendly cleaning products</h2>
            <div className={styles.priceNote}>
              <strong>Eco-friendly at the same price</strong>
              <span>
                Carpets and synthetic sofas cost the same as with our regular cleaning. Wool and other natural fabrics
                usually cost only about $10 to $20 more on an average sofa, and we always tell you first. See our{" "}
                <Link href="/pricing/">prices</Link>.
              </span>
            </div>
            <p className={styles.lead}>
              Our eco line is three products: a plant-based cleaner for carpets, rugs and upholstery, a certified
              oxygen stain remover, and an oxygen booster that brightens without chlorine. Here is what makes each of
              them safe, and why they still clean well.
            </p>
            <div className={styles.productGrid}>
              {ecoProducts.map((product) => (
                <section key={product.name} className={styles.product} aria-label={product.name}>
                  <span className={styles.tag}>{product.tag}</span>
                  <h3>{product.name}</h3>
                  <ul>
                    {product.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {product.tech ? (
                    <details className={styles.details}>
                      <summary>Technical details</summary>
                      <ul>
                        {product.tech.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </section>
              ))}
            </div>
            <p className={styles.note}>
              Curious how well eco-friendly products really clean? See the result on a{" "}
              <Link href="/blog/do-eco-friendly-products-clean-a-rug-grey-synthetic-rug-mississauga/">grey rug in Mississauga</Link>, and on a{" "}
              <Link href="/blog/eco-friendly-sofa-cleaning-yellow-stains-strong-chemicals-stoney-creek/">sofa in Stoney Creek damaged by strong chemicals</Link>,
              where our eco-friendly products cleaned most of the fabric and oxygen finished the yellow stains.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="certified">
            <h2 id="certified">When a job needs stronger products, we still choose them carefully</h2>
            <p className={styles.lead}>
              Not every problem has an eco-friendly answer. Old pet urine, heavy stains and yellowing sometimes need
              stronger chemistry. Even then, we use only professional products, never household chemistry from a
              store shelf. Our key products hold independent certifications, and every one comes with an
              official Safety Data Sheet.
            </p>
            <div className={styles.certGrid}>
              {certifications.map((item) => (
                <div key={item.title} className={styles.cert}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <div className={styles.certImages}>
              <figure>
                <Image src="/images/eco/cri-seal-certificate-benefect-impact.jpg" alt="Carpet and Rug Institute Seal of Approval certificate SOA100788 for Benefect Botanical Impact Cleaner, valid to June 30, 2027" width={1200} height={927} sizes="(max-width: 860px) 90vw, 420px" />
                <figcaption>CRI Seal of Approval for our plant-based cleaner. <a href="https://carpet-rug.org/soa-solutions/e9c50298-506f-ed11-9562-0022482a49ac/" target="_blank" rel="noopener">Check it →</a></figcaption>
              </figure>
              <figure>
                <Image src="/images/eco/ecologo-certificate-safeblend-oxy-blend-spray-away.jpg" alt="UL ECOLOGO certificate 417341-4270 for Safeblend Oxy Blend Spray Away, valid to July 2, 2027" width={900} height={1165} sizes="(max-width: 860px) 90vw, 300px" />
                <figcaption>ECOLOGO certificate for our oxygen stain remover. <a href="https://www.safeblend.com/en/products/safeblend-oxy-blend-spray-away/" target="_blank" rel="noopener">Check it →</a></figcaption>
              </figure>
            </div>
            <p className={styles.note}>These certifications belong to the products we use, not to SoftNest as a company.</p>
          </section>

          <section className={styles.section} aria-labelledby="by-fabric">
            <h2 id="by-fabric">The right product for every fabric</h2>
            <p className={styles.lead}>
              A product that is perfect for a nylon carpet can damage a wool rug or a linen sofa. That is why we match
              the chemistry to the fibre before we start, instead of using one cleaner for everything.
            </p>
            <div className={styles.purposeList}>
              {fabricGroups.map((group) => (
                <section key={group.title} className={styles.purpose} aria-label={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.lead}</p>
                  <details className={styles.details}>
                    <summary>The products we use</summary>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                </section>
              ))}
            </div>
            <p className={styles.note}>
              Learn more about our <Link href="/services/carpet-area-rug-cleaning/">carpet and area rug cleaning</Link>,{" "}
              <Link href="/services/sofa-cleaning/">sofa cleaning</Link> and{" "}
              <Link href="/services/upholstery-cleaning/">upholstery cleaning</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="stains">
            <h2 id="stains">Stain removal, whitening and colour correction</h2>
            <p className={styles.lead}>
              Because the right product is already in our van, most problems are solved on the first visit, even
              yellowing, delicate natural fibres and damage left by the wrong cleaner.
            </p>
            <div className={styles.solverGrid}>
              {stainGroups.map((item) => (
                <div key={item.title} className={styles.solver}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <p className={styles.note}>
              Read how we <Link href="/blog/sofa-turned-yellow-after-storage-or-strong-cleaner-milton/">saved a yellowed sofa in Milton</Link>{" "}
              and how <Link href="/blog/how-sofa-whitening-works-three-treatments-light-fabric/">sofa whitening works</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="odour">
            <h2 id="odour">Pet urine and odour: what we use</h2>
            <p className={styles.lead}>
              Urine treatment is not part of our eco line. We find every spot with a UV light, then use a professional
              biological treatment: live bacteria and enzymes that break the urine down at the source. We flush it
              out, and a gently acidic rinse and an odour neutralizer finish the job, instead of covering the smell
              with fragrance.
            </p>
            <p className={styles.note}>
              The full step-by-step process is on our <Link href="/services/pet-stain-odour-removal/">pet stain and odour removal</Link> page.
              See also <Link href="/blog/how-urine-odour-treatment-works-on-a-sofa-milton/">how urine odour treatment works on a sofa</Link> and
              watch us <Link href="/our-work/projects/urine-odour-treatment-sofa-milton/">find urine with a UV light in Milton</Link>.
            </p>
            <div className={styles.ctaBand}>
              <p>Pet accident? Text us a photo, and we will tell you honestly what one visit can do.</p>
              <div>
                <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
                <Link className={styles.outline} href="/quote/">Get a free quote</Link>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="how-we-use">
            <h2 id="how-we-use">How we use our products</h2>
            <p className={styles.lead}>Good products are only half of the result. The other half is how they are used:</p>
            <ol className={styles.steps}>
              <li><strong>Check the fabric.</strong> We read the cleaning code on the tag and look at the fibre, the colour and its condition.</li>
              <li><strong>Test first.</strong> A hidden spot shows how the fabric and its dyes react before we treat the whole piece.</li>
              <li><strong>Measure, never guess.</strong> Every product is mixed exactly as its maker says, at the right strength for the fibre.</li>
              <li><strong>Rinse.</strong> We finish with a rinse, so no cleaning product stays behind to attract dirt or turn the fabric yellow.</li>
              <li><strong>Extract and dry.</strong> Professional extraction pulls the water out, and our air movers help the fabric dry faster.</li>
            </ol>
            <p className={styles.note}>
              Why the last steps matter so much: <Link href="/blog/diy-couch-cleaning-sticky-residue/">DIY couch cleaning and sticky residue</Link> and{" "}
              <Link href="/blog/what-cleaning-solution-can-i-use-on-my-couch/">what cleaning solution you can use on your couch</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="protect">
            <h2 id="protect">Fabric and carpet protection</h2>
            <p className={styles.lead}>
              Once the clean is done, we can protect it. For upholstery we use a solvent-free protector with a
              dye-locking ingredient that binds loose dyes and helps stop colours from bleeding, and for carpets a
              separate protective treatment. Both dry quickly.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="bulk">
            <h2 id="bulk">Professional quality at fair prices</h2>
            <p className={styles.lead}>
              Professional products cost more than household ones, but we keep our prices fair. We buy our main
              products, such as our enzyme pre-treatment, in large 36 lb pails instead of small jars. That costs us
              less, and we pass the saving on to you in our <Link href="/pricing/">prices</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq">Questions about our products</h2>
            <FaqAccordion items={productFaqs.map((item) => ({ question: item.q, answer: item.a }))} groupName="our-products-faq" />
          </section>

          <section className={styles.cta} aria-labelledby="cta">
            <h2 id="cta">Not sure what your fabric needs?</h2>
            <p>Send us a photo and we will tell you honestly which products we would use and what to expect. No pressure, ever.</p>
            <div className={styles.ctaLinks}>
              <Link className={styles.primary} href="/quote/">Get a free quote</Link>
              <a className={styles.secondary} href={siteConfig.smsHref}>Text us</a>
              <Link className={styles.secondary} href={ecoUrl}>Eco Cleaning</Link>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />

      {[pageSchema, breadcrumbSchema, faqSchema].map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}
    </>
  );
}
