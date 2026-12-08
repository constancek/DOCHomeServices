import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import LocationHero from '@/components/LocationHero';
import IconChecklistBand, { type IconChecklist } from '@/components/IconChecklistBand';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import { site } from '@/content/site';
import { locations } from '@/content/locations';
import { boilersCopy } from '@/content/location-copy/boilers';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Boiler Repair, Maintenance & Replacement',
  description: 'Boiler repair, tune-ups, and replacement in Cincinnati and the Tri-State. Hot water, steam, gas, and oil boilers, with no-heat service every day, weekends included.',
  alternates: { canonical: '/services/boilers' },
});

const boilerTypes = [
  'Hot water boilers',
  'Steam boilers',
  'Gas-fired boilers',
  'Oil-fired boilers',
  'Combi boilers',
  'Cast iron boilers',
];

const signs = [
  'Radiators or baseboards that stay cold, or only warm at the bottom',
  'Pressure gauge reading low, or dropping again after a refill',
  'Banging, gurgling, or kettling noises from the boiler or pipes',
  'Water pooling around the boiler or a radiator valve',
  'The boiler short cycling or locking out with an error code',
  'Rising gas bills with no change in how you use the heat',
  'A yellow or flickering burner flame',
];

const tuneUp: IconChecklist['items'] = [
  { icon: 'gauge', label: 'Pressure and expansion tank' },
  { icon: 'droplet', label: 'Leaks and corrosion' },
  { icon: 'shield', label: 'Safety controls and relief valve' },
  { icon: 'flame', label: 'Burner, combustion and venting' },
  { icon: 'pump', label: 'Circulator pump' },
  { icon: 'radiator', label: 'Air bled from the radiators' },
];

const repairReplace = [
  { lead: 'Repair', text: 'usually the right call for low pressure, a stuck valve, a failed circulator pump, or a bad control. Those are parts, not a new boiler.' },
  { lead: 'Replace', text: 'worth pricing out when the boiler is past 15 to 25 years, the heat exchanger or vessel is leaking, or repair bills are stacking up.' },
];


