import FaqAccordion from "@/components/FaqAccordion";
import LocationReviews from "@/components/locations/LocationReviews";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { locations } from "@/content/locations";
import { getWorkProjects } from "@/content/work";
import Image from "next/image";
import { absoluteUrl, organizationId, organizationProvider, siteConfig } from "@/lib/site";
import { jsonLd } from "@/seo/structuredData";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./products-page.module.css";

// The products we carry, described from the makers' data sheets, safety data sheets and the certification
// registries (CRI Seal of Approval, ECOLOGO, WoolSafe). Product and brand names stay off the page on purpose.
const pageUrl = `${siteConfig.url}/eco-cleaning/`;
const workGroups: { title: string; lead?: string; items: { slug: string; note: string }[] }[] = [
  {
    title: "Eco-friendly cleaning",
    items: [
      { slug: "grey-synthetic-rug-cleaning-mississauga", note: "Cleaned with our eco-friendly products only." },
      { slug: "sofa-yellow-stains-from-strong-chemicals-eco-and-oxygen-cleaning-stoney-creek", note: "Eco-friendly products cleaned most of the sofa, and oxygen removed yellow stains left by strong chemicals." },
    ],
  },
  {
    title: "Oxygen cleaning, whitening and yellowing",
    items: [
      { slug: "light-sofa-whitening-cleaning-mississauga", note: "Whitened with oxygen, no chlorine bleach." },
      { slug: "yellowed-sofa-after-storage-and-diy-cleaner-colour-restoration-milton", note: "Yellowing reversed with an acidic corrector and our oxygen booster." },
      { slug: "outdoor-sofa-cushions-unknown-stains-cleaning-milton", note: "Mystery stains lifted with our oxygen booster." },
    ],
  },
  {
    title: "Rinsing out chemical residue",
    lead: "When a sofa has been cleaned again and again with household products, the fabric keeps that chemistry inside. We rinse it out and finish with our acidic rinse, which neutralizes the alkaline residue and carries away the leftover detergent.",
    items: [
      { slug: "two-sofas-chemical-residue-removed-brampton", note: "They looked clean, but were full of chemical residue." },
      { slug: "sofa-cleaning-after-diy-products-hamilton", note: "Years of home products: the water came out milky white." },
      { slug: "tufted-dining-chair-cleaning-residue-mississauga", note: "Buildup from a DIY attempt rinsed out of tufted chairs." },
    ],
  },
  {
    title: "Pet urine and odour",
    items: [
      { slug: "urine-odour-treatment-sofa-milton", note: "Urine found with a UV light and treated at the source." },
      { slug: "white-sofa-dog-odour-pet-hair-deep-cleaning-milton", note: "Dog odour removed from a white sofa." },
      { slug: "linen-sofa-uv-stain-inspection-etobicoke", note: "A UV light reveals hidden marks on a linen sofa." },
    ],
  },
];
const heroSlug = "sofa-yellow-stains-from-strong-chemicals-eco-and-oxygen-cleaning-stoney-creek";
const heroProject = getWorkProjects().find((project) => project.slug === heroSlug);
const heroImageAlt = "Light grey sofa cushion in Stoney Creek, Hamilton, clean and even after our eco-friendly and oxygen cleaning";
// Social previews want a wide image, so the Sanity CDN crops the portrait photo to 1200 x 630.
const socialImage = heroProject?.image.startsWith("https://cdn.sanity.io/")
  ? `${heroProject.image.split("?")[0]}?w=1200&h=630&fit=crop&auto=format`
  : siteConfig.heroImage;
const cityNames = locations.map((location) => location.name);
const cityList = cityNames.length > 1 ? `${cityNames.slice(0, -1).join(", ")} and ${cityNames.at(-1)}` : cityNames.join("");
const title = "Eco-Friendly Carpet & Upholstery Cleaning, GTA | SoftNest";
const description =
  "Eco-friendly carpet, sofa and upholstery cleaning in the GTA at the same price as regular cleaning. See the certified, plant-based and oxygen products we use.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/eco-cleaning/" },
  openGraph: {
    title: "Eco-Friendly Carpet, Sofa & Upholstery Cleaning in the GTA | SoftNest",
    description,
    url: "/eco-cleaning/",
    type: "website",
    images: [{ url: socialImage, alt: heroImageAlt }],
  },
};

type Product = { name: string; tag: string; points: string[]; tech?: string[] };
type Group = { title: string; lead: string; items: string[] };

