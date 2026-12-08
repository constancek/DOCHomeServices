import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './Icon';
import TornEdge from './TornEdge';
import LogoMarquee from './LogoMarquee';
import VideoTestimonials from './VideoTestimonials';
import ReviewsSection from './ReviewsSection';
import EstimateForm from './EstimateForm';
import ServicesMenu from './ServicesMenu';
import { MapWidget } from './Sidebar';
import LocationVideoProof from './LocationVideoProof';
import LocationTeamPhotos from './LocationTeamPhotos';
import { videoForService } from '@/content/videoTestimonials';
import { site } from '@/content/site';
import { benefits, clubPerks, fundingPoints } from '@/content/home';
import { bookingLabels } from '@/content/bookingLabels';

// Shared marketing sections reused across the homepage and every interior page.
// `hideMarquee` lets a page that already shows the image strip (e.g. /reviews)
// suppress the duplicate one rendered here above Why Choose. `hideReviews` does
// the same for the review block on /reviews, which renders its own copy higher
// up the page.
export default function PageSections({
  hideMarquee = false,
  hideReviews = false,
  mobileServiceList = false,
  service,
}: {
  hideMarquee?: boolean;
  // Service slug on service pages, so the booking form heading names the service.
  service?: string;
  hideReviews?: boolean;
  // When set, the services menu is shown here on mobile only, just above the
  // Our Difference banner (collapsed). Used by pages whose sidebar menu is
  // hidden on mobile so it does not appear twice.
  mobileServiceList?: boolean;
}) {
  return (
    <>
      {mobileServiceList && (
        <section className="bg-white pb-12 pt-10 lg:hidden">
          <div className="container-page">
            <h2 className="m-center mb-4 font-display text-xl font-extrabold text-brand-700">
              Our Services
            </h2>
            <ServicesMenu />
          </div>
        </section>
      )}
      <OurDifferenceBanner />
      <IntroColumns />
      {!hideMarquee && (
        <section className="bg-white pb-4 sm:pb-12">
          <div className="container-page">
            <LogoMarquee />
          </div>
        </section>
      )}
      <WhyChoose />
      <VideoTestimonials />
      <TornEdge fill="#1f48c8" />
      <WorkStandsOut />
      <TrustedExperts />
      <GetFunding />
      <ComfortClub />
      <Community />
      {!hideReviews && <ReviewsSection showMarquee={false} />}
      <TornEdge fill="#1f48c8" />
      <BookAndContact service={service} />
    </>
  );
}

// Trimmed shared sections for BLOG pages only: "Why Choose", the reviews block,
// and the "Book Your Service Now!" + contact block (with its zigzag top
// edge).
export function BlogSections({ showVan = false }: { showVan?: boolean }) {
  return (
    <>
      <WhyChoose />
      <VideoTestimonials />
      <ReviewsSection showMarquee={false} />
      {showVan && <TrustedExperts />}
      <TornEdge fill="#1f48c8" />
      <BookAndContact />
    </>
  );
}

// Trimmed shared sections for service × neighborhood pages: no reviews and no
// repeated company blurbs, so each page's own local copy makes up more of it.
// Just the booking form; the video, awards and photo band sit higher up.
export function LocationSections({ neighborhood, seed }: { neighborhood: string; seed: string }) {
  return (
    <>
      <TornEdge fill="#1f48c8" />
      <BookAndContact neighborhood={neighborhood} seed={seed} service={seed} />
    </>
  );
}

// Shared closing sections for service master pages, using the location-page
// blocks instead of the homepage ones: the trade-matched customer video,
// the awards strip, the van/tech/team photo band, then the booking form.
// Anything passed as children (the page's "by neighborhood" links) renders
// below the form.
// Service pages place the review and photo blocks where location pages do:
// ServiceReviews after the pink band(s), ServicePhotoBand just above the FAQs.
// `withProof` puts both at the bottom instead, for pages without that layout.
export function ServiceSections({
  service,
  withProof = false,
  children,
}: {
  service: string;
  withProof?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      {withProof && (
        <>
          <ServiceReviews service={service} />
          <ServicePhotoBand />
        </>
      )}
      <BookAndContact service={service} />
      {children}
    </>
  );
}

