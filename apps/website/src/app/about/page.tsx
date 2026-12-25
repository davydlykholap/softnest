import { jsonLd } from "@/seo/structuredData";
import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WorkVideo from "@/components/WorkVideo";
import Image from "@/components/ResponsiveImage";
import testimonials from "@/content/generated/testimonials.json";
import { locations } from "@/content/locations";
import { absoluteUrl, organizationId, siteConfig } from "@/lib/site";
import styles from "./about-page.module.css";

export const metadata: Metadata = {
  title: "About Our Family Cleaning Business | SoftNest Fabric Care",
  description:
    "Meet Andrey, Michael and David, the small family team behind SoftNest. We clean sofas, carpets and mattresses across the GTA. Watch us at work.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About SoftNest Fabric Care",
    description:
      "Meet the small family team that cleans sofas, carpets and mattresses across the GTA, and watch us at work.",
    url: "/about/",
    type: "website",
    images: [
      {
        url: siteConfig.heroImage,
        alt: "SoftNest Fabric Care professional upholstery cleaning",
      },
    ],
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${siteConfig.url}/about/#aboutpage`,
  url: `${siteConfig.url}/about/`,
  name: "About SoftNest Fabric Care",
  description:
    "Meet the family team behind SoftNest Fabric Care and see how we clean sofas, carpets and mattresses across the GTA.",
  inLanguage: "en-CA",
  mainEntity: { "@id": organizationId },
  about: ["Andrey", "Michael", "David"].map((name) => ({ "@type": "Person", name, jobTitle: "Upholstery and carpet cleaning technician", worksFor: { "@id": organizationId } })),
};

// Filmed by a customer in Milton. The number on the van at the end is a working SoftNest number too.
const teamVideo = {
  id: "softnest-team-at-work",
  type: "video" as const,
  title: "SoftNest at work in Milton, filmed by our customer",
  video: "https://cdn.sanity.io/files/u0x0al83/prod/7d6ba5fa53846bf2b0fd9da3075c18a449b7c401.mp4",
  poster: "/videos/softnest-team-at-work-milton-720x1280.jpg",
  transcript:
    "A short video with music, made by our customer in Milton. We brush and clean the carpet on the stairs, clean a brown sectional sofa over blue floor protection, and clean and brush the beige bedroom carpet. You can also see our machines, bottles and air movers, and our van at the end.",
};

// Word-for-word parts of real Google reviews. The build stops if a quote is not in the published review.
function review(name: string, quote: string) {
  const source = testimonials.find((item) => item.name === name);
  if (!source?.text.includes(quote)) throw new Error(`About page quote does not match the review by ${name}`);
  return { name, quote };
}

function Stars() {
  return (
    <svg width="112" height="20" viewBox="0 0 112 20" fill="#e0a100" role="img" aria-label="Five stars">
      {[0, 23, 46, 69, 92].map((x) => (
        <path key={x} transform={`translate(${x})`} d="m10 1 2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L10 15l-5.600 3.200 1.300-6.300L1 7.600l6.300-.7z" />
      ))}
    </svg>
  );
}

const reviews = [
  review("Jeff A.", "Great results and the friendliest people you will ever meet. 6 stars!!"),
  review("Kathleen Costello", "They were very careful to place their equipment on their own blankets and change into indoor shoes. No mess whatsoever."),
  review("Melissa Foster", "10/10. Highly recommend!!! My couch was pretty much destroyed from my children and they spent so much time getting it back to new!!"),
  review("Makena Nyachae", "They set up, explained to me the process, advised me how to clean the couch going forward and were very respectful of my space as they were working."),
  review("Tee Jay", "Of course, my little one is already excited to jump back on the sofas and start the process of making them dirty all over again!"),
  review("Frances Allin", "Shared lots of good info on how to maintain as well. We are very happy with their service!"),
];

