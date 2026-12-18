import FaqAccordion from "@/components/FaqAccordion";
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

// The products we carry, described from the makers' data sheets and the certification registries
// (CRI Seal of Approval, ECOLOGO, WoolSafe). Product and brand names stay off the page on purpose.
const pageUrl = `${siteConfig.url}/eco-cleaning/`;
const workGroups: { title: string; lead?: string; items: { slug: string; note: string }[] }[] = [
  {
    title: "Eco-friendly cleaning",
    items: [
      { slug: "grey-synthetic-rug-cleaning-mississauga", note: "Cleaned only with our eco-friendly products." },
    ],
  },
  {
    title: "Oxygen cleaning, whitening and yellowing",
    items: [
      { slug: "light-sofa-whitening-cleaning-mississauga", note: "Oxygen-based whitening, no chlorine bleach." },
      { slug: "yellowed-sofa-after-storage-and-diy-cleaner-colour-restoration-milton", note: "Yellowing corrected with an acidic corrector and our oxygen booster." },
      { slug: "outdoor-sofa-cushions-unknown-stains-cleaning-milton", note: "Unknown stains lifted with our oxygen booster." },
    ],
  },
  {
    title: "Rinsing out chemical residue",
    lead: "When people have used a lot of household products, the fabric holds that chemistry. We rinse it out, finishing with our acidic rinse, which neutralizes alkaline residue and removes leftover detergent.",
    items: [
      { slug: "two-sofas-chemical-residue-removed-brampton", note: "Sofas that looked clean but were full of chemical residue." },
      { slug: "sofa-cleaning-after-diy-products-hamilton", note: "Years of home cleaning products: the water came out milky white." },
      { slug: "tufted-dining-chair-cleaning-residue-mississauga", note: "Buildup from a DIY attempt rinsed out of tufted chairs." },
    ],
  },
  {
    title: "Urine and pet odour",
    items: [
      { slug: "urine-odour-treatment-sofa-milton", note: "Urine found with a UV light, then treated at the source." },
      { slug: "white-sofa-dog-odour-pet-hair-deep-cleaning-milton", note: "Dog odour removed from a white sofa." },
      { slug: "linen-sofa-uv-stain-inspection-etobicoke", note: "A UV light reveals hidden marks on a linen sofa." },
    ],
  },
];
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
    title: "Eco-friendly cleaning and the certified products we use | SoftNest Fabric Care",
    description,
    url: "/eco-cleaning/",
    type: "website",
    images: [{ url: siteConfig.heroImage, alt: "SoftNest Fabric Care professional upholstery and carpet cleaning" }],
  },
};

type Product = { name: string; tag: string; points: string[] };
type Group = { title: string; lead: string; items: string[] };

const certifications = [
  {
    title: "Every product",
    text: "Professional products from established professional manufacturers, bought only from professional cleaning suppliers, never from a store shelf. Each one meets Canada's WHMIS standard for professional products and comes with an official Safety Data Sheet, with exact dilution, pH and safe-use instructions that we follow.",
  },
  {
    title: "CRI Seal of Approval",
    text: "Our plant-based carpet and fabric cleaner holds the Seal of Approval of the Carpet and Rug Institute. An independent lab tested how well it cleans, that it does not cause faster re-soiling, its pH, that it has no optical brighteners, and that it keeps carpet colour.",
  },
  {
    title: "ECOLOGO (UL 2759)",
    text: "Our oxygen stain remover is ECOLOGO certified, an independent environmental standard for cleaning products run by UL. Its Canadian maker certifies its whole range.",
  },
  {
    title: "WoolSafe and fibre approvals",
    text: "Our fine-fabric prespray for delicate upholstery is approved by WoolSafe, the international wool-safety organisation, and by textile maker Collins & Aikman. Our gentle solvent prespray meets its maker's wool-safe balance standard.",
  },
];

