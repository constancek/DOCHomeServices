import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { garageLightingCopy } from '@/content/location-copy/garage-lighting';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Garage Lighting Installation',
  description: `Garage lighting installation across ${site.serviceArea} from ${site.name}: durable LED garage lights and exterior fixtures installed by licensed electricians for bright, usable space.`,
  alternates: { canonical: '/services/garage-lighting' },
});

const signs = [
  'Dark areas around shelving or storage spaces',
  'One ceiling light that does not illuminate the entire garage',
  'Flickering or outdated garage light fixtures',
  'Poor visibility when working on projects or tools',
  'Exterior garage lights that no longer brighten the driveway',
  'Lighting that makes it hard to see near walls or corners',
];

const process = [
  'Evaluating the garage layout and existing electrical setup',
  'Recommending lighting placement for even coverage',
  'Selecting durable garage light fixtures',
  'Installing LED garage lights or other lighting solutions',
  'Connecting wiring safely and testing system performance',
  'Confirming the installation meets electrical safety standards',
];

const fixtures = [
  'Ceiling-mounted garage lights',
  'LED panel lighting',
  'Shop-style lighting fixtures',
  'Utility lighting for work areas',
  'Motion-activated garage lights',
  'Exterior garage lights for driveways and entry points',
];



const faqs = [
  { q: 'Why should I upgrade my garage lighting?', a: 'Because most garages were given one fixture in the middle of the ceiling, which puts your own shadow over whatever you are working on. The fix is usually more fixtures spread out rather than one brighter one. If you are also adding outlets for tools, doing both at once saves a second visit and a second permit.' },
  { q: 'What are the best lighting options for garages?', a: 'LED shop-style fixtures are the best choice, with one detail worth checking before you buy: in an unheated garage, some LED fixtures have a minimum starting temperature and will flicker or refuse to light on a cold January morning, so look for a cold-rated fixture. For color, around 4000K reads clean and workshop-like without the blue cast of higher numbers.' },
  { q: 'Can garage lighting make the garage safer?', a: 'Yes. Proper lighting helps reduce shadows and improves visibility around tools, equipment, and entry areas, so a cord on the floor or the step up into the house is easy to see before anyone trips on it.' },
  { q: 'How long does a typical garage lighting installation take?', a: 'Most garage lighting installations can be completed within a few hours, depending on the number of fixtures and wiring needed.' },
  { q: 'How can I maintain my garage lighting after installation?', a: 'Very little. Wipe the dust off the lenses once in a while, because a garage generates more of it than any other room. Beyond that, integrated LED fixtures have no bulb to replace, so when the light finally fails you swap the whole unit, which is worth knowing before you buy fixtures nobody stocks parts for.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Garage Lighting Installation',
  description: 'Garage lighting installation, including LED garage lights, shop-style fixtures, and exterior garage lighting.',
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
    { '@type': 'ListItem', position: 5, name: 'Indoor Lighting', item: `${site.url}/services/indoor-lighting/` },
    { '@type': 'ListItem', position: 6, name: 'Garage Lighting', item: `${site.url}/services/garage-lighting/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function GarageLightingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Garage Lighting Installation in ${site.serviceArea}`}
        image="/services/garage-hero.webp"
        imageAlt="Brightly lit garage workshop interior"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Indoor Lighting', href: '/services/indoor-lighting' },
          { label: 'Garage Lighting' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros, one paragraph */}
          <h2 className="section-title text-brand-700">
            Local Garage Lighting Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Garage lighting across {site.serviceArea} usually means replacing the one ceiling
            fixture with several spread out, so your shadow stops landing on the workbench. In
            an unheated garage the fixture also has to start in the cold, which is harder than
            it sounds: NOAA’s 1991 to 2020 normals put the January low at CVG around 23°F, and
            some LED fixtures flicker or won’t light below their rated temperature, so we fit
            ones rated for that cold. If all you need is more light from the existing socket, a
            brighter LED bulb is something you can do yourself. Adding new wired fixtures is the
            electrician’s part of the job, and that work gets a flat-rate price you see first.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Garage Lighting Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} installs garage lighting for homeowners across {site.serviceArea}. Our
            electricians install durable garage light fixtures designed to brighten parking areas,
            workbenches, and storage spaces.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Many homeowners upgrade lighting when the garage becomes more than a place to park.
            Once it holds hobbies, tool storage, a home gym or a workshop bench, the lighting
            that was enough for parking falls short, and strong lighting makes those activities
            easier and safer.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you need{' '}
            <Link href="/services/led-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              LED garage lights
            </Link>{' '}
            inside the space or exterior garage lighting around the driveway, our team installs systems
            designed for reliable performance.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need new garage lighting (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/garage-signs.webp)' }}
            role="img"
            aria-label="LED shop lighting on a garage ceiling"
          />
          <div>
            <h2 className="section-title">
              Signs You Are in Need of New Garage Lighting
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many homes still use older garage lights that do not provide enough brightness. When
              lighting is weak or uneven, everyday tasks in the garage become more difficult. You may
              want to upgrade your garage lighting if you notice:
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
              Upgrading your lighting helps create a brighter and more usable garage.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Garage Lighting Service Pros
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Garage Lighting Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Every garage lighting installation starts with reviewing how the garage is used,
              because a space where you mainly park vehicles needs different light than one used
              for storage, projects or equipment. Once we know which kind of garage you have, our
              installation process includes:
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
              Proper fixture placement helps eliminate shadows and ensures the lighting reaches the
              entire space.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician planning a garage lighting layout"
          />
        </div>
      </section>

      <ServiceReviews service="garage-lighting" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Brighten every corner of your garage.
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
          <h2 className="section-title text-brand-700">LED Garage Light Options</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <Link href="/services/led-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              LED garage lights
            </Link>{' '}
            are one of the most popular upgrades for garages today. They produce strong brightness while
            using less electricity than older bulbs.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            LED lighting is especially useful in garages used as workspaces, where clear, bright
            lighting improves visibility when using tools, organizing storage or completing
            projects. The fixtures also last much longer than traditional bulbs, so you replace
            them far less often over time. For many homeowners the choice comes down to that mix
            of brightness, durability and energy efficiency.
          </p>

          {/* Exterior */}
          <h2 className="mt-12 section-title text-brand-700">Exterior Garage Lighting Is Available</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Exterior garage lighting helps illuminate areas around the garage door, driveway, and
            walkways. These fixtures make it easier to move around your property after dark.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Exterior garage lights also help when you park at night. A well-lit driveway cuts
            down the shadows and makes doors and steps easier to see, and our electricians
            install exterior garage lighting built to stand up to the weather while giving
            dependable light.
          </p>

          {/* Fixtures */}
          <h2 className="mt-12 section-title text-brand-700">Garage Light Fixtures We Install</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Garages require lighting that is bright, durable, and reliable. Our electricians install a
            variety of garage light fixtures designed to handle garage environments. Common fixtures
            include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {fixtures.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Each lighting fixture is selected based on the size of the garage and how the space is used.
          </p>

          {/* Safety */}
          <h2 className="mt-12 section-title text-brand-700">The Safety Benefits of Garage Lighting</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Proper garage lighting helps improve safety both inside and outside the space. Bright lighting
            makes it easier to see tools, equipment, and storage items, which reduces the risk of trips or
            accidents when moving around the garage.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Exterior garage lighting also improves visibility near driveways and entry doors. When these
            areas are well lit, it becomes easier to walk safely around the property at night. A
            well-planned lighting layout helps eliminate dark areas and keeps the garage safer to use.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Garage Lighting</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A single bulb in the middle of a garage leaves the workbench and corners in shadow, and
            fixing that takes planning, not just a brighter bulb. {site.name} electricians plan
            fixture placement for even coverage across the whole space, then install
            energy-efficient LED lights on safe, code-compliant wiring.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Garage Lighting FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your Garage Light Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Ready for a brighter garage? {site.name} installs garage lighting across {site.serviceArea}.
              Call now or request an estimate.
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

      <ServiceSections service="garage-lighting">
        {/* Garage lighting by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Garage lighting by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install garage lighting across {site.serviceArea}:{' '}
              {locations.filter((l) => garageLightingCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the garages and homes in your area.
            </p>
            <NeighborhoodLinks copy={garageLightingCopy} basePath="/services/garage-lighting" linkPrefix="Garage lighting" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