const ecoProducts: Product[] = [
  {
    name: "Plant-based carpet and fabric cleaner",
    tag: "Eco · carpets, rugs and fabric",
    points: [
      "Made from plant-based ingredients and readily biodegradable, by a Canadian company in Ontario.",
      "It holds the Seal of Approval of the Carpet and Rug Institute (CRI), which tested it on mustard, ketchup, hot coffee, grape juice, permanent marker, chocolate syrup and dirty motor oil.",
      "No added fragrance, dyes or optical brighteners, and none of the harsh additives that eco labels warn about. It does not burn and has almost no smell.",
      "Its maker describes it as safe around children, pets and people sensitive to chemicals.",
      "It is mild enough for both synthetic and natural fibres, and it freshens the fabric as it cleans.",
    ],
    tech: [
      "Its maker states that, because of the CRI approval, it will not void the warranties of the major carpet manufacturers.",
      "Free of VOCs, EDTA, NTA, optical brighteners, fragrances, dyes, phosphates and alkyl/nonyl phenols. No flash point.",
      "pH 9.6 to 9.8, lower than most carpet cleaners.",
    ],
  },
  {
    name: "ECOLOGO-certified oxygen stain remover",
    tag: "Eco · stains",
    points: [
      "Certified ECOLOGO, an independent environmental standard for cleaning products, and made in Canada.",
      "It cleans with oxygen (hydrogen peroxide) instead of chlorine, and simply breaks down into water and oxygen.",
      "Biodegradable, with a natural tangerine oil scent.",
      "Removing stains the eco-friendly way is the hardest part of green cleaning. This is how we do it, and it brightens and freshens the carpet at the same time.",
    ],
    tech: [
      "Certified under UL 2759, the ECOLOGO standard for cleaning products run by UL.",
      "Its maker states it is accepted for use in Canadian food processing plants.",
    ],
  },
  {
    name: "Oxygen cleaning booster",
    tag: "Almost eco · brightening",
    points: [
      "Not certified eco, but chlorine-free and used in very small amounts, so very little goes into your home or down the drain.",
      "A powder that releases active oxygen the moment it meets water, so it brightens without chlorine bleach.",
      "It brightens grey traffic lanes, brings colour back to tired upholstery, freshens olefin (polypropylene) carpets and rug fringes, and helps correct browning and water marks.",
      "It stays a dry powder until we mix it on site, so it is always at full strength.",
    ],
    tech: [
      "Gentle alkaline cleaners with colour-safe oxygen bleach and an oxygen accelerator.",
      "Used at a quarter to half an ounce per gallon of water.",
    ],
  },
];

const certifications = [
  {
    title: "Every product we use",
    text: "Every product comes from an established professional manufacturer and is bought from professional cleaning suppliers, never from a store shelf. Each one meets WHMIS, Canada's safety standard for workplace products, and comes with an official Safety Data Sheet, so we always know exactly how to dilute it and how to use it safely.",
  },
  {
    title: "CRI Seal of Approval",
    text: "Our plant-based carpet and fabric cleaner carries the Seal of Approval of the Carpet and Rug Institute. To earn it, an independent lab checked how well it cleans, that it does not make carpet get dirty faster, its pH, that it has no optical brighteners and that it keeps the carpet's colour.",
  },
  {
    title: "ECOLOGO (UL 2759)",
    text: "Our oxygen stain remover is ECOLOGO certified. ECOLOGO is an independent environmental standard for cleaning products run by UL, and this Canadian maker certifies its entire range.",
  },
  {
    title: "WoolSafe and fibre approvals",
    text: "For delicate upholstery we use a fine-fabric prespray approved by WoolSafe, the international wool-safety organisation, and by a major textile manufacturer. Our gentle solvent prespray also meets its maker's standard for wool-safe balance.",
  },
];