const ecoProducts: Product[] = [
  {
    name: "Plant-based carpet and fabric cleaner",
    tag: "Eco · carpets, rugs and fabric",
    points: [
      "Made only from botanically based ingredients and readily biodegradable, according to its maker, a Canadian company in Ontario.",
      "Holds the CRI Seal of Approval. The CRI tested it on mustard, ketchup, hot coffee, grape juice, permanent marker, chocolate syrup and dirty motor oil.",
      "Because it is CRI approved, its maker states it will not void the warranties of carpet manufacturers such as Shaw or Mohawk.",
      "Contains no VOCs, EDTA, NTA, optical brighteners, fragrances, dyes, phosphates or alkyl/nonyl phenols. No flash point, and practically odourless.",
      "Its maker describes it as safe to use around children, pets and chemically sensitive people.",
      "A mild pH of 9.6 to 9.8, lower than most carpet cleaners, so it suits both synthetic and natural fibres. It also works as a deodorizer.",
    ],
  },
  {
    name: "ECOLOGO-certified oxygen stain remover",
    tag: "Eco · stains",
    points: [
      "ECOLOGO certified under UL 2759, and made in Canada.",
      "Works with hydrogen peroxide, that is, with oxygen instead of chlorine. Hydrogen peroxide breaks down into water and oxygen.",
      "Biodegradable, with a natural tangerine oil scent, and its maker states it is accepted for use in Canadian food processing facilities.",
      "Cleans, brightens and deodorizes carpets. Eco-friendly stain removal is the hardest part of green cleaning, and this is our answer to it.",
    ],
  },
  {
    name: "Oxygen cleaning booster",
    tag: "Almost eco · brightening",
    points: [
      "A powder of alkaline builders and colour-safe oxygen bleach, with an oxygen accelerator that switches on the peroxide the moment it meets water. No chlorine.",
      "Used in tiny amounts, a quarter to half an ounce per gallon, so very little goes into your home and down the drain.",
      "Brightens dull traffic areas, brings colour back to tired upholstery, brightens olefin carpets and rug fringes, and helps correct browning and water marks.",
      "Stable as a powder and mixed fresh on site, so it is always at full strength.",
    ],
  },
];

const fabricGroups: Group[] = [
  {
    title: "Synthetic carpets and rugs",
    lead: "Nylon, polyester and olefin can take a stronger clean, so here we choose power and a clean rinse.",
    items: [
      "Our main powdered prespray, with an encapsulated enzyme that digests protein soil, a natural citrus solvent (d-limonene) that cuts grease, and a gentle non-ionic surfactant. It is biodegradable and septic-safe.",
      "A traffic-lane cleaner for the busiest, greyest paths in hallways and family rooms.",
      "An enzyme prespray for food, drink and other organic soil.",
      "The plant-based, CRI-approved cleaner from our eco line, at the same price.",
    ],
  },
  {
    title: "Sofas and synthetic upholstery",
    lead: "Upholstery is cleaned with less water and gentler chemistry, and we always read the cleaning code on the tag first.",
    items: [
      "A dedicated upholstery prespray for everyday sofa soil and body oils.",
      "The plant-based, CRI-approved cleaner from our eco line, at the same price, whenever the fabric suits it.",
      "Our oxygen booster to bring back the colour of dull, tired fabric.",
    ],
  },
  {
    title: "Delicate and natural fabrics: wool, cotton, linen, viscose",
    lead: "Natural fibres react to high pH and to too much water. They get a close-to-neutral clean, less moisture and an acidic finish.",
    items: [
      "A WoolSafe-approved fine-fabric prespray for delicate upholstery and wool.",
      "A gentle solvent-based prespray for fine fabrics. It cleans with high-grade solvents instead of high alkalinity, at a mild pH of about 8, which greatly reduces the risk of light natural fabric turning yellow or brown and of dyes bleeding. It meets its maker's wool-safe balance standard.",
      "A prespray made for natural fibres and wool rugs.",
      "A low-moisture fine-fabric shampoo for fabrics that should not get wet.",
      "An acidic rinse at the end of the clean. It neutralizes alkaline residue, removes leftover detergent, leaves fibres soft, helps stabilize dyes and inhibits browning, and it meets the specifications for stain-resistant carpets.",
      "A powdered neutralizing extraction rinse as a second rinse option.",
    ],
  },
];

const stainGroups: { title: string; text: string }[] = [
  {
    title: "Oxygen stain removers",
    text: "Besides the ECOLOGO-certified one, we carry a ready-to-use hydrogen peroxide spotter (1 to 5% peroxide, phosphate-free, VOC-free, no rinsing needed) for coffee, soda, wine, blood, urine and vomit, and a stronger professional oxidizing spotter for old coffee, tea, mustard, pigment and wood stains on synthetic fibres.",
  },
  {
    title: "Whitening white sofas and mattresses",
    text: "Oxygen-based whitening with peroxide and our oxygen booster lifts the grey and yellow tint from white and light sofas and from mattresses, without chlorine bleach.",
  },
  {
    title: "Yellowing and browning",
    text: "A professional acidic corrector (ready-to-use pH about 2.5) that removes browning of cotton and jute, and yellow or brown discoloration left by chemical residues, over-wetting or storage on nylon, olefin and many natural fibres.",
  },
  {
    title: "Specialty spotters",
    text: "Separate spotters for paint, oil and grease, for coffee and tea (tannin), for protein stains such as blood and food, for glue and sticky residue, and for rust. Each stain type needs its own chemistry, which is why we carry all of them.",
  },
];