const road = [
  {
    place: "Ukraine",
    text: "This is where we're from. We made cleaning products there and sold them, wholesale and retail. So we know what's inside the bottle.",
    flag: <><path fill="#0057b7" d="M0 0h24v8H0z" /><path fill="#ffd700" d="M0 8h24v8H0z" /></>,
  },
  {
    place: "Germany",
    text: "We lived there for a while and picked up new ways of working. We also learned to do things in order and never skip a step.",
    flag: <><path fill="#111" d="M0 0h24v5.400H0z" /><path fill="#d00" d="M0 5.300h24v5.400H0z" /><path fill="#ffce00" d="M0 10.600h24V16H0z" /></>,
  },
  {
    place: "Canada",
    text: "This is home now. We studied sofa and carpet cleaning in depth here, and that's how SoftNest was born.",
    flag: <><path fill="#fff" d="M0 0h24v16H0z" /><path fill="#d52b1e" d="M0 0h6v16H0zM18 0h6v16h-6z" /><path fill="#d52b1e" transform="translate(6.600 2.600) scale(.45)" d="M21.790 13 16 16l1 2-4-.750V21h-2v-3.750L7 18l1-2-5.790-3 1-1-1-3.890L5.210 9l1-1L8.500 11.500l-.290-6 2 .5L12 2l1.790 4 2-.5-.290 6L17.790 8l1 1 3-.890-1 3.890z" /></>,
  },
];

const photos = "https://cdn.sanity.io/images/u0x0al83/prod/";

const homeCare = [
  {
    title: "We change our shoes",
    text: "Clean indoor shoes, every time. The street stays outside.",
    icon: "M3 8v9h18v-2c0-2-2-3-5-3.500L11 7l-2 2c-2 1-4 1-6-1ZM3 14h18M12 11l1.500-1.500",
  },
  {
    title: "We cover your floors",
    text: "Waterproof mats go down first, so your floors stay dry and clean.",
    icon: "M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11ZM9.500 14.500a2.500 2.500 0 0 0 2.500 2.500",
  },
  {
    title: "We share what we know",
    text: "We'll show you what to do with a fresh spill and how to keep your sofa clean for longer. Ask us anything!",
    icon: "M4 5h16v11h-9l-4 4v-4H4ZM8 9h8M8 12h5",
  },
  {
    title: "We leave you a little brochure",
    text: "It covers the most common cleaning mistakes, so a store-bought spray doesn't ruin a good sofa.",
    icon: "M12 6c-2-1.500-5-2-9-2v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2ZM12 6v14",
  },
];

