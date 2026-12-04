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
import { heatPumpsCopy } from '@/content/location-copy/heat-pumps';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Heat Pumps',
  description: `Heat pump repair, installation, and replacement across ${site.serviceArea} from ${site.name}: year-round heating and cooling, mini-split and traditional systems. Financing available.`,
  alternates: { canonical: '/services/heat-pumps' },
});

const signs = [
  'Inconsistent temperatures or rooms that will not heat or cool properly',
  'Reduced airflow from vents',
  'Unusual noises such as grinding, rattling, or buzzing',
  'Heat pump running constantly or short cycling',
  'Rising energy bills with no change in usage',
  'Ice buildup on the outdoor unit',
  'System blowing air that is not warm or cool enough',
];

const repairReplace = [
  { lead: 'Repair', text: 'best for units under 10 years old with minor issues, such as a thermostat, clogged filters, or small electrical problems.' },
  { lead: 'Replace', text: 'worth considering if the system is 10–15 years old, repair costs are high, or comfort and efficiency have dropped.' },
];


const faqs = [
  { q: 'What is the difference between a heat pump and a furnace?', a: 'A furnace burns fuel (usually gas) to create heat. A heat pump moves heat instead of making it, and it cools your home in summer too, which makes it very efficient in our milder cold. Many homes pair the two in a dual-fuel setup.' },
  { q: 'How often should I schedule heat pump maintenance?', a: 'Because a heat pump runs year-round, twice a year is ideal (once before heating season and once before cooling season), though at least one annual tune-up keeps it efficient.' },
  { q: 'What are SEER2 and HSPF2 ratings, and why do they matter?', a: 'SEER2 measures cooling efficiency and HSPF2 measures heating efficiency, and higher numbers mean less energy for the same work. The 2 matters: since 2023 equipment is tested under a tougher procedure, so a SEER2 number reads lower than the old SEER figure on a comparable unit. Compare like with like rather than a new quote against an old brochure.' },
  { q: 'Why is my heat pump not heating or cooling properly?', a: 'Common causes are low refrigerant, a dirty filter or coils, a stuck reversing valve, a thermostat issue, or an iced-up outdoor unit. Our technicians diagnose the exact cause rather than guessing.' },
  { q: 'What warranty options are available for heat pumps?', a: 'New equipment carries a manufacturer warranty (often 10 years when registered), and our workmanship is guaranteed. We review the specific coverage on your system before installation.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Heat Pump Repair & Installation',
  description: 'Heat pump repair, installation, and replacement for year-round heating and cooling.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Heating', item: `${site.url}/services/heating/` },
    { '@type': 'ListItem', position: 4, name: 'Heat Pumps', item: `${site.url}/services/heat-pumps/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function HeatPumpsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Heat Pumps in ${site.serviceArea}`}
        image="/services/heat-pump-hero.webp"
        imageAlt="Heat pump system at a home"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Heating', href: '/services/heating' },
          { label: 'Heat Pumps' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Furnace Tune-Up">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Heat Pump Service Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Heat pump service across {site.serviceArea} usually reflects a system that runs all
            year, heating in winter and cooling in summer, so wear shows up in both seasons.
            The faults we find most are low refrigerant, a stuck reversing valve, an iced outdoor
            unit and dirty coils, and the winter ones matter more here than you might expect.
            With January lows near 23°F at CVG (NOAA normals), many homes pair the heat pump with
            a gas furnace in a dual-fuel setup, so the furnace carries the coldest nights. We work
            on mini-split and traditional systems alike and tell you the cause and the cost before
            any repair begins.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Heat Pump Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A heat pump that stops heating puts infants and older relatives at risk first, and
            cold nights come often here: NOAA’s 1991-2020 normals count about 100 nights a year
            at or below freezing at CVG. On those nights, an iced outdoor unit or a failed
            defrost can leave the house on backup heat or none at all, and a home running on
            backup alone cools off quickly. That is the reason most heat pump calls are handled
            the same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Heat Pump Repair & Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            When your heat pump is not keeping your home comfortable, you need expert help fast.{' '}
            {site.name} focuses on heat pump repair and installation for homeowners across{' '}
            {site.serviceArea}, and most visits start with getting the system you already have
            working again.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Some units reach the point where another repair costs more than it saves. When that
            happens, we help you with heat pump replacement and installation instead, so your home
            stays energy-efficient all year.
          </p>

          {/* Heat pump installation */}
          <h2 className="mt-10 section-title text-brand-700">Heat Pump Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Heat pumps are one of the most cost-effective heating and cooling solutions available: a
            single system that both heats and cools your home, which makes it a smart year-round
            investment across {site.serviceArea}.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Which kind fits depends on the house. {site.name} installs mini-split heat pumps,
            high-efficiency systems and traditional units, and we match the type to how your home
            is laid out and how you use it.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Once the type is chosen, our team handles everything from sizing through installation
            to system testing, because a correctly sized and tested unit is what gives you reliable
            comfort and lower energy bills from day one.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need a repair (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/heat-pumps.webp)' }}
            role="img"
            aria-label="Outdoor heat pump unit"
          />
          <div>
            <h2 className="section-title">
              Signs You Need a Heat Pump Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Heat pumps work year-round to provide both heating and cooling, so even small issues can
              affect comfort and efficiency. Recognizing the warning signs early helps prevent larger
              system problems and unexpected breakdowns:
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
              If you notice any of these issues, professional heat pump repair can help restore
              performance and protect your system.
            </p>
          </div>
        </div>
      </section>

      {/* Band: What to expect (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              What to Expect During Your Heat Pump Service
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Heat pump service focuses on keeping your system running efficiently in both heating and
              cooling modes. During the appointment, a technician inspects key components, checks
              refrigerant levels, tests airflow, and makes sure the system is operating safely and
              correctly.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Anything we find is explained along with the adjustments or repairs we recommend,
              so you know what each one is for before deciding. After service is complete, the
              system is tested to confirm proper performance, and we may pass along routine
              maintenance tips that help improve efficiency and extend the life of your heat
              pump.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Technician reviewing heat pump service with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="heat-pumps" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Heat pump trouble in {site.serviceArea}? Call for service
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
          {/* Repair or replace */}
          <h2 className="section-title text-brand-700">Repair or Replace?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            If your heat pump breaks down often or is not keeping your home comfortable, you may wonder
            whether it is time to replace it. A quick guide:
          </p>
          <ul className="mt-4 space-y-2.5">
            {repairReplace.map((r) => (
              <li key={r.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span>
                  <span className="font-semibold text-brand-800">{r.lead}:</span> {r.text}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Most systems fall somewhere between those two lines, so our technicians walk you
            through the decision with honest advice about your unit’s age and repair history,
            aiming for the choice that saves you money and stops the breakdowns.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Financing a New Heat Pump</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A new heat pump is a major investment, so {site.name} offers flexible financing to make
            upgrading affordable. With competitive plans, you can enjoy an energy-efficient system now
            and pay for it over time.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Heat Pump Services</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Heat pumps take specific know-how because one system does both the heating and the
            cooling, and a fault in one mode often shows up in the other. {site.name} evaluates the whole system before recommending anything, then
            repairs or replaces it with energy use and long-term reliability in mind.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Heat Pump FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule a Heat Pump Service Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Repair, maintenance, or a high-efficiency upgrade, one call keeps your home comfortable
              all year. Call now or request an estimate.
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

      <ServiceSections service="heat-pumps">
        {/* Heat pumps by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Heat pumps by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair and install heat pumps across {site.serviceArea}:{' '}
              {locations.filter((l) => heatPumpsCopy[l.slug]).length} neighborhoods and counting. For local
              detail on the systems that fit homes in your area, find yours below.
            </p>
            <NeighborhoodLinks copy={heatPumpsCopy} basePath="/services/heat-pumps" linkPrefix="Heat pumps" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