const odourPoints = [
  "Removes odours instead of covering them, through bonding (chemisorption), counteraction and absorption.",
  "Contains no enzymes, bacteria, oxidizers or nose-numbing agents, so it works straight away with no waiting time.",
  "Made of natural plant oils, deionized water and biodegradable organic compounds. Water-based, about pH 6.8 when diluted.",
  "Its maker describes it as non-toxic, non-irritating, non-flammable, non-staining and non-corrosive, and safe on wool.",
  "Keeps working: it reactivates whenever it gets damp, to stop new odours from old deposits.",
  "Covers urine, feces, vomit, cat spray, smoke, mould, mildew and decaying organic matter.",
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Are your cleaning products certified?",
    a: "Yes. Every product we use is a professional product from an established professional manufacturer, bought from professional suppliers, never from a store shelf. Each one meets Canada's WHMIS standard for professional products and comes with an official Safety Data Sheet. On top of that, many hold independent certifications for their purpose: the Carpet and Rug Institute Seal of Approval, ECOLOGO (UL 2759) and WoolSafe approval.",
  },
  {
    q: "Is eco-friendly cleaning more expensive?",
    a: "Practically never. A regular carpet or a synthetic sofa costs the same whether we clean it with our eco-friendly products or our regular ones. Only some delicate fabrics can occasionally cost a little more, and we always tell you the price before we start.",
  },
  {
    q: "Do you offer eco-friendly carpet and upholstery cleaning near me?",
    a: `Yes. We offer eco-friendly carpet, rug, sofa and upholstery cleaning across the GTA, including ${cityList}. It costs the same as our regular cleaning; just ask for the eco option when you book.`,
  },
  {
    q: "Do you use eco-friendly cleaning products?",
    a: "Yes, and we are happy to use them whenever they suit the job. We carry a plant-based, CRI-approved carpet and fabric cleaner, an ECOLOGO-certified oxygen stain remover and an oxygen booster. Just ask for the eco option when you book.",
  },
  {
    q: "Are your products safe for children and pets?",
    a: "We choose products with that in mind. Our plant-based cleaner is described by its maker as safe around children, pets and chemically sensitive people, our odour neutralizer as non-toxic and non-irritating, and our oxygen products break down into water and oxygen. Just as important, we rinse the fabric and extract the water, so cleaning product is not left behind. Keep children and pets off the item until it is completely dry.",
  },
  {
    q: "Can you whiten a white sofa or a mattress?",
    a: "Very often, yes. We use oxygen-based whitening rather than chlorine bleach. How white it gets depends on the fabric and on what caused the grey or yellow tint, and we tell you honestly what to expect before we start.",
  },
  {
    q: "Why not just use a household cleaner?",
    a: "Household cleaners are made to be one size fits all. They often leave a sticky residue that attracts new dirt, and strong ones can turn light fabric yellow. We carry about 30 professional products so we can match the chemistry to your fabric and to the exact problem, and then rinse it out properly.",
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
    name: "Eco-friendly cleaning and the certified products we use",
    description,
    inLanguage: "en-CA",
    about: { "@id": organizationId },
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
    image: absoluteUrl(siteConfig.heroImage),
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
          <header className={styles.introduction}>
            <p className={styles.eyebrow}>Eco cleaning</p>
            <h1>
              <span>Eco-friendly</span> cleaning, and the safe, certified products we use
            </h1>
            <p>
              Ask for eco-friendly cleaning and you pay the same as for our regular cleaning. Here is our eco line first,
              and then everything else we clean with: proven professional products only, the best and safest we can
              find. About 30 of them come with us to every visit, each for its own fabric and its own problem, so we can
              solve most issues right there in your home.
            </p>
            <ul className={styles.facts}>
              <li>Eco-friendly at the same price</li>
              <li>Certified professional products</li>
              <li>About 30 products on every visit</li>
              <li>Oxygen-based, no chlorine</li>
              <li>Rinsed out, no residue</li>
            </ul>
            <nav className={styles.jump} aria-label="On this page">
              <a href="#eco">Eco-friendly line</a>
              <a href="#eco-work">Results</a>
              <a href="#certified">Safe and certified</a>
              <a href="#by-fabric">By fabric</a>
              <a href="#stains">Stains and whitening</a>
              <a href="#odour">Odours</a>
              <a href="#faq">Questions</a>
            </nav>
          </header>

          <section className={styles.section} aria-labelledby="eco">
            <h2 id="eco">Our eco-friendly cleaning products</h2>
            <div className={styles.priceNote}>
              <strong>Eco-friendly at the same price</strong>
              <span>
                A regular carpet or a synthetic sofa costs the same with our eco-friendly products as with our regular
                ones. Only some delicate fabrics can occasionally cost a little more, and we always tell you first.
                See our <Link href="/pricing/">prices</Link>.
              </span>
            </div>
            <p className={styles.lead}>
              Three products we are proud of: a plant-based cleaner for carpets, rugs and fabric, and two oxygen
              products for stains and brightening.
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
                </section>
              ))}
            </div>
            <p className={styles.note}>
              See an eco-friendly clean on a <Link href="/blog/do-eco-friendly-products-clean-a-rug-grey-synthetic-rug-mississauga/">grey rug in Mississauga</Link>.
            </p>
          </section>

          {projectGroups.length > 0 ? (
            <section className={styles.section} aria-labelledby="eco-work">
              <h2 id="eco-work">Our products at work</h2>
              <p className={styles.lead}>
                Real homes, real results, many of them on video. See how our eco-friendly, oxygen-based and odour
                products performed:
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
                <Link href="/blog/how-to-remove-pet-urine-smell-from-couch/">how to remove pet urine smell from a couch</Link>,{" "}
                <Link href="/blog/uv-light-hidden-stains-linen-sofa-etobicoke/">what a UV light shows on a sofa</Link>,{" "}
                and <Link href="/blog/milky-foam-from-sofa-diy-cleaning-residue-hamilton/">milky foam from a sofa after DIY cleaning</Link>. Or browse <Link href="/our-work/">all our work</Link>.
              </p>
            </section>
          ) : null}

          <section className={styles.section} aria-labelledby="certified">
            <h2 id="certified">Our other products are safe and certified too</h2>
            <p className={styles.lead}>
              Not every job has an eco option, and that is fine: everything else we use is a safe professional product,
              not household chemistry. Every one is fully documented, and many are independently certified for what
              they do. Different jobs need different products, so the certifications differ too: one
              standard for carpets, another for wool and delicate fabrics, eco certifications for our green line.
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
            <div className={styles.purposeList}>
              {fabricGroups.map((group) => (
                <section key={group.title} className={styles.purpose} aria-label={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.lead}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <p className={styles.note}>
              See our <Link href="/services/carpet-area-rug-cleaning/">carpet and area rug cleaning</Link>,{" "}
              <Link href="/services/sofa-cleaning/">sofa cleaning</Link> and{" "}
              <Link href="/services/upholstery-cleaning/">upholstery cleaning</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="stains">
            <h2 id="stains">Stain removal, whitening and colour correction</h2>
            <p className={styles.lead}>
              Because the right product is already in our van, most problems are solved on the first visit, including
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
            <h2 id="odour">Odours and pet urine</h2>
            <p className={styles.lead}>
              For odours we carry a professional odour neutralizer, an enzyme treatment that breaks down urine, and our
              acidic rinse, which also works as a urine spotter. This is how the neutralizer works:
            </p>
            <ul className={styles.checkList}>
              {odourPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className={styles.note}>
              More on <Link href="/services/pet-stain-odour-removal/">pet stain and odour removal</Link> and{" "}
              <Link href="/blog/how-urine-odour-treatment-works-on-a-sofa-milton/">how urine odour treatment works on a sofa</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="protect">
            <h2 id="protect">Fabric and carpet protection</h2>
            <p className={styles.lead}>
              After cleaning, we can apply a solvent-free upholstery protector with a dye-locking ingredient that binds
              loose dyes to help stop colour bleeding, or a protective treatment for carpets. Both dry quickly.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="how-we-use">
            <h2 id="how-we-use">How we use them</h2>
            <ol className={styles.steps}>
              <li><strong>Check the fabric.</strong> We read the cleaning code on the tag and look at the fibre, colour and condition.</li>
              <li><strong>Test first.</strong> A hidden spot shows how the fabric and its dyes react before we treat the whole piece.</li>
              <li><strong>Measure, never guess.</strong> Every product is mixed at its maker&rsquo;s dilution, with the right pH for the fibre.</li>
              <li><strong>Rinse and neutralize.</strong> We finish with a rinse so no cleaning product stays in the fabric to attract dirt or cause yellowing.</li>
              <li><strong>Extract and dry.</strong> Professional extraction pulls the water out, and our air movers help it dry.</li>
            </ol>
            <p className={styles.note}>
              Why the last steps matter: <Link href="/blog/diy-couch-cleaning-sticky-residue/">DIY couch cleaning and sticky residue</Link> and{" "}
              <Link href="/blog/what-cleaning-solution-can-i-use-on-my-couch/">what cleaning solution you can use on your couch</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="bulk">
            <h2 id="bulk">Professional quality, fair prices</h2>
            <p className={styles.lead}>
              We buy our main products, such as our enzyme prespray, in large 36 lb pails instead of small jars. It
              costs us less, and we pass that saving on to you in our <Link href="/pricing/">prices</Link>.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="areas">
            <h2 id="areas">Eco-friendly cleaning across the GTA</h2>
            <p className={styles.lead}>
              We bring our eco line and all our other products to homes in {cityList}. Choose your city to see our
              local services and work:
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