const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: teamVideo.title,
  description: teamVideo.transcript,
  thumbnailUrl: absoluteUrl(teamVideo.poster),
  contentUrl: absoluteUrl(teamVideo.video),
  uploadDate: "2026-11-26T00:58:28Z",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${siteConfig.url}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About",
      item: `${siteConfig.url}/about/`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <div className="new-hero-root service-header">
        <SiteHeader />
      </div>

      <main id="main-content" className={styles.page}>
        <article>
          <header className={styles.hero}>
            <div className={`${styles.wrap} ${styles.heroGrid}`}>
              <div>
                <p className={styles.eyebrow}>About SoftNest</p>
                <h1>
                  Hi! We&rsquo;re <span>Andrey, Michael and David.</span>
                </h1>
                <p className={styles.intro}>
                  We&rsquo;re a small family business. We clean sofas, carpets and mattresses across the Greater Toronto
                  Area. We come as cleaners, and we like to leave as friends.
                </p>
                <div className={styles.actions}>
                  <a className={styles.primary} href={siteConfig.smsHref}>Text us, say hi</a>
                  <a href="#our-road">Read our story</a>
                </div>
                <p className={styles.stars}>
                  <Stars />
                  <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                    Every Google review so far is five stars
                  </a>
                </p>
              </div>
              <div className={styles.videoCard}>
                <WorkVideo item={teamVideo} showTitle={false} />
                <p className={`${styles.caption} ${styles.text}`}>
                  That&rsquo;s really us! Our customer in Milton liked our work so much that she made this video.{" "}
                  <Link href="/our-work/projects/carpets-stairs-sofa-cleaning-milton-customer-video/">See the whole job</Link>
                </p>
              </div>
            </div>
          </header>

          <section className={styles.road} aria-labelledby="our-road">
            <div className={styles.wrap}>
              <h2 id="our-road">How we got to your living room</h2>
              <ol>
                {road.map((stop) => (
                  <li key={stop.place}>
                    <svg width="60" height="40" viewBox="0 0 24 16" aria-hidden="true">{stop.flag}</svg>
                    <h3>{stop.place}</h3>
                    <p>{stop.text}</p>
                  </li>
                ))}
              </ol>
              <p className={`${styles.quote} ${styles.sum}`}>
                Ukrainian hard work, German order and Canadian kindness, all in one van.
              </p>
            </div>
          </section>

          <section className={styles.wrap} aria-labelledby="our-story">
            <div className={styles.split}>
              <figure className={styles.photo}>
                <Image
                  src="/images/about/david-cleaning-sofa-milton.webp"
                  alt="David in a SoftNest T-shirt cleaning a light sofa in Milton, with clean and still dirty fabric side by side"
                  width={1080}
                  height={1640}
                  unoptimized
                />
                <figcaption>This is David. See where he&rsquo;s already been?</figcaption>
              </figure>
              <div className={styles.text}>
                <h2 id="our-story">Your sofa is not a place for experiments</h2>
                <p>
                  We know how it goes. Something spills, you grab one spray, then another, then a trick from the
                  internet. You just wanted to save your sofa! We get it, and we never judge.
                </p>
                <p>
                  We used to make cleaning products ourselves, so we don&rsquo;t have to guess. We know what to use, when, and how much. And we remember who the sofa is for: the kids who nap on it, and the dog who&rsquo;s sure it&rsquo;s his.
                </p>
              </div>
            </div>
            <ul className={styles.know}>
              <li>
                <h3>Gentle with delicate fabrics</h3>
                <p>
                  One bottle for everything would be easier to carry! But delicate fabrics need their own care, so we
                  have four products just for them.
                </p>
              </li>
              <li>
                <h3>Something for every stain</h3>
                <p>
                  Milk, blood and pet accidents all need different care. So we bring several enzyme cleaners, and four
                  different whitening treatments too.
                </p>
              </li>
              <li>
                <h3>Only as much as it needs</h3>
                <p>We use the right product, in the right amount, and give it the time it needs to work.</p>
              </li>
            </ul>
          </section>

          <section className={`${styles.wrap} ${styles.split}`} aria-labelledby="our-tools">
            <div className={styles.text}>
              <h2 id="our-tools">Yes, we&rsquo;re a little crazy about our tools</h2>
              <p>
                We already had two good hand tools. Then we bought a third, because we wanted to clean your sofa even better. We never stop learning, and we keep adding special tools for small, tricky jobs.
              </p>
              <ul className={styles.tools}>
                <li><strong>$200+</strong> our regular hand tool</li>
                <li><strong>$200+</strong> a clear one, so you can see the dirt leave</li>
                <li><strong>~$1,000</strong> the newest one</li>
              </ul>
            </div>
            <figure className={styles.photo}>
              <Image
                src="/images/about/paint-stain-before-after-north-york.webp"
                alt="Green paint on a grey sofa in North York on the left, and the same spot clean with our new clear hand tool on the right"
                width={1200}
                height={900}
                unoptimized
              />
              <figcaption>Before and after, with our new tool</figcaption>
            </figure>
          </section>

          <section className={`${styles.wrap} ${styles.ready}`} aria-labelledby="our-load">
            <h2 id="our-load">Ready for whatever your sofa has seen</h2>
            <ul>
              <li><strong>38+</strong> cleaners and treatments, for all kinds of fabrics, stains and smells</li>
              <li><strong>100+ kg</strong> of equipment that we carry into your home</li>
              <li><strong>50+ kg</strong> more, waiting in the van just in case</li>
            </ul>
            <p>
              It&rsquo;s a good workout, and it means we don&rsquo;t have to say &ldquo;sorry, we don&rsquo;t have anything for that.&rdquo; Even when a stain surprises us, we almost always have the right thing with us.
            </p>
          </section>

          <section className={styles.promise} aria-labelledby="our-goal">
            <div className={`${styles.wrap} ${styles.text}`}>
              <h2 id="our-goal">We stay until it&rsquo;s right</h2>
              <p>
                We want you to love your sofa again, not just get the job done. If a stain is stubborn, we go over it again. If it takes longer, we stay longer. People say Ukrainians are hard workers, and we do our best to live up to that.
              </p>
              <p>
                That&rsquo;s why stains almost always come out, even old ones. The rare exception is fabric that the wrong product has already burned. If we see that, we&rsquo;ll tell you before we start.{" "}
                <Link href="/our-work/">See our real before-and-afters</Link>
              </p>
            </div>
          </section>

          <section className={`${styles.wrap} ${styles.home}`} aria-labelledby="your-home">
            <h2 id="your-home">We treat your home like a friend&rsquo;s home</h2>
            <div className={styles.homeGrid}>
              <figure className={styles.shoes}>
                <Image
                  src="/images/about/clean-stripe-indoor-shoes-milton.webp"
                  alt="A clean light path next to the dirty part of a sofa in Milton, with our indoor shoe on the mats below"
                  width={1080}
                  height={1920}
                  unoptimized
                />
                <figcaption>Spot our indoor shoe!</figcaption>
              </figure>
              <ul className={styles.care}>
                {homeCare.map((item) => (
                  <li key={item.title}>
                    <span>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={item.icon} />
                      </svg>
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={`${styles.wrap} ${styles.reviews}`} aria-labelledby="kind-words">
            <h2 id="kind-words">What people say after we leave</h2>
            <p>We read every review, and each one makes our day.</p>
            <ul>
              {reviews.map((item) => (
                <li key={item.name}>
                  <Stars />
                  <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                  <p>{item.name}, Google review</p>
                </li>
              ))}
            </ul>
            <p className={`${styles.text} ${styles.more}`}>
              <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer">Read all our Google reviews</a>
            </p>
          </section>

          <section className={styles.hello} aria-labelledby="say-hello">
            <div className={`${styles.wrap} ${styles.helloGrid}`}>
              <div>
                <h2 id="say-hello">Got a sofa that needs some love?</h2>
                <p>
                  Tell us what happened to it. Send a photo if you have one, and we&rsquo;ll write back with your price, tax included.
                </p>
                <p>Just need some advice about a stain? Write to us anyway. We&rsquo;re happy to help.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/quote/">Get a free quote</Link>
                  <a href={siteConfig.smsHref}>Text us</a>
                  <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
              </div>
              <figure className={styles.photo}>
                <Image
                  src={`${photos}32279f2ef9e6e5dcaee9e5e8290d68e030d68e32-1080x960.jpg?w=1080&fit=max&auto=format`}
                  alt="Light beige chair in Mississauga before and after: dark marks on the seat, then the same chair clean and even"
                  width={1080}
                  height={960}
                  unoptimized
                />
                <figcaption>Same chair, before and after</figcaption>
              </figure>
            </div>
          </section>

          <section className={`${styles.wrap} ${styles.cities}`} aria-labelledby="where-we-go">
            <h2 id="where-we-go">We&rsquo;re probably near you</h2>
            <ul>
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/location/${location.slug}/`}>{location.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>

      <SiteFooter />

      {[aboutSchema, videoSchema, breadcrumbSchema].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}
    </>
  );
}
