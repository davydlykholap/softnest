import "server-only";
import { locations } from "@/content/locations";
import { getWorkProjects } from "@/content/work";
import { siteConfig } from "@/lib/site";

// Shared copy for /eco-cleaning/ (the sales page) and /eco-cleaning/our-products/ (the detailed products page).
// The products are described from the makers' data sheets, safety data sheets and the certification registries
// (CRI Seal of Approval, ECOLOGO, WoolSafe). Product and brand names stay off the pages on purpose.

export const workGroups: { title: string; lead?: string; items: { slug: string; note: string }[] }[] = [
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

export const heroSlug = "sofa-yellow-stains-from-strong-chemicals-eco-and-oxygen-cleaning-stoney-creek";
export const heroProject = getWorkProjects().find((project) => project.slug === heroSlug);
export const heroImageAlt = "Light grey sofa cushion in Stoney Creek, Hamilton, clean and even after our eco-friendly and oxygen cleaning";
// Social previews want a wide image, so the Sanity CDN crops the portrait photo to 1200 x 630.
export const socialImage = heroProject?.image.startsWith("https://cdn.sanity.io/")
  ? `${heroProject.image.split("?")[0]}?w=1200&h=630&fit=crop&auto=format`
  : siteConfig.heroImage;
export const cityNames = locations.map((location) => location.name);
export const cityList = cityNames.length > 1 ? `${cityNames.slice(0, -1).join(", ")} and ${cityNames.at(-1)}` : cityNames.join("");

export type Product = { name: string; tag: string; points: string[]; tech?: string[] };
export type Group = { title: string; lead: string; items: string[] };

export const ecoProducts: Product[] = [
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

export const certifications = [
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

export const fabricGroups: Group[] = [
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

export const stainGroups: { title: string; text: string }[] = [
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

export const urineFacts = [
  "Fresh urine is acidic, but as it dries it turns alkaline. That is why old pet urine leaves yellow or brown marks on light fabric.",
  "Bacteria feed on the urea and turn it into ammonia, the sharp smell you notice. Uric acid crystals stay in the fibres and release the smell again every time the air gets humid.",
  "Urine rarely stays on the surface. It soaks through the fabric into the cushion foam or the carpet padding, where store-bought sprays cannot reach it.",
];

export const bioEnzymePoints = [
  "It contains live beneficial bacteria and enzymes. They break down and digest the urine and other organic contamination, so the source of the smell is removed instead of covered.",
  "It is pH-neutral, so it is gentle on fibres and colours, and it is made to work on almost every kind of urine damage. Its maker states that it neutralizes urine, removes most urine stains and permanently eliminates existing organic odours.",
  "It changes the smell right away, but the bacteria and enzymes need time to finish their work, usually 15 to 20 minutes and up to an hour in severe cases.",
  "To work, it has to reach the urine wherever it went: the fabric, the carpet backing, the padding or the cushion foam. That is why we inject it with a syringe deep into the spot when urine has soaked in.",
];

export const urineSteps = [
  { title: "Find it", text: "A UV light makes dried urine glow, even where you cannot see it, so we treat every spot and not only the one you know about." },
  { title: "Break it down", text: "We apply our bio-enzyme urine treatment and inject it deep into the soaked spots, then give the bacteria and enzymes the time they need." },
  { title: "Flush it out", text: "We flush the area and extract it, so the broken-down urine leaves your home instead of staying in the foam or padding." },
  { title: "Neutralize and rinse", text: "Our gently acidic rinse neutralizes the urine salts that cause yellow marks and returning smell, and a hydrogen peroxide stain remover lifts any yellow stain that is left." },
  { title: "Finish the smell", text: "For any odour that remains, we use our odour neutralizer, which removes odour instead of covering it. In severe cases we add a second, professional odour treatment that locks odour in and helps the area stay clean longer." },
];

export const odourPoints = [
  "It removes odour instead of masking it: it bonds with odour, counteracts it and absorbs it.",
  "There are no bleach-type chemicals and no smell-masking tricks in it, so it works straight away, with no waiting time.",
  "It is water-based and made of natural plant oils, purified water and biodegradable organic compounds.",
  "Its maker describes it as non-toxic, non-irritating, non-flammable, non-staining, non-corrosive and safe on wool.",
  "It keeps working: whenever the area gets damp, it reactivates and stops old deposits from smelling again.",
  "It handles urine, feces, vomit, cat spray, smoke, mould, mildew and decaying organic matter.",
];

export const odourTech = [
  "Our odour neutralizer works by chemisorption, counteraction and absorption. It contains no enzymes, bacteria, oxidizers or desensitizers, and is about pH 6.8 when diluted.",
  "The professional odour treatment we add in severe cases is a counteractant at pH 6.5 with no oxidizers. It bonds with and encapsulates odour, and a polymer in it helps stop quick re-soiling.",
  "Our bio-enzyme urine treatment has a pH of 7.0.",
];


export const ecoUrl = "/eco-cleaning/";
export const productsUrl = "/eco-cleaning/our-products/";
export const ecoPageUrl = `${siteConfig.url}${ecoUrl}`;
export const productsPageUrl = `${siteConfig.url}${productsUrl}`;


export type Faq = { q: string; a: string };

// Owner's figures (Dec 2026): natural and wool fabrics cost about $10-20 more on an average sofa; carpet dries in
// 6-8 hours by the makers' guidance, but with our air movers and an extra 15-20 minutes on site, about 3-4 hours.
export const dryingAnswer =
  "Much sooner than you might think. By the makers' guidance, a cleaned carpet dries in 6 to 8 hours. We bring professional air movers, so it dries much faster: we usually leave them running for an extra 15 to 20 minutes before we go, and after that it should be fully dry in about 3 to 4 hours.";

export const salesFaqs: Faq[] = [
  {
    q: "Is eco-friendly cleaning more expensive?",
    a: "No. Carpets and synthetic sofas cost exactly the same with our eco-friendly products as with our regular ones. Wool and other natural fabrics usually cost only about $10 to $20 more on an average sofa, and we always tell you the price before we start.",
  },
  {
    q: "Is it safe for my kids and pets?",
    a: "Our eco line was chosen with kids and pets in mind. The maker of our plant-based cleaner describes it as safe around children, pets and people sensitive to chemicals, and our oxygen products break down into water and oxygen. Just as important, we rinse the fabric and extract the water, so no cleaning product is left behind. Please keep kids and pets off the sofa or carpet until it is completely dry.",
  },
  {
    q: "How long does it take to dry?",
    a: dryingAnswer,
  },
  {
    q: "Do eco-friendly products really clean well?",
    a: "Yes. On everyday dirt, our plant-based, CRI-approved cleaner does an excellent job on its own. On a sofa in Stoney Creek that had been damaged by strong chemicals, it cleaned most of the fabric, and oxygen finished the yellow stains. You can watch it in the video on this page.",
  },
  {
    q: "What if eco-friendly products are not enough?",
    a: "Then we tell you honestly before we use anything stronger. Old pet urine, heavy stains and yellowing sometimes need professional products. They are still certified for their job, come with an official Safety Data Sheet, and we rinse them out so nothing stays in the fabric.",
  },
  {
    q: "Do you offer eco-friendly carpet and upholstery cleaning near me?",
    a: `Yes. We offer eco-friendly carpet, rug, sofa and upholstery cleaning across the GTA, including ${cityList}. Just ask for the eco option when you book.`,
  },
];

export const productFaqs: Faq[] = [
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
