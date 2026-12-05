import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { recessedLightingCopy } from '@/content/location-copy/recessed-lighting';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Recessed Lighting Installation',
  description: `Recessed lighting installation across ${site.serviceArea} from ${site.name}: clean, even ceiling lighting for kitchens, hallways, living rooms, and basements by licensed electricians.`,
  alternates: { canonical: '/services/recessed-lighting' },
});

const signs = [
  'Dark areas in kitchens, hallways, or living rooms',
  'Rooms that rely heavily on lamps',
  'Uneven lighting across counters or work areas',
  'Outdated ceiling light fixtures',
  'A desire for a cleaner ceiling design',
];

const process = [
  'Reviewing the room layout and ceiling structure',
  'Planning the placement of recessed lights',
  'Selecting the correct recessed light can installation type',
  'Safely connecting electrical wiring',
  'Installing each recessed light fixture',
  'Testing brightness and system safety',
];

const proEnsures = [
  'Safe electrical wiring connections',
  'Proper spacing between recessed lights',
  'Secure recessed light can installation',
  'Compliance with electrical safety codes',
  'Reliable long-term lighting performance',
];

const benefits = [
  'Clean, modern ceiling design',
  'Even light distribution across kitchens and living areas',
  'Improved indoor lighting for cooking, reading, and daily activities',
  'Flexible placement for cabinet lighting or accent lighting',
  'Energy-efficient LED lighting options',
  'Long-lasting fixtures that require fewer bulb replacements',
];



