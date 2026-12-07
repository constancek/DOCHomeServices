import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { site } from '@/content/site';
import { locations } from '@/content/locations';
import { tanklessCopy } from '@/content/location-copy/tankless-water-heater';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Tankless Water Heaters',
  description: `Tankless water heater installs, repairs and yearly descaling across ${site.serviceArea}. Flat-rate prices approved first, same day on most calls.`,
  alternates: { canonical: '/services/tankless-water-heater/' },
}, { url: '/og/tankless-water-heater.png', width: 1200, height: 630, alt: 'Tankless water heater mounted on a wall' });

const signs = [
  'Inconsistent or fluctuating hot water, even after repairs',
  'Water that never gets fully hot or runs cold during use',
  'Error codes that keep returning or frequent system shutdowns',
  'Rising energy bills caused by declining efficiency',
  'Mineral buildup or scale issues that continue despite regular descaling',
  'Leaks coming from the unit or visible corrosion',
  'Repairs becoming more frequent or costly as the system ages',
  'The unit is over 15–20 years old and no longer meets your hot water needs',
];

const services = [
  'Tankless water heater installation',
  'Tankless water heater repair',
  'Water heater maintenance and tune-ups',
  'Replacement of tank water heaters with tankless systems',
];

const benefits = [
  'Endless hot water for showers, laundry, and dishes',
  'More energy-efficient operation that can help save money',
  'No stored water sitting in a tank all day',
  'Longer lifespan than a standard tank water heater',
  'Compact size that frees up space',
  'Lower risk of leaks from a tank failure',
];

const repairIssues = [
  'Scale buildup in the heat exchanger',
  'Sensor or ignition problems',
  'Electrical issues in electric units',
  'Gas supply or gas line concerns',
  'Reduced flow rate affecting heating performance',
];

const repairIf = [
  'The system is under 10 years old',
  'The issue is limited and repairable',
  'Hot water output is still consistent',
  'Maintenance has been routine',
];

const replaceIf = [
  'Repairs are happening more often',
  'Hot water demand has increased',
  'Efficiency has declined over time',
  'Repair costs are close to the cost of replacement',
  'You want to upgrade to a more energy-efficient model',
];

const tuneUp = [
  'Flushing the system to remove scale',
  'Inspecting the heat exchanger',
  'Testing sensors and safety controls',
  'Verifying flow rate and temperature output',
];


