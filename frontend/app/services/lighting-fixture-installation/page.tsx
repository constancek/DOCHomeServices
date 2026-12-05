import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { lightingFixtureCopy } from '@/content/location-copy/lighting-fixture-installation';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Light Fixture Installation',
  description: `Light fixture installation across ${site.serviceArea} from ${site.name}: kitchen, bathroom, dining, pendant, and ceiling fixtures installed and replaced by licensed electricians.`,
  alternates: { canonical: '/services/lighting-fixture-installation' },
});

const types = [
  'Bathroom light fixtures designed for mirrors and vanity areas',
  'Kitchen light fixtures that provide strong task lighting',
  'Dining room light fixtures that highlight tables and gathering spaces',
  'Ceiling-mounted lighting fixtures for bedrooms and living rooms',
  'Pendant lights for kitchen islands and counters',
  'Wall-mounted fixtures for hallways and entryways',
];

const process = [
  'Reviewing the room layout and lighting needs',
  'Safely removing existing fixtures when needed',
  'Preparing electrical connections for the new fixture',
  'Installing the light fixture securely',
  'Testing brightness and switch operation',
  'Confirming the installation meets electrical safety standards',
];

const ledBenefits = [
  'Lower energy consumption',
  'Longer bulb lifespan',
  'Consistent brightness',
  'Reduced heat output',
  'Fewer bulb replacements over time',
];

const designSpaces = [
  'Kitchens that require strong task lighting',
  'Dining rooms where lighting highlights the table area',
  'Living rooms that benefit from layered lighting',
  'Hallways and entryways that need improved visibility',
];