const fabricGroups: Group[] = [
  {
    title: "Synthetic carpets and rugs",
    lead: "Nylon, polyester and olefin are tough fibres, so here we can choose real cleaning power and finish with a clean rinse.",
    items: [
      "Our main pre-treatment is a powder with three helpers: an enzyme that digests food and body soil, a natural citrus solvent (d-limonene) that cuts grease, and a gentle, mild soap. It is biodegradable and safe for septic systems.",
      "For the busiest, greyest paths in hallways and family rooms, we add a dedicated traffic-lane cleaner.",
      "For food, drinks and other organic soil, we use an enzyme pre-treatment.",
      "And if you prefer eco-friendly cleaning, our plant-based, CRI-approved cleaner does the job at the same price.",
    ],
  },
  {
    title: "Sofas and synthetic upholstery",
    lead: "Upholstery needs less water and gentler chemistry than carpet, and we always read the cleaning code on the tag before we start.",
    items: [
      "A dedicated upholstery pre-treatment lifts everyday soil and the body oils that collect on arms and headrests.",
      "When the fabric suits it, our plant-based, CRI-approved cleaner from the eco line works here too, at the same price.",
      "On dull, tired fabric, our oxygen booster brings the colour back.",
    ],
  },
  {
    title: "Delicate and natural fabrics: wool, cotton, linen, viscose",
    lead: "Natural fibres do not like high pH or too much water. They get a clean that is close to neutral, as little moisture as possible and an acidic finish.",
    items: [
      "A WoolSafe-approved fine-fabric pre-treatment for delicate upholstery and wool.",
      "A gentle pre-treatment that cleans with high-grade solvents instead of strong alkali, at a mild pH of about 8. That greatly lowers the risk of light natural fabric turning yellow or brown, or of the dye bleeding, and it meets its maker's wool-safe standard.",
      "A pre-treatment made especially for natural fibres and wool rugs.",
      "A low-moisture shampoo for fine fabrics that should not get wet.",
      "To finish, a gently acidic rinse that removes leftover soap, which would otherwise attract dirt and can turn fabric yellow. It leaves fibres soft, helps hold dyes in place and prevents browning, and it meets the specifications for stain-resistant carpets. A powdered neutralizing rinse is our second option.",
    ],
  },
];

const stainGroups: { title: string; text: string }[] = [
  {
    title: "Oxygen stain removers",
    text: "Besides our ECOLOGO-certified remover, we carry a ready-to-use hydrogen peroxide stain remover (1 to 5% peroxide, no phosphates, no VOCs, no rinsing needed) for coffee, soda, wine, blood, urine and vomit. For old coffee, tea, mustard, pigment and wood stains on synthetic fibres, we have a stronger professional oxygen stain remover.",
  },
  {
    title: "Whitening white sofas and mattresses",
    text: "To lift the grey or yellow tint from white and light sofas and from mattresses, we whiten with oxygen, using peroxide and our oxygen booster, never chlorine bleach.",
  },
  {
    title: "Yellowing and browning",
    text: "When fabric has turned yellow or brown from chemical residue, over-wetting or storage, we use a professional acidic corrector (ready-to-use pH about 2.5). It works on nylon, olefin and many natural fibres, and it also removes browning from cotton and jute.",
  },
  {
    title: "Specialty stain removers",
    text: "Every type of stain needs its own chemistry, so we carry separate stain removers for paint, oil and grease, coffee and tea, protein stains such as blood and food, glue and sticky residue, and rust.",
  },
];

const urineFacts = [
  "Fresh urine is acidic, but as it dries it turns alkaline. That is why old pet urine leaves yellow or brown marks on light fabric.",
  "Bacteria feed on the urea and turn it into ammonia, the sharp smell you notice. Uric acid crystals stay in the fibres and release the smell again every time the air gets humid.",
  "Urine rarely stays on the surface. It soaks through the fabric into the cushion foam or the carpet padding, where store-bought sprays cannot reach it.",
];

const bioEnzymePoints = [
  "It contains live beneficial bacteria and enzymes. They break down and digest the urine and other organic contamination, so the source of the smell is removed instead of covered.",
  "It is pH-neutral, so it is gentle on fibres and colours, and it is made to work on almost every kind of urine damage. Its maker states that it neutralizes urine, removes most urine stains and permanently eliminates existing organic odours.",
  "It changes the smell right away, but the bacteria and enzymes need time to finish their work, usually 15 to 20 minutes and up to an hour in severe cases.",
  "To work, it has to reach the urine wherever it went: the fabric, the carpet backing, the padding or the cushion foam. That is why we inject it with a syringe deep into the spot when urine has soaked in.",
];