const faqs = [
  { q: 'How often should a boiler be serviced?', a: 'Once a year, ideally before heating season. The visit usually takes 60 to 90 minutes and covers water pressure, leaks, safety controls, the circulator pump, and bleeding air from the radiators.' },
  { q: 'How long does a boiler last?', a: 'With regular maintenance, most boilers last 15 to 25 years, which is longer than a typical furnace.' },
  { q: 'Why is my boiler pressure low?', a: 'Low pressure usually means water is leaving the closed loop, often through a small leak, a weeping relief valve, or after radiators were bled. Topping it up brings the gauge back for a while, but it is only a short-term fix, and if the pressure keeps dropping, the leak needs to be found.' },
  { q: 'Why are some radiators cold when the boiler is running?', a: 'Trapped air is the most common cause, especially when a radiator is cold at the top. Bleeding it with a radiator key often fixes it. If bleeding doesn’t help, the problem may be a stuck valve, a weak circulator pump, or low system pressure.' },
  { q: 'Can I replace a boiler with a furnace?', a: 'You can, but a furnace needs ductwork, and most boiler homes don’t have it. Adding ducts is a large job, so replacing a boiler with a new, high-efficiency boiler is usually simpler and keeps the radiant comfort you already have.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Boiler Repair, Maintenance & Replacement',
  description: 'Boiler repair, annual maintenance, and replacement for radiator, baseboard, and radiant floor heating systems.',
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
    { '@type': 'ListItem', position: 4, name: 'Boilers', item: `${site.url}/services/boilers/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function BoilersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Boiler Repair, Maintenance & Replacement in ${site.serviceArea}`}
        image="/services/boiler-hero.webp"
        imageAlt="Technician servicing the circulator pump inside a gas boiler"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Heating', href: '/services/heating' },
          { label: 'Boilers' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Furnace Tune-Up">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Boiler Service Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Boiler service across {site.serviceArea} usually means a house or rental building heated
            through radiators, baseboards or tubing under the floor. Since every one of those moves heat
            through water or steam, most faults come down to pressure or water flow: a weak circulator
            pump, a weeping relief valve, a waterlogged expansion tank, a stuck zone valve or a failed
            igniter. We work on hot water, steam, gas and oil boilers, and on each one we find the fault
            first and give you the price before any work starts.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Boiler Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            No heat is an emergency with a baby or an older relative at home, and the local winters leave
            little room to wait: NOAA’s climate normals put Cincinnati at about 100 nights a year at or
            below freezing. Renters have a rule on their side as well, since city rentals with
            landlord-controlled heat must stay at 70°F or more once it stays below 60°F outside for 24
            hours. When a boiler quits, most no-heat calls are handled the same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">Boilers We Service</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {boilerTypes.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-1 h-5 w-5 flex-shrink-0 text-pink-500" />
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[17px] leading-relaxed text-ink/75">
            One thing before you call us: if your building’s boiler is under a service contract with
            another company, call them first so you don’t pay twice for the same visit.
          </p>

          <h2 className="mt-10 section-title text-brand-700">Boiler Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Cold radiators, a pressure gauge that keeps falling, a boiler locked out on an error
            code, or water on the floor all point to a fault our technicians can track down, and
            they find the cause before they fix anything. Most boiler repairs come down to a
            specific part, like a circulator pump, a pressure relief valve, an expansion tank, a
            zone valve, or an igniter, so once that part is named we tell you the price before we
            start.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            No heat on a cold night is an emergency, and we treat it that way. Boiler no-heat calls
            get the same every-day coverage, weekends included, as our{' '}
            <Link href="/services/furnace-repair" className="font-semibold text-pink-600 hover:underline">
              furnace repair
            </Link>
            .
          </p>

          <h2 className="mt-10 section-title text-brand-700">Boiler Maintenance</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Boilers reward regular care, and one professional service a year, usually 60 to 90
            minutes, keeps the system efficient while catching small leaks and weak parts before they
            become a no-heat call in January. The best time to book it is early fall, before the first
            cold week puts the boiler to work.
          </p>

          <h2 className="mt-10 section-title text-brand-700">Boiler Replacement</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A well-maintained boiler lasts 15 to 25 years, and when yours reaches the end, the
            replacement can waste less fuel: a modern high-efficiency boiler runs around 90%
            efficient, so more of the gas you pay for turns into heat. That efficiency depends on a
            good fit, so we size the new boiler to your home’s actual heat loss, not just the label on
            the old one, and install it with the venting, piping, and controls it needs.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need a repair (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/boilers.webp)' }}
            role="img"
            aria-label="Cast iron radiator under a window in an older home"
          />
          <div>
            <h2 className="section-title">
              Signs Your Boiler Needs Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A boiler usually gives some warning before it stops heating. Call for service if you
              notice any of these:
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
              If you smell gas near the boiler, leave the house and call 911 or the gas utility from
              outside before you call anyone else.
            </p>
          </div>
        </div>
      </section>

      {/* What a tune-up covers: icon cards (same component as the town pages) */}
      <IconChecklistBand
        heading="What a Boiler Tune-Up Covers"
        items={tuneUp}
        note="About 60 to 90 minutes, once a year before heating season. Anything we find is priced before work starts."
      />

      <ServiceReviews service="boilers" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Boiler not heating in {site.serviceArea}? Call for service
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
          <h2 className="section-title text-brand-700">Repair or Replace?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Most boiler problems are repairs, and this quick guide shows where the line usually falls:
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
            If a repair will get you through several more winters, we’ll tell you that instead of
            quoting a new boiler. For more background, read{' '}
            <Link href="/what-you-should-know-about-boilers/" className="font-semibold text-pink-600 hover:underline">
              what you should know about boilers
            </Link>
            .
          </p>

          <h2 className="mt-12 section-title text-brand-700">Financing a New Boiler</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A boiler replacement is a large expense, so {site.name} offers{' '}
            <Link href="/financing" className="font-semibold text-pink-600 hover:underline">
              flexible financing
            </Link>{' '}
            to spread the cost over time.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Boiler Service</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A boiler that quits in winter gets a technician the same day, 7 days a week, and the work runs on a flat-rate price you approve before we start. If that visit shows replacement beats another repair, financing is there to spread the cost.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Boiler FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Boiler Service Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              We handle boiler repair, annual tune-ups and replacement quotes, so call now or request
              an estimate.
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

      <ServiceSections service="boilers">
        {/* Boilers by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Boilers by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair, maintain, and replace boilers across {site.serviceArea},{' '}
              {locations.filter((l) => boilersCopy[l.slug]).length} neighborhoods in all. Find yours
              below for local detail on the homes and heating systems in your area.
            </p>
            <NeighborhoodLinks copy={boilersCopy} basePath="/services/boilers" linkPrefix="Boilers" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