const faqs = [
  { q: 'What types of lighting fixtures do you install?', a: 'We install many types of fixtures including bathroom light fixtures, kitchen light fixtures, dining room light fixtures, ceiling lights, and wall-mounted lighting.' },
  { q: 'Can you replace existing lighting fixtures?', a: 'Yes. Our electricians provide light fixture replacement services for outdated or damaged fixtures.' },
  { q: 'Do you offer energy-efficient lighting options?', a: 'Yes. Many modern lighting fixtures support LED bulbs that provide strong brightness while using less electricity, so a new fixture can light a room well and still cost less to run than the one it replaces.' },
  { q: 'How long will light fixture installation take?', a: 'Most installations can be completed during a single service visit, depending on the number of fixtures and electrical connections involved.' },
  { q: 'Should you DIY or hire a professional to install light fixtures?', a: 'Replacing a light for a similar one on an existing box is a reasonable DIY job if you are confident at the panel. Call someone when the box is not rated for the weight (a heavy fixture or anything with a fan needs a fan-rated box, not a standard one), when there is no ground wire in an older ceiling, or when you are adding a fixture where none existed. That last one needs a permit in most jurisdictions here.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Light Fixture Installation',
  description: 'Light fixture installation and replacement, including kitchen, bathroom, dining, pendant, and ceiling fixtures.',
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
    { '@type': 'ListItem', position: 5, name: 'Light Fixture Installation', item: `${site.url}/services/lighting-fixture-installation/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function LightingFixtureInstallationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Light Fixture Installation in ${site.serviceArea}`}
        image="/services/fixture-hero.webp"
        imageAlt="Pendant light fixtures over a kitchen island"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Light Fixture Installation' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros, one paragraph */}
          <h2 className="section-title text-brand-700">
            Local Light Fixture Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Light fixture installation across {site.serviceArea} depends on the box the fixture
            hangs from, because that box carries both the weight and the wiring. A heavy fixture
            or anything with a fan needs a fan-rated box, and older ceilings often have no ground
            wire, which has to be sorted before some fixtures go up. Placement brings its own
            rule, since adding a light where none existed needs a permit in most jurisdictions
            here. Swapping like for like on an existing box is a reasonable DIY job if you are
            confident at the panel, and for anything past that we check the box and price the
            job first.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Light Fixture Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Lighting affects how every room in your home looks and feels. The right fixture improves
            visibility, highlights design features, and makes everyday activities easier.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides light fixture installation for homeowners across {site.serviceArea}. Our
            electricians install a wide range of{' '}
            <Link href="/services/lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              lighting
            </Link>{' '}
            designed for kitchens, bathrooms, dining rooms, hallways, and living areas.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Many homeowners upgrade their{' '}
            <Link href="/services/indoor-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              indoor lighting
            </Link>{' '}
            when replacing outdated fixtures or renovating a room, since the old fixture is
            coming down at that point anyway. A modern replacement gives the room better
            brightness, improved energy efficiency, and more flexible design choices.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you are installing a new fixture or replacing an older one, our electricians make sure
            the installation is completed safely and connected properly to your electrical system.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Types of light fixtures (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/fixture-types.webp)' }}
            role="img"
            aria-label="Dining room with a decorative light fixture"
          />
          <div>
            <h2 className="section-title">
              Types of Light Fixtures We Install
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Different rooms require different types of lighting. Some fixtures provide general room
              lighting, while others focus light on specific areas. Our electricians install a variety of
              lighting fixtures designed to improve both function and appearance. Common installations
              include:
            </p>
            <ul className="mt-4 grid gap-1.5">
              {types.map((t) => (
                <li key={t} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many homeowners combine multiple fixture types in the same room, so each one
              handles a different job. A kitchen may include overhead lighting for the whole
              room along with pendant fixtures above the island. Layering light this way
              improves visibility and adds visual interest.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Lighting Fixture Installation Service Pros
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Light Fixture Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Installing a lighting fixture involves more than attaching it to the ceiling,
              because a fixture only runs safely when the wiring is right and the mounting is
              secure. Our electricians follow a simple process so every installation is done
              correctly, and it includes:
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
              Careful installation helps ensure your new lighting works reliably and distributes light
              evenly throughout the room.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician planning a light fixture installation"
          />
        </div>
      </section>

      <ServiceReviews service="lighting-fixture-installation" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Installing or replacing a light fixture?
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
          <h2 className="section-title text-brand-700">Energy-Efficient Light Fixture Options</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Many homeowners are upgrading to fixtures designed for better energy efficiency. Modern
            lighting often uses{' '}
            <Link href="/services/led-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              LED bulbs
            </Link>{' '}
            that produce bright illumination while using less electricity.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            LED lighting also lasts significantly longer than traditional bulbs, which means fewer
            replacements and lower long-term lighting costs. Energy-efficient fixtures also produce less
            heat, so they can make indoor spaces more comfortable while still providing strong light.
            Benefits of LED lighting include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {ledBenefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Upgrading lighting fixtures is one of the simplest ways to improve your home’s lighting
            efficiency.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Light Fixture Financing Options</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Lighting upgrades often reach several rooms at once, and when a project grows that
            large, financing options make it easier to manage.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} offers financing options that let homeowners upgrade lighting fixtures without
            paying the full cost upfront. Our team can explain available financing options and help you
            choose a plan that fits your budget.
          </p>

          {/* Design services */}
          <h2 className="mt-12 section-title text-brand-700">Light Fixture Design Services</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Good lighting design balances the light across a home, and placing fixtures properly
            gets rid of dark areas and makes everyday spaces easier to see in. Our electricians
            help homeowners choose lighting fixtures that match the style of the house and still
            give practical light where it is needed, and that kind of planning helps most in
            spaces such as:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {designSpaces.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Thoughtful lighting design helps your home feel brighter and more welcoming.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Light Fixture Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Swapping a light for a similar one on an existing box is a fair DIY job. The work
            changes when a heavy fixture or fan needs a rated box, the ceiling has no ground
            wire, or it’s a brand-new location, and that is when to call us.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Light Fixture Installation FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Light Fixture Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              {site.name} installs and replaces light fixtures across {site.serviceArea}, so if
              you have a new fixture ready to go up or an old one that needs swapping, call now
              or request an estimate.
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

      <ServiceSections service="lighting-fixture-installation">
        {/* Light fixture installation by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Light fixture installation by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install and replace light fixtures across {site.serviceArea}:{' '}
              {locations.filter((l) => lightingFixtureCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes in your area.
            </p>
            <NeighborhoodLinks copy={lightingFixtureCopy} basePath="/services/lighting-fixture-installation" linkPrefix="Light fixture installation" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