const urineSteps = [
  { title: "Find it", text: "A UV light makes dried urine glow, even where you cannot see it, so we treat every spot and not only the one you know about." },
  { title: "Break it down", text: "We apply our bio-enzyme urine treatment and inject it deep into the soaked spots, then give the bacteria and enzymes the time they need." },
  { title: "Flush it out", text: "We flush the area and extract it, so the broken-down urine leaves your home instead of staying in the foam or padding." },
  { title: "Neutralize and rinse", text: "Our gently acidic rinse neutralizes the urine salts that cause yellow marks and returning smell, and a hydrogen peroxide stain remover lifts any yellow stain that is left." },
  { title: "Finish the smell", text: "For any odour that remains, we use our odour neutralizer, which removes odour instead of covering it. In severe cases we add a second, professional odour treatment that locks odour in and helps the area stay clean longer." },
];

const odourPoints = [
  "It removes odour instead of masking it: it bonds with odour, counteracts it and absorbs it.",
  "There are no bleach-type chemicals and no smell-masking tricks in it, so it works straight away, with no waiting time.",
  "It is water-based and made of natural plant oils, purified water and biodegradable organic compounds.",
  "Its maker describes it as non-toxic, non-irritating, non-flammable, non-staining, non-corrosive and safe on wool.",
  "It keeps working: whenever the area gets damp, it reactivates and stops old deposits from smelling again.",
  "It handles urine, feces, vomit, cat spray, smoke, mould, mildew and decaying organic matter.",
];

const odourTech = [
  "Our odour neutralizer works by chemisorption, counteraction and absorption. It contains no enzymes, bacteria, oxidizers or desensitizers, and is about pH 6.8 when diluted.",
  "The professional odour treatment we add in severe cases is a counteractant at pH 6.5 with no oxidizers. It bonds with and encapsulates odour, and a polymer in it helps stop quick re-soiling.",
  "Our bio-enzyme urine treatment has a pH of 7.0.",
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Is eco-friendly cleaning more expensive?",
    a: "Practically never. A regular carpet or a synthetic sofa costs the same whether we clean it with our eco-friendly products or our regular ones. Only some delicate fabrics can occasionally cost a little more, and we always tell you the price before we start.",
  },
  {
    q: "Do you offer eco-friendly carpet and upholstery cleaning near me?",
    a: `Yes. We offer eco-friendly carpet, rug, sofa and upholstery cleaning across the GTA, including ${cityList}. It costs the same as our regular cleaning; just ask for the eco option when you book.`,
  },
  {
    q: "Which eco-friendly products do you use?",
    a: "Our eco line is a plant-based, CRI-approved carpet and fabric cleaner, an ECOLOGO-certified oxygen stain remover and an oxygen booster that brightens without chlorine. We are happy to use them whenever they suit the job; just ask for the eco option when you book.",
  },
  {
    q: "Are your cleaning products certified?",
    a: "Every product we use is a professional product from an established manufacturer, bought from professional suppliers and never from a store shelf. Each one meets Canada's WHMIS standard and comes with an official Safety Data Sheet. On top of that, many hold independent certifications for their purpose: the Carpet and Rug Institute Seal of Approval, ECOLOGO (UL 2759) and WoolSafe approval.",
  },
  {
    q: "Are your products safe for children and pets?",
    a: "We choose our products with children and pets in mind. Our plant-based cleaner is described by its maker as safe around children, pets and chemically sensitive people, our odour neutralizer as non-toxic and non-irritating, and our oxygen products break down into water and oxygen. Just as important, we rinse the fabric and extract the water, so no cleaning product is left behind. Please keep children and pets off the item until it is completely dry.",
  },
  {
    q: "How do you remove dog or cat urine from a sofa or carpet?",
    a: "First we find every spot with a UV light. Then we apply our bio-enzyme treatment, injecting it deep where the urine has soaked in, so its beneficial bacteria and enzymes can break the urine down. After that we flush and extract the area, neutralize the urine salts with an acidic rinse and finish any remaining smell with an odour neutralizer. We never just cover the smell with fragrance.",
  },
  {
    q: "Will the urine smell come back after cleaning?",
    a: "Not when the urine itself is broken down and removed, which is exactly what our treatment does. Smell returns when urine stays in the foam or padding, or when a spot is missed, which is why we check with a UV light. A very old, heavy case that has soaked in for months can need a second treatment, and we tell you that before we start.",
  },
  {
    q: "Can you whiten a white sofa or a mattress?",
    a: "Very often, yes. We whiten with oxygen rather than chlorine bleach. How white it gets depends on the fabric and on what caused the grey or yellow tint, and we tell you honestly what to expect before we start.",
  },
  {
    q: "Why not just use a household cleaner?",
    a: "Household cleaners are made to fit every surface, so they fit none of them perfectly. They often leave a sticky residue that attracts new dirt, and strong ones can turn light fabric yellow. We carry about 30 professional products, so we can match the chemistry to your fabric and your exact problem, and then rinse it out properly.",
  },
  {
    q: "Can I see the Safety Data Sheet for a product?",
    a: "Of course. Text us and we will gladly send the Safety Data Sheet for anything we plan to use in your home.",
  },
];

