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
import { waterHeaterMaintenanceCopy } from '@/content/location-copy/water-heater-maintenance';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Water Heater Maintenance',
  description: `Water heater maintenance and tune-ups across ${site.serviceArea} from ${site.name}: flushing, anode-rod checks, and safety inspections for tank and tankless systems. Upfront pricing.`,
  alternates: { canonical: '/services/water-heater-maintenance' },
});

const signs = [
  'Hot water runs out faster than usual',
  'Water temperature is inconsistent or takes longer to heat',
  'Strange noises like popping or rumbling from the tank or unit',
  'Rising energy bills with no clear cause',
  'Sediment buildup causing cloudy or discolored water',
  'A noticeable drop in system efficiency or performance',
  'The water heater has not been professionally serviced in over a year',
];

const inspection = [
  'Heater tank condition',
  'Early signs of corrosion',
  'Water supply line connections',
  'Pressure relief valve operation',
  'Thermostat settings',
  'Discharge pipe placement',
  'Pilot light operation on gas water heaters',
  'Heating element condition on electric water heaters',
];

const helps = [
  'Remove sediment from the heater tank',
  'Improve heating efficiency',
  'Keep water temperature steady',
  'Reduce strain on the heating element or burner',
  'Extend the life of your water heater',
  'Lower the risk of leaks or pressure problems',
];

const process = [
  { title: 'Initial System Inspection', text: 'We check the overall condition of your water heater (system age, current performance, and visible wear) and confirm the safety parts are installed correctly.' },
  { title: 'Drain & Flush the Tank', text: 'Sediment buildup is a common problem, and it gets in the way of heating. We flush the tank through the drain valve, running cold water through the system to push the debris out, so the unit heats more efficiently once it is clear.' },
  { title: 'Anode Rod Check', text: 'The anode rod protects the tank from rust and corrosion, and it wears down over the years as it does that job. We inspect it on every visit and recommend replacement if it is worn, because keeping a healthy rod in place helps extend the life of the tank.' },
  { title: 'Final Testing & Optimization', text: 'Once the flush and anode check are done, we test the system as a whole. We check the water temperature, the pressure-relief valve function, and the burner or heating element, so the unit we leave behind delivers steady, reliable hot water.' },
];


const faqs = [
  { q: 'What regular maintenance does a water heater need?', a: 'The essentials are an annual flush to clear sediment, an anode-rod inspection, a test of the temperature-and-pressure relief valve, and a check of the thermostat and burner or heating element.' },
  { q: 'How often should I have my water heater inspected or flushed?', a: 'Once a year is the standard recommendation, more often if you have hard water, which is common across the area and speeds up sediment buildup.' },
  { q: 'What are the benefits of water heater maintenance?', a: 'Maintenance gives you better efficiency and steadier temperatures, which over time adds up to a longer system life, fewer surprise breakdowns, and lower energy bills. Each visit also includes the safety check on the relief valve and discharge pipe.' },
  { q: 'How can I tell if my water heater needs servicing?', a: 'Running out of hot water faster, popping or rumbling noises, discolored water, higher bills, or simply not having had it serviced in over a year are all good reasons to book a tune-up.' },
  { q: 'What happens if I skip water heater maintenance?', a: 'Sediment keeps building up, efficiency drops, and the tank wears out faster, raising the risk of leaks and early failure. Skipping service can also void the manufacturer’s warranty.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Water Heater Maintenance',
  description: 'Water heater tune-ups, flushing, anode-rod checks, and safety inspections.',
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
    { '@type': 'ListItem', position: 4, name: 'Water Heater Maintenance', item: `${site.url}/services/water-heater-maintenance/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function WaterHeaterMaintenancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Water Heater Maintenance in ${site.serviceArea}`}
        image="/services/wh-hero.webp"
        imageAlt="Technician performing a water heater tune-up"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Water Heater Maintenance' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Water Heater Maintenance Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Water heater maintenance across {site.serviceArea} mostly comes down to sediment. Greater
            Cincinnati Water Works lists hardness at 126 to 140 mg/L, and the minerals in that water
            settle at the bottom of the tank, where they trap heat and make the burner or elements work
            harder. A yearly visit flushes that layer out before it hardens, and while the tank is
            open to us we also check the anode rod and test the temperature and pressure relief
            valve. If any of those checks turns up a part that needs fixing, you get a price for it
            first, and nothing is replaced unless you say so.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Why Water Heater Maintenance Matters
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">Routine maintenance helps:</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {helps.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Beyond efficiency and tank life, maintenance also helps ensure safety parts like the
            temperature-and-pressure relief valve and discharge pipe work as they should, since those
            are the parts that let a tank release pressure safely instead of building it up.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs your water heater needs a tune-up (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/wh-signs.webp)' }}
            role="img"
            aria-label="Technician inspecting a water heater"
          />
          <div>
            <h2 className="section-title">
              Signs Your Water Heater Needs a Tune-Up
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Common signs your water heater may need a tune-up:
            </p>
            <ul className="mt-4 space-y-1.5">
              {signs.map((s) => (
                <li key={s} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Scheduling a tune-up can improve efficiency, extend the life of your water heater, and
              prevent unexpected breakdowns.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Comprehensive inspections (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Comprehensive Water Heater Inspections
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Every tune-up includes a full inspection, and our technicians spend that time on the
              parts that most often cause problems on a water heater. During an inspection, we look
              at:
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {inspection.map((i) => (
                <li key={i} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              These checks help catch issues early and reduce the chance of future repairs.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Technician reviewing a water heater inspection with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="water-heater-maintenance" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Time for a water heater tune-up in {site.serviceArea}?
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

      {/* Process + why us + FAQ + CTA */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Our Water Heater Tune-Up Process</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Each tune-up follows the same steps in the same order, so nothing on your water
            heater gets skipped and it keeps operating efficiently. Here is how our tune-up
            process works:
          </p>
          <div className="mt-6 space-y-6">
            {process.map((p, i) => (
              <div key={p.title} className="flex gap-4">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-pink-500 font-display text-sm font-black text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-brand-700">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for a Tune-Up</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A yearly tune-up mostly comes down to two jobs: flushing sediment and checking the anode rod before the tank starts to rust. Both matter more here than in many places, because hard water across the area speeds up sediment buildup and wears through that rod. Keeping the visits regular protects your coverage as well, since skipping service can void the manufacturer’s warranty.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Water Heater Maintenance FAQs</h2>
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
              Schedule Your Water Heater Maintenance Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Maintenance is one of the easiest ways to protect your hot water system and prevent
              unexpected repairs. Call now or request an estimate.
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

      <ServiceSections service="water-heater-maintenance">
        {/* Water heater maintenance by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Water heater maintenance by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We tune up tank and tankless water heaters across {site.serviceArea}:{' '}
              {locations.filter((l) => waterHeaterMaintenanceCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on hard water and the homes in your area.
            </p>
            <NeighborhoodLinks copy={waterHeaterMaintenanceCopy} basePath="/services/water-heater-maintenance" linkPrefix="Water heater maintenance" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