const faqs = [
  { q: 'Can recessed lights be used in bathrooms or damp areas?', a: 'Yes. Some recessed lighting fixtures are designed for bathrooms and damp spaces when installed properly.' },
  { q: 'Do I need an electrician or can I DIY?', a: 'Swapping a trim or a bulb is yours to do. Cutting new holes is where it changes: the housing has to be rated for contact with insulation if there is insulation above it, a fire-rated ceiling cannot simply be cut into, and new fixtures usually mean a new circuit or at least a load check. That part is an electrician and, in most jurisdictions here, a permit.' },
  { q: 'How much does recessed lighting installation typically cost?', a: 'Costs depend on the number of fixtures, ceiling access, and the electrical work required.' },
  { q: 'Can recessed lighting increase home value?', a: 'It can help, though not the way a kitchen or bathroom does. What buyers notice is a room that is well lit and looks current, and recessed lighting gives you both without taking up floor or wall space. Treat it as a comfort upgrade that shows well rather than money you get back.' },
  { q: 'How long do recessed LED lights last?', a: 'LED recessed lights typically last many years and use less electricity than traditional bulbs.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Recessed Lighting Installation',
  description: 'Recessed lighting installation for kitchens, hallways, living rooms, and basements.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Electrical', item: `${site.url}/services/electrical/` },
    { '@type': 'ListItem', position: 4, name: 'Lighting', item: `${site.url}/services/lighting/` },
    { '@type': 'ListItem', position: 5, name: 'Recessed Lighting', item: `${site.url}/services/recessed-lighting/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function RecessedLightingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Recessed Lighting Installation in ${site.serviceArea}`}
        image="/services/recessed-hero.webp"
        imageAlt="Living room with recessed ceiling lighting"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Recessed Lighting' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros, one paragraph */}
          <h2 className="section-title text-brand-700">
            Local Recessed Lighting Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Recessed lighting across {site.serviceArea} is mostly about what sits above the
            ceiling. Each housing has to be rated for contact with any insulation above it, and
            a fire-rated ceiling can’t be cut into without a plan. Once the ceiling checks out,
            the lights still need power, and new ones usually mean a new circuit or a load check,
            along with a permit in most jurisdictions here. Where each can goes matters as much
            as how it is wired, because cans set too far apart leave shadows between them. A new
            trim or bulb is yours to do, but when a job calls for new holes, we mark that layout
            on the ceiling and agree the price before cutting.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Recessed Lighting Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Recessed lighting is an easy way to brighten your home, because the fixtures sit
            inside the ceiling instead of hanging from it. That keeps the room looking clean and
            modern while still giving strong light, with no large or hanging fixtures in the
            way.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides recessed lighting installation for homeowners across {site.serviceArea}.
            Our expert electricians install lighting systems designed to improve{' '}
            <Link href="/services/indoor-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              indoor lighting
            </Link>{' '}
            in kitchens, hallways, living rooms, and basements.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Many homeowners upgrade to recessed lighting when replacing older ceiling fixtures,
            because one fixture in the middle of the ceiling leaves the corners and counters in
            its own shadow. Several recessed lights spread evenly across the room instead, which
            helps eliminate those shadows.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you want to install recessed lights in a new room or replace outdated fixtures, our
            team provides safe and reliable lighting installation.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need recessed lighting (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/recessed-signs.webp)' }}
            role="img"
            aria-label="Kitchen with recessed ceiling downlights"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Recessed Lighting in Your Home
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many homes still rely on older ceiling lights that do not distribute light well. Recessed
              lighting improves brightness and creates more balanced lighting. You may want recessed
              lighting installation if you notice:
            </p>
            <ul className="mt-4 grid gap-1.5">
              {signs.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Recessed lighting works well in kitchens, bathrooms, basements, and many other rooms in the
              home.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Recessed Lighting Installation Service Pros
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Recessed Lighting Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Installing recessed lighting requires planning and careful electrical work, and much of
              that planning goes into spacing, since lights set at the right distance apart distribute
              light evenly across the room. Our installation process includes:
            </p>
            <ul className="mt-4 grid gap-1.5">
              {process.map((p) => (
                <li key={p} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Professional installation helps ensure each light fixture is secure and properly placed.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician planning a recessed lighting layout"
          />
        </div>
      </section>

      <ServiceReviews service="recessed-lighting" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Brighten your rooms with recessed lighting.
          </h2>
          <a
            href={site.primaryPhone.href}
            className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600"
          >
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      {/* Long-form content */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Cost to Install Recessed Lighting</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The cost to install recessed lighting depends on several factors, and the main three are
            the number of fixtures, how easy the ceiling is to get into and how much electrical wiring
            has to be run to reach them, since each one changes the final price.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Ceiling access is where timing comes in. Installing recessed lights during a renovation is
            often easier because ceilings may already be open, while adding fixtures to a finished
            ceiling may require additional electrical work to fish wire between the joists. Either way,
            during your consultation our electricians evaluate the room and recommend the number of
            fixtures needed for balanced lighting, which is the figure the price is built on.
          </p>

          {/* Pro vs DIY */}
          <h2 className="mt-12 section-title text-brand-700">Why You Need Professional Installation and Not DIY</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Some homeowners attempt to install recessed lights on their own, but the job
            involves electrical wiring as well as cutting into and changing the ceiling.
            Professional electricians know how to handle both safely: they protect the existing
            wiring above the ceiling and make sure each fixture is held securely in place.
            Working with expert electricians helps ensure:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {proEnsures.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Professional installation helps prevent uneven lighting and electrical issues.
          </p>

          {/* Benefits */}
          <h2 className="mt-12 section-title text-brand-700">Recessed Lighting Benefits</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Recessed lighting offers several advantages over traditional ceiling fixtures. Because the
            lights sit inside the ceiling, they provide strong lighting without taking up visual space.
            Benefits include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Many homeowners choose recessed lighting because it makes rooms feel brighter and more open.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Recessed Lighting Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Recessed lights look simple from below, but the real work is in the ceiling: running
            new wiring and spacing the cans so the room lights evenly. That part is ours, while
            swapping a trim or a bulb afterward is yours to do.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Recessed Lighting FAQs</h2>
          <div className="mt-4">
            <Accordion
              items={faqs.map((f) => ({
                title: f.q,
                body: <p className="text-[17px] leading-relaxed text-ink/75">{f.a}</p>,
              }))}
              defaultOpen={0}
            />
          </div>

          {/* Bottom CTA */}
          <div className="mt-24 rounded-3xl bg-blue-section px-6 pb-7 pt-6 text-center text-white sm:mt-32 sm:px-8">
            <img
              src="/van-cutout.webp"
              width={800}
              height={346}
              alt="Degree of Comfort service van"
              loading="lazy"
              className="mx-auto -mt-[86px] mb-3 h-auto w-72 drop-shadow-xl sm:-mt-[107px] sm:w-96"
            />
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your Recessed Lighting Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If your ceilings need cleaner, brighter light, {site.name} installs recessed
              lighting across {site.serviceArea}. Call now or request an estimate to get your
              rooms on the schedule.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={site.primaryPhone.href} className="btn-pink text-base">
                <Icon name="phone" className="h-5 w-5" />
                Call {site.primaryPhone.number}
              </a>
              <Link href="/request-estimate/" className="btn-outline border-white">
                Request an Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceSections service="recessed-lighting">
        {/* Recessed lighting by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Recessed lighting by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install recessed lighting across {site.serviceArea},{' '}
              {locations.filter((l) => recessedLightingCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and rooms in your area.
            </p>
            <NeighborhoodLinks copy={recessedLightingCopy} basePath="/services/recessed-lighting" linkPrefix="Recessed lighting" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