const faqs = [
  { q: 'What is a tankless water heater, and how does it work?', a: 'Instead of storing hot water in a tank, a tankless unit heats water on demand as it flows through a heat exchanger. That means endless hot water and none of the standby energy loss that comes from keeping a tank hot all day.' },
  { q: 'How long does a tankless water heater last?', a: 'With routine maintenance, a tankless system often lasts 15–20 years, roughly double the lifespan of a standard tank water heater.' },
  { q: 'Do tankless water heaters need regular maintenance?', a: 'Yes. An annual flush to remove scale keeps the unit efficient and protects its warranty, and it matters even more in hard-water areas, which is much of the region.' },
  { q: 'How much space does a tankless water heater require?', a: 'Very little. The unit mounts on a wall and is roughly the size of a small suitcase, freeing up the floor space a bulky tank used to take.' },
  { q: 'What is involved in installing a tankless water heater?', a: 'We size the unit to your household’s demand, handle any gas, electrical, or venting upgrades it needs, mount and connect it, then test for proper flow and temperature before we finish.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Tankless Water Heater Services',
  description: 'Tankless water heater installation, repair, replacement, and maintenance.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Plumbing', item: `${site.url}/services/plumbing/` },
    { '@type': 'ListItem', position: 4, name: 'Tankless Water Heaters', item: `${site.url}/services/tankless-water-heater/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
          <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
          {i}
        </li>
      ))}
    </ul>
  );
}

export default function TanklessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Tankless Water Heaters in ${site.serviceArea}`}
        image="/services/tankless-hero.webp"
        imageAlt="Tankless water heater mounted on a wall"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Tankless Water Heaters' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Tankless Water Heater Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Tankless water heater service across {site.serviceArea} usually starts with scale. Greater
            Cincinnati Water Works reports hardness of 126 to 140 mg/L, about 7 to 8 grains per gallon,
            and those minerals coat the heat exchanger until the unit throws an error code or the water
            runs lukewarm. A yearly descaling flush keeps that in check, and a well kept unit often
            lasts 15 to 20 years. When a unit does need replacing, we size the new system to the
            fixtures you run at once, so it keeps up with a shower and the dishwasher together, and we
            give you a flat-rate price before we start.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Tankless Water Heaters
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A tankless water heater heats water on demand instead of storing it, giving your home
            endless hot water and lower energy bills. {site.name} installs, repairs, and maintains
            tankless systems across {site.serviceArea}, working with every major brand and sizing each
            system to your home’s real demand.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            The work ranges from upgrading a home from a tank, to tracking down an error code, to
            keeping a healthy unit running with a tune-up. The size of the job changes, but the way we
            price it does not: every job comes with upfront, flat-rate pricing you approve before we
            start.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need a new tankless (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/tankless-unit.webp)' }}
            role="img"
            aria-label="Tankless water heater unit"
          />
          <div>
            <h2 className="section-title">
              Signs You Need a New Tankless Water Heater
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Common signs it may be time for a new tankless water heater:
            </p>
            <ul className="mt-4 space-y-1.5">
              {signs.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              If several of these are happening at once, replacement is often more cost-effective than
              continued repairs.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Comprehensive services (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Comprehensive Tankless Water Heater Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A tankless water heater heats water only as it passes through, so its installation
              and upkeep take more care than a standard tank. {site.name} provides full-service
              support to keep your system operating safely and efficiently, and our services
              include:
            </p>
            <ul className="mt-4 space-y-1.5">
              {services.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Because the same unit can need any of these over its life, each service is aimed at how
              the heater performs today, how safely it runs and how reliably it lasts for years after.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Plumber discussing tankless water heater options with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="tankless-water-heater" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Tankless water heater service in {site.serviceArea}?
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
          <h2 className="section-title text-brand-700">Benefits of Switching to a Tankless Water Heater</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Traditional tank water heaters store a limited amount of hot water, and once it runs
            out, you wait for the tank to refill and reheat before the next shower. Tankless
            models avoid that wait by working differently: water flows through a heat exchanger
            and the system heats it instantly as it passes. Because nothing is stored, that
            design delivers endless hot water and avoids the energy loss that happens when
            stored water cools between uses.
          </p>
          <BulletList items={benefits} />
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Those benefits depend on sizing, and both gas and electric tankless models perform well
            when they are sized properly. Our technicians evaluate flow rate, household demand and
            utility access before choosing a unit, so the system heats water efficiently without
            strain.
          </p>

          {/* Repair */}
          <h2 className="mt-12 section-title text-brand-700">Tankless Water Heater Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            When a water heater has an issue, it affects your entire home, since every shower, sink and
            appliance draws from the same unit. Temperature changes, error codes or reduced hot water
            output are the signs that the system needs attention, and behind them we most often find
            these common repair issues:
          </p>
          <BulletList items={repairIssues} />
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Each of these tends to get worse the longer the unit keeps running with it, so prompt
            repairs protect energy efficiency and help prevent larger system failures.
          </p>

          {/* Repair or replace */}
          <h2 className="mt-12 section-title text-brand-700">Repair or Replace?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Deciding whether to repair or replace your system depends on its age, performance, and
            repair history.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="card">
              <h3 className="font-display text-base font-extrabold text-brand-700">Repair may make sense if…</h3>
              <ul className="mt-3 space-y-1.5">
                {repairIf.map((r) => (
                  <li key={r} className="flex gap-2 text-base text-ink/75">
                    <Icon name="check" className="mt-0.5 h-4 w-4 flex-shrink-0 text-lime-500" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-display text-base font-extrabold text-brand-700">Replacement may be better if…</h3>
              <ul className="mt-3 space-y-1.5">
                {replaceIf.map((r) => (
                  <li key={r} className="flex gap-2 text-base text-ink/75">
                    <Icon name="check" className="mt-0.5 h-4 w-4 flex-shrink-0 text-pink-500" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            If your unit leans toward the replacement column, replacing it before it fails reduces
            downtime and unexpected expenses. To help you make that call, we walk you through the cost,
            the long-term savings and your financing options.
          </p>

          {/* Tune-ups */}
          <h2 className="mt-12 section-title text-brand-700">Tankless Water Heater Tune-Ups</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Regular maintenance keeps a tankless system running efficiently. Without routine service,
            mineral buildup can restrict flow and reduce heating performance. A professional tune-up
            includes:
          </p>
          <BulletList items={tuneUp} />
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Done on a routine schedule, those checks keep scale from building up again, which helps
            extend system life and maintain your warranty coverage.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">
            Why Choose {site.name} for Tankless Water Heater Services
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A tankless unit only performs well when it is sized to your household’s demand and
            the gas or electrical supply can keep up with it at full fire. Getting that right
            covers the install, and keeping it right afterward is mostly about scale: hard water
            leaves it behind across much of the region, and an annual flush clears it out.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Tankless Water Heater FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Schedule Tankless Water Heater Service Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              For installation, repair or maintenance, we give clear guidance and dependable
              service, with financing options available. Call now or request an estimate.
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

      <ServiceSections service="tankless-water-heater">
        {/* Tankless water heaters by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Tankless water heaters by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install, repair, and maintain tankless systems across {site.serviceArea}:{' '}
              {locations.filter((l) => tanklessCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on hard water and the homes in your area.
            </p>
            <NeighborhoodLinks copy={tanklessCopy} basePath="/services/tankless-water-heater" linkPrefix="Tankless water heaters" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