export default function EcoCleaningPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Eco-friendly carpet, sofa and upholstery cleaning in the GTA, and the certified products we use",
    description,
    inLanguage: "en-CA",
    about: { "@id": organizationId },
    mainEntity: { "@id": `${pageUrl}#service` },
    primaryImageOfPage: { "@type": "ImageObject", url: socialImage },
  };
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
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Eco-friendly carpet, sofa and upholstery cleaning",
    serviceType: "Eco-friendly carpet and upholstery cleaning",
    url: pageUrl,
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
      { "@type": "ListItem", position: 2, name: "Eco Cleaning", item: pageUrl },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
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
              <p className={styles.eyebrow}>Eco cleaning</p>
              <h1>
                <span>Eco-friendly</span> carpet, sofa and upholstery cleaning in the GTA
              </h1>
              <p className={styles.subtitle}>and the safe, certified products we use</p>
              <p>
                Made for homes with children, pets and allergies, and the same price as our regular cleaning. In
                Mississauga, Milton, Hamilton and across the GTA, we clean with plant-based and oxygen products first,
                and bring certified professional products for the jobs that need more.
              </p>
              <ul className={styles.facts}>
                <li>Eco-friendly at the same price</li>
                <li>Oxygen-based, no chlorine</li>
                <li>Rinsed out, no residue</li>
                <li>About 30 professional products</li>
              </ul>
              <ul className={styles.badges} aria-label="Certifications">
                <li>CRI Seal of Approval</li>
                <li>ECOLOGO certified</li>
                <li>WoolSafe approved</li>
                <li>Safety Data Sheet for every product</li>
              </ul>
              <div className={styles.heroActions}>
                <Link className={styles.primary} href="/quote/">Get a free quote</Link>
                <a className={styles.outline} href={siteConfig.smsHref}>Text us a photo</a>
                <small>Same price as regular cleaning. No pressure, ever.</small>
              </div>
            </div>
            {heroProject ? (
              <figure className={styles.heroPhoto}>
                <Link href={`/our-work/projects/${heroProject.slug}/`}>
                  <Image src={heroProject.image} alt={heroImageAlt} width={1080} height={1440} priority sizes="(max-width: 860px) 90vw, 360px" />
                </Link>
                <figcaption>
                  Yellow stains from strong chemicals, removed with our eco-friendly products and oxygen in Stoney Creek.
                </figcaption>
              </figure>
            ) : null}
          </header>

          <nav className={styles.jump} aria-label="On this page">
            <a href="#eco">Eco-friendly line</a>
            <a href="#eco-work">Results</a>
            <a href="#how-we-use">How we work</a>
            <a href="#odour">Pet urine</a>
            <a href="#stains">Stains and whitening</a>
            <a href="#certified">Safe and certified</a>
            <a href="#by-fabric">By fabric</a>
            <a href="#faq">Questions</a>
          </nav>

          <section className={styles.section} aria-labelledby="eco">
            <h2 id="eco">Our eco-friendly cleaning products</h2>
            <div className={styles.priceNote}>
              <strong>Eco-friendly at the same price</strong>
              <span>
                Carpets and synthetic sofas cost the same as with our regular cleaning. A few delicate fabrics can cost
                a little more, and we always tell you first. See our <Link href="/pricing/">prices</Link>.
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

          {projectGroups.length > 0 ? (
            <section className={styles.section} aria-labelledby="eco-work">
              <h2 id="eco-work">See our products at work</h2>
              <p className={styles.lead}>
                The best proof is the work itself. These are real jobs from homes across the GTA, many of them on video.
              </p>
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
                <Link href="/blog/eco-friendly-sofa-cleaning-yellow-stains-strong-chemicals-stoney-creek/">can eco-friendly products fix a sofa ruined by strong chemicals?</Link>,{" "}
                <Link href="/blog/how-to-remove-pet-urine-smell-from-couch/">how to remove pet urine smell from a couch</Link>,{" "}
                <Link href="/blog/uv-light-hidden-stains-linen-sofa-etobicoke/">what a UV light shows on a sofa</Link>{" "}
                and <Link href="/blog/milky-foam-from-sofa-diy-cleaning-residue-hamilton/">milky foam from a sofa after DIY cleaning</Link>. Or browse <Link href="/our-work/">all our work</Link>.
              </p>
              <div className={styles.ctaBand}>
                <p>Want a result like this on your sofa or carpet?</p>
                <div>
                  <Link className={styles.primary} href="/quote/">Get a free quote</Link>
                  <a className={styles.outline} href={siteConfig.smsHref}>Text us a photo</a>
                </div>
              </div>
            </section>
          ) : null}

          <div className={styles.reviews}>
            <LocationReviews />
          </div>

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

          <section className={styles.section} aria-labelledby="odour">
            <h2 id="odour">Pet urine and odour removal</h2>
            <p className={styles.lead}>
              Pet urine is one of the most common reasons people reach out to us, and one of the hardest jobs to do
              properly. Fragrance only hides the smell for a few days. To get rid of it for good, the urine itself has
              to be found, broken down and removed. Here is why it is so stubborn:
            </p>
            <ul className={styles.checkList}>
              {urineFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <h3 className={styles.subhead}>Our biological urine treatment</h3>
            <p className={styles.lead}>
              Urine treatment is not part of our eco line. It is a professional product chosen for results, and it
              works biologically: it breaks urine down the same way nature breaks down any organic matter, with
              bacteria and enzymes.
            </p>
            <ul className={styles.checkList}>
              {bioEnzymePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <h3 className={styles.subhead}>How we remove pet urine, step by step</h3>
            <ol className={styles.steps}>
              {urineSteps.map((step) => (
                <li key={step.title}><strong>{step.title}.</strong> {step.text}</li>
              ))}
            </ol>
            <p className={styles.lead}>
              We will also be honest with you: one visit usually removes the smell, but urine that has soaked deep into
              foam or padding for months can need a second treatment. We look first and tell you what to expect before
              we start. Watch us <Link href="/our-work/projects/urine-odour-treatment-sofa-milton/">find urine with a UV light and treat a sofa in Milton</Link>.
            </p>
            <h3 className={styles.subhead}>How our odour neutralizer works</h3>
            <ul className={styles.checkList}>
              {odourPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <details className={styles.details}>
              <summary>Technical details</summary>
              <ul className={styles.checkList}>
                {odourTech.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
            <p className={styles.note}>
              More on <Link href="/services/pet-stain-odour-removal/">pet stain and odour removal</Link> and{" "}
              <Link href="/blog/how-urine-odour-treatment-works-on-a-sofa-milton/">how urine odour treatment works on a sofa</Link>.
            </p>
            <div className={styles.ctaBand}>
              <p>Pet accident? Text us a photo, and we will tell you honestly what one visit can do.</p>
              <div>
                <a className={styles.primary} href={siteConfig.smsHref}>Text us a photo</a>
                <Link className={styles.outline} href="/quote/">Get a free quote</Link>
              </div>
            </div>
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

          <section className={styles.section} aria-labelledby="certified">
            <h2 id="certified">When a job needs stronger products, they are safe and certified too</h2>
            <p className={styles.lead}>
              Not every problem has an eco-friendly answer. Old pet urine, heavy stains and yellowing sometimes need
              stronger chemistry. Even then, we use only professional products, never household chemistry from a
              store shelf. Many of them hold independent certifications for their job, and every one comes with an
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

          <section className={styles.section} aria-labelledby="areas">
            <h2 id="areas">Eco-friendly cleaning across the GTA</h2>
            <p className={styles.lead}>
              We bring our eco line, and every other product on this page, to homes in {cityList}. Choose your city to
              see our local services and work:
            </p>
            <ul className={styles.cityList}>
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/location/${location.slug}/`}>Eco-friendly cleaning in {location.name}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq">Questions about our products</h2>
            <FaqAccordion items={faqs.map((item) => ({ question: item.q, answer: item.a }))} groupName="products-faq" />
          </section>

          <section className={styles.cta} aria-labelledby="cta">
            <h2 id="cta">Not sure what your fabric needs?</h2>
            <p>Send us a photo and we will tell you honestly which products we would use and what to expect. No pressure, ever.</p>
            <div className={styles.ctaLinks}>
              <Link className={styles.primary} href="/quote/">Get a free quote</Link>
              <a className={styles.secondary} href={siteConfig.smsHref}>Text us</a>
              <Link className={styles.secondary} href="/services/">Our services</Link>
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