// Trade-matched customer video plus the awards strip under it.
export function ServiceReviews({ service }: { service: string }) {
  return (
    <>
      <LocationVideoProof neighborhood="Cincinnati" video={videoForService(service)} />
      <section className="bg-cream pb-16">
        <div className="container-page">
          <LogoMarquee />
        </div>
      </section>
    </>
  );
}

// "Degree of Comfort in Cincinnati" band with the three framed photos.
export function ServicePhotoBand() {
  return <LocationTeamPhotos neighborhood="Cincinnati" />;
}

/* ─────────────── Our Difference banner ─────────────── */
export function OurDifferenceBanner() {
  return (
    <section className="cv-auto relative overflow-hidden bg-brand-900">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/our-difference.jpg)' }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/40"
        aria-hidden
      />
      <div className="container-page relative py-20">
        <div className="m-center max-w-2xl text-white">
          <h2 className="font-display text-4xl font-black leading-[1.05] text-pink-500 sm:text-5xl">
            Our Difference.
          </h2>
          <p className="m-left mt-5 text-base leading-relaxed text-white/90 sm:text-base">
            We believe one of life&rsquo;s greatest gifts is being part of a thriving community,
            surrounded by family and friends who share the same goals and dreams. We are fortunate to
            live and work across {site.serviceArea} and the surrounding Tri-State, communities that
            have welcomed and embraced us over the years. We are happy to give back through a variety
            of efforts, some very public and others totally private. We are a people-first company.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Intro columns ─────────────── */
export function IntroColumns() {
  const cols = [
    {
      icon: 'house' as const,
      title: 'What We Do',
      text: `At ${site.name}, it all starts with passion. We are a family-owned business, founded in ${site.founded}, specializing in heating, cooling, plumbing, and electrical service. With ${site.yearsExperience} years of experience and a team of certified residential technicians, we provide reliable service that homeowners can depend on.`,
    },
    {
      icon: 'pin' as const,
      title: 'Where We Serve',
      text: `We are proud to serve ${site.serviceArea} and the surrounding Tri-State communities. We love our region, which blends the warmth of happy small-town charm with the variety and excitement of big-city life.`,
    },
    {
      icon: 'star' as const,
      title: `Why Choose ${site.name}`,
      text: `Our expertly trained team is committed to quality work and customer satisfaction on every job. From upfront, flat-rate pricing to same-day service and a satisfaction guarantee, we earn our customers' trust one home at a time.`,
    },
  ];
  return (
    <section className="bg-white py-16">
      <div className="container-page grid gap-10 text-center md:grid-cols-3">
        {cols.map((col) => (
          <div key={col.title} className="flex flex-col items-center">
            <Icon name={col.icon} className="h-14 w-14 text-pink-500" />
            <h2 className="mt-5 font-display text-xl font-extrabold text-brand-700">{col.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{col.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── Why choose ─────────────── */
export function WhyChoose() {
  return (
    <section id="why" className="bg-blue-section pb-16 pt-10 sm:pt-16">
      <div className="container-page">
        {/* Mobile gets sentence case, centred, and a smaller size — the full
            uppercase headline runs to six lines on a phone. */}
        <h2 className="section-title mx-auto max-w-5xl text-balance text-center text-2xl text-white sm:text-4xl lg:text-[32px]">
          {`Why Choose ${site.name} as Your Residential HVAC, Plumbing & Electrical Contractors?`}
        </h2>

        {/* Benefits: one row of five on desktop */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((b) => (
            <li key={b.title} className="flex flex-col items-center rounded-2xl bg-white px-5 py-7 text-center shadow-card transition duration-300 hover:-translate-y-1">
              <span className="grid h-16 w-16 flex-shrink-0 place-items-center rounded-xl bg-pink-500 text-white">
                <Icon name={b.icon} className="h-8 w-8" />
              </span>
              <h3 className="mt-4 font-display text-[17px] font-extrabold text-brand-700">{b.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────── Work stands out ─────────────── */
export function WorkStandsOut() {
  return (
    <section className="cv-auto relative bg-blue-section pb-16 pt-12">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Branded shirt */}
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch">
          <img
            src="/orange-shirt.webp"
            alt="Degree of Comfort technicians in branded shirts"
            width={1000}
            height={714}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="m-center text-white">
          <h2 className="section-title">Our Work Stands Out</h2>
          <p className="mt-1 text-lg font-bold uppercase tracking-wide text-pink-400">
            Even more than our shirts
          </p>
          <p className="m-left mt-4 text-sm leading-relaxed text-brand-100">
            We are a local, family-owned plumbing and HVAC company built on showing up when we say we
            will, quoting the price before we start, and treating your home like our own. Our
            technicians are background-checked, factory-trained, and genuinely happy to help.
          </p>

          {/* Testimonial card */}
          <div className="m-left mt-6 rounded-2xl bg-white p-6 shadow-card">
            <h3 className="font-display text-lg font-extrabold text-brand-700">
              See What Our Happy Customers Say
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
              &ldquo;Our AC died during the first heat wave and they had it running again by early
              afternoon. Quoted the price first, no surprises on the bill. Friendly, fast, and
              clean.&rdquo;
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold text-brand-700">{site.rating}</span>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
              </div>
              <Link href="/reviews" className="btn-pink ml-auto px-5 py-2 text-xs">
                See All Reviews
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Trusted experts ─────────────── */
export function TrustedExperts() {
  return (
    <section className="cv-auto bg-white py-16">
      <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="m-center">
          <p className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-pink-500 max-sm:flex-col max-sm:justify-center">
            <Icon name="paw" className="h-5 w-5 max-sm:h-9 max-sm:w-9" />
            Spot Our Van Around Cincinnati
          </p>
          <h2 className="section-title text-brand-700">
            Your Trusted Plumbing, HVAC &amp; Electrical Experts in {site.serviceArea}
          </h2>
          <p className="m-left mt-4 text-sm leading-relaxed text-ink/70">
            From a midsummer AC breakdown to a slow drain that never quite clears, we handle the whole
            home with one trusted crew. Same-day service, upfront flat-rate pricing, and a clean job
            site every time. When something stops working, you get a licensed technician at the door,
            not a runaround.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-pink-500"
          >
            Explore Our Services
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="aspect-[5/3] overflow-hidden rounded-2xl ring-1 ring-brand-100">
          <img
            src="/van.webp"
            alt="Degree of Comfort service van"
            width={1100}
            height={475}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Get funding ─────────────── */
export function GetFunding() {
  return (
    <section className="cv-auto bg-white py-14">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="m-center">
          <h2 className="section-title text-brand-700">Get Funding Today!</h2>
          <Link href="/financing" className="btn-pink mt-5">
            See If You Qualify Today
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <ul className="m-list space-y-3">
          {fundingPoints.map((p) => (
            <li key={p} className="flex items-center gap-3 text-base font-semibold text-ink/80">
              <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-lime-500 text-white">
                <Icon name="check" className="h-4 w-4" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────── Comfort club ─────────────── */
export function ComfortClub() {
  return (
    <section className="cv-auto bg-blue-section">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[auto_1fr] lg:gap-16">
        <div className="m-center text-white">
          <h2 className="section-title">Comfort Club</h2>
          <ul className="m-list mt-6 space-y-3">
            {clubPerks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-base font-semibold">
                <span className="grid h-6 w-6 flex-shrink-0 place-items-center rounded-full bg-pink-500">
                  <Icon name="check" className="h-3.5 w-3.5 text-white" />
                </span>
                {perk}
              </li>
            ))}
          </ul>
          <Link href="/comfort-club" className="btn-pink mt-7">
            See If You Qualify Today
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="aspect-[16/10] lg:aspect-[16/9] overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20">
          <img
            src="/orange-club.webp"
            alt="Degree of Comfort Comfort Club members"
            width={1000}
            height={726}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Community ─────────────── */
export function Community() {
  return (
    <section className="cv-auto bg-white py-16">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="m-center">
          <h2 className="section-title text-brand-700">In the Community</h2>
          <p className="m-left mt-4 text-sm leading-relaxed text-ink/70">
            We believe a great local company is part of the neighborhood it serves. We sponsor youth
            sports, support local schools and food drives, and show up for the families around us the
            same way we show up for their homes. When you hire us, you are keeping good work and good
            people right here in the community.
          </p>
          <Link href="/about" className="btn-pink mt-6">
            About Our Team
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-card ring-1 ring-brand-100">
          <img
            src="/community-club.webp"
            alt={`The Degree of Comfort team, family owned since ${site.founded}`}
            width={1000}
            height={667}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Book + contact ─────────────── */
// Heading variants for neighborhood pages, picked from the page's seed
// (service + neighborhood), so pages for the same town or the same service
// mostly read differently.
const contactHeadings = [
  (n: string) => `Tell us what’s wrong in ${n}. We’ll take it from there.`,
  (n: string) => `Book a visit in ${n}. We’ll handle the rest.`,
  (n: string) => `Tell us what broke in ${n} and we’ll call you back.`,
  (n: string) => `Send us the details. We’ll get a tech to ${n}.`,
  (n: string) => `Let us know what’s wrong at your ${n} home.`,
  (n: string) => `Start your ${n} service call here.`,
];
// Same idea for service × neighborhood pages, naming the service too. `l` is
// the booking label from content/bookingLabels.ts ("Furnace Repair",
// "an Electrician"), so each line reads with any label.
const serviceContactHeadings = [
  (l: string, n: string) => `Need ${l} in ${n}? Start here.`,
  (l: string, n: string) => `Get ${l} in ${n}. We’ll handle the rest.`,
  (l: string, n: string) => `Request ${l} in ${n}. We’ll call you back.`,
  (l: string, n: string) => `Need ${l} in ${n}? Tell us what’s going on.`,
  (l: string, n: string) => `Schedule ${l} in ${n} here.`,
  (l: string, n: string) => `Line up ${l} in ${n} today.`,
];
const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

// Booking form beside contact copy. Neighborhood pages pass the neighborhood
// (and a seed) so the heading names it; everywhere else it uses the general
// wording. Same name, address and phone on every page is a basic local search
// signal.
export function BookAndContact({
  neighborhood,
  seed = '',
  service,
}: { neighborhood?: string; seed?: string; service?: string } = {}) {
  const office = site.offices[0];
  // The heading names the service (and the neighborhood on location pages).
  const label = service ? bookingLabels[service] : undefined;
  const heading =
    label && neighborhood
      ? serviceContactHeadings[hash(seed + neighborhood) % serviceContactHeadings.length](label, neighborhood)
      : label
        ? `Need ${label}? Tell us what’s going on.`
        : neighborhood
          ? contactHeadings[hash(seed + neighborhood) % contactHeadings.length](neighborhood)
          : 'Tell us what’s wrong. We’ll take it from there.';
  return (
    <section id="book" className="scroll-mt-44 bg-blue-section pb-16 pt-6">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Contact copy — sits straight on the blue, no card */}
        <div className="text-white lg:pt-6">
          <h2 className="text-balance font-display text-3xl font-black leading-[1.05] text-white sm:text-4xl">
            {heading}
          </h2>
          <a
            href={site.primaryPhone.href}
            className="mt-6 inline-flex items-center gap-3 font-display text-2xl font-extrabold text-white transition hover:text-pink-400"
          >
            <Icon name="phone" className="h-5 w-5 text-pink-400" />
            {site.primaryPhone.number}
          </a>
          <p className="mt-1 text-base text-brand-200">Call &middot; {site.hours}</p>
          <ul className="mt-6 space-y-3 text-base text-brand-100">
            <li>
              <a
                href={office.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-3 transition hover:text-white"
              >
                <Icon name="pin" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-400" />
                {office.full}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 break-all transition hover:text-white">
                <Icon name="mail" className="h-5 w-5 flex-shrink-0 text-pink-400" />
                {site.email}
              </a>
            </li>
          </ul>
          {/* Service-area map beside the form */}
          <div className="mt-8 max-w-md">
            <MapWidget />
          </div>
        </div>

        {/* Booking form — the real, GHL-linked estimate form (heading only differs) */}
        <EstimateForm heading="" />
      </div>
    </section>
  );
}
