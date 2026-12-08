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
import { waterHeaterRepairCopy } from '@/content/location-copy/water-heater-repair';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Water Heater Repair in Cincinnati & NKY',
  description:
    'Same-day water heater repair in Cincinnati and Northern Kentucky: no hot water, leaks, pilot and element problems, all major brands. Upfront pricing.',
  alternates: { canonical: '/services/water-heater-repair' },
});

const signs = [
  'No hot water or only cold water coming from taps',
  'Inconsistent water temperature during use',
  'A leaking water heater or moisture near the tank',
  'Rusty or discolored water',
  'Unusual noises like popping, banging, or rumbling',
  'The water heater not heating properly',
  'Pilot light issues or frequent system shutdowns',
];

const problems = [
  'Heating element failure in electric water heaters',
  'Gas burner, gas-flow, or ignition problems',
  'Thermostat problems causing uneven or cold water',
  'Pressure relief valve issues that lead to leaks',
  'Sediment buildup reducing heating efficiency',
  'Leaks from corrosion or worn fittings',
  'Tankless issues related to sensors or flow rate',
];


const faqs = [
  { q: 'Why is my water heater not producing hot water?', a: 'On an electric unit it is usually a failed heating element or thermostat; on a gas unit it is often a pilot, ignition, or gas-supply issue. On either kind, a tank thick with sediment can also struggle to heat, because the buildup sits between the heat and the water. We diagnose which of these it is and fix it.' },
  { q: 'What causes a leaking water heater?', a: 'Leaks come from a failing temperature-and-pressure relief valve, loose fittings, or corrosion inside the tank. A valve or fitting leak is usually a quick repair; a tank that is rusted through means it is time to replace.' },
  { q: 'How fast can you repair a water heater?', a: 'Most repairs are handled the same day (we carry common parts), and we are on call 7 days a week for emergencies like a leak or a total loss of hot water.' },
  { q: 'Do you repair gas and electric water heaters?', a: 'Yes. We repair gas, electric, and tankless water heaters on all major brands.' },
  { q: 'How do I know if I should repair or replace?', a: 'If the unit is under about 10 years old and the issue is isolated, a repair makes sense. If it is older, leaking from the tank, or failing repeatedly, replacement is usually the better long-term value, and we will tell you honestly which we would do.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Water Heater Repair',
  description: 'Repair of gas, electric, and tankless water heaters on all major brands.',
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
    { '@type': 'ListItem', position: 4, name: 'Water Heater Repair', item: `${site.url}/services/water-heater-repair/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function WaterHeaterRepairPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Water Heater Repair in ${site.serviceArea}`}
        image="/services/wh-hero.webp"
        imageAlt="Technician repairing a water heater"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Water Heater Repair' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Water Heater Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Water heater repair across {site.serviceArea} usually traces back to one part: a
            thermocouple or gas valve on a gas tank, a burned out element on an electric one, or a
            relief valve that drips. Scale is the other regular, since Greater Cincinnati Water Works
            reports hardness of 126 to 140 mg/L, and that buildup is often what wears those parts out
            early. When the trouble is a single part like these, the age of the unit decides the
            rest: if it is under about 10 years old and the fault is isolated, repair makes sense.
            Either way, you see the cause and the flat rate before a new part goes in.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Water Heater Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A tank leaking from the bottom keeps spilling into the basement until the cold
            supply is shut off, so a leak like that is the first kind of water heater emergency.
            The second is simply losing hot water, which is hardest on babies and older relatives
            who cannot wash or bathe in cold water. Winter raises the stakes on both, since NOAA
            normals count about 100 nights a year at or below freezing in Cincinnati, and a cold
            house with no hot water gets hard to live in quickly. For either one, most water
            heater emergencies get a technician the same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Water Heater Repair
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            When your water heater quits, it disrupts the whole house. {site.name} provides fast,
            reliable water heater repair across {site.serviceArea}, from no hot water and leaks to
            noises and pilot-light trouble, on gas, electric, and tankless systems from all major
            brands.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need repair (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/wh-signs.webp)' }}
            role="img"
            aria-label="Technician servicing a water heater"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Water Heater Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Everything {site.name} does is fueled by passion. We are a family-owned company that
              specializes in plumbing, heating, cooling, and electrical, and a water heater draws on
              more than one of those trades, with gas or electric making the heat and plumbing
              carrying the water.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Water heaters often show warning signs before they stop working completely. Addressing
              problems early helps prevent water damage, higher repair costs, and a sudden loss of hot
              water. Common signs you may need repair:
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {signs.map((s) => (
                <li key={s} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              If you notice sudden temperature changes or run out of hot water faster than normal,
              professional troubleshooting can identify the cause before the issue worsens.
            </p>
          </div>
        </div>
      </section>

      {/* Band: What to expect (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              What to Expect During Water Heater Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              When you schedule water heater repair with {site.name}, you can expect straightforward
              communication and thorough service. Our technicians begin with a detailed inspection and
              diagnostics to identify the root cause of the issue.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We check key components such as the tank, water supply connections, thermostats, heating
              elements, and safety controls. If we find sediment buildup, pressure-relief valve
              issues, or internal wear, we explain how those problems affect performance and safety.
              Before any work begins, you will understand what is causing the issue and what repair
              options are available.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Our goal is to restore reliable hot water while making sure your system operates safely
              and efficiently.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Technician explaining a water heater repair to a homeowner"
          />
        </div>
      </section>

      {/* Problems + emergency + why us + FAQ + CTA */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Common Water Heater Problems</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Over time, normal use wears down the parts inside a water heater, and that wear shows up
            as performance issues you notice at the tap. Our technicians repair the water heater
            problems behind them, including:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {problems.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Left unaddressed, these problems cut into efficiency and comfort, and they tend to
            grow while the heater keeps running with a fault. Repairing them promptly restores
            your hot water and protects the rest of the system from further damage.
          </p>

        </div>
      </section>

      <ServiceReviews service="water-heater-repair" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            No hot water in {site.serviceArea}? Call for immediate service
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

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Water Heater Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            No hot water usually means a failed element or thermostat on an electric unit, or a
            pilot or ignition fault on gas, and those parts can be replaced on their own. If the
            tank itself is leaking, though, replacement is usually the better value, and we will
            say so.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Water Heater Repair FAQs</h2>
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
              Get Fast, Reliable Water Heater Repair Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              When your water heater stops working, you need a fast, dependable repair from
              people with the experience to find the fault and the honesty to recommend only
              what it needs. Call now or request an estimate.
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

      <ServiceSections service="water-heater-repair">
        {/* Water heater repair by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Water heater repair by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair water heaters across {site.serviceArea}:{' '}
              {locations.filter((l) => waterHeaterRepairCopy[l.slug]).length} neighborhoods and counting.
              For local detail on response times and the issues common to homes in your area, find yours
              below.
            </p>
            <NeighborhoodLinks copy={waterHeaterRepairCopy} basePath="/services/water-heater-repair" linkPrefix="Water heater repair" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
