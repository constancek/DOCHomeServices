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
import { evChargersCopy } from '@/content/location-copy/ev-chargers';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'EV Charger Installation',
  description: `Home EV charger installation across ${site.serviceArea} from ${site.name}: Level 2 chargers installed by licensed electricians, with panel evaluation and code-compliant wiring.`,
  alternates: { canonical: '/services/ev-chargers' },
});

const benefits = [
  { lead: 'Faster Charging Times', text: 'Level 2 chargers charge significantly faster than standard outlets, so each session adds more miles, which reduces downtime and makes daily driving easier.' },
  { lead: 'More Cost-Effective Charging', text: 'Home charging is often less expensive than using public stations, and the gap widens when you charge overnight, since many utility companies offer lower off-peak rates that help reduce overall charging costs.' },
  { lead: 'Greater Convenience', text: 'With a charger at home, the car fills up overnight and is ready in the morning, so there is no need to search for public charging stations or wait in line for one.' },
  { lead: 'Improved Safety', text: 'A professional installation sizes the breaker and wire to the charger and grounds the circuit properly, which keeps the circuit from overheating and spares the rest of your electrical system the strain of a heavy nightly load.' },
];

const process = [
  { lead: 'Electrical Panel Assessment', text: 'We inspect your electric panel to determine how much capacity is available for a charger. If upgrades are needed to carry it, we explain your options clearly so you can choose how to proceed.' },
  { lead: 'Load Calculation', text: 'We calculate your total electrical demand, so we know the EV charger can run safely at the same time as your HVAC system and other major appliances.' },
  { lead: 'Equipment Selection', text: 'We help you choose the right charger based on your vehicle, daily mileage, and charging preferences.' },
  { lead: 'Professional Installation', text: 'Our licensed electricians complete the installation according to electrical code standards.' },
  { lead: 'Testing & Final Verification', text: 'We test the charger to confirm consistent performance and safe operation.' },
];

const level1 = [
  'Plug into a standard 120-volt outlet',
  'Slower charging speeds',
  'Add only a few miles per hour of charge',
  'Best for very low daily driving',
];

const level2 = [
  'Require professional installation',
  'Use a 240-volt circuit',
  'Provide much faster charging',
  'Add significantly more miles per hour',
];

const upgradeReasons = [
  'Avoid crowded public charging stations',
  'Control charging times',
  'Reduce long-term charging costs',
  'Improve daily convenience',
  'Prepare for additional electric vehicles',
];

const panelSigns = [
  'Breakers trip frequently',
  'Limited space for additional circuits',
  'The panel is outdated',
  'Your home already uses significant electrical power',
];



const faqs = [
  { q: 'Do I need a professional electrician to install an EV charger?', a: 'Yes. A Level 2 EV charger needs a circuit sized for it and a panel that can carry the added load, so the panel gets evaluated before anything is installed. A licensed electrician handles both and makes sure the installation meets safety standards.' },
  { q: 'How long does it take to install a home EV charging station?', a: 'Most installations take several hours. The project may take longer if the panel needs upgrading to carry the charger, and because we check the panel first, we can explain the timeline before we begin.' },
  { q: 'Do I need a special electrical system for an EV charger?', a: 'Not a special system, but a dedicated one. A Level 2 charger wants its own 240-volt circuit, typically on a 40 to 60 amp breaker depending on the unit, and that only works if the panel has the capacity spare. We run a load calculation rather than eyeballing the panel. Where the capacity genuinely is not there, a load-management device that throttles charging when the house is busy is often cheaper than a service upgrade, and we will price both so you can choose.' },
  { q: 'Can I install an EV charger outside?', a: 'Yes. Many charging units are rated for outdoor installation. To hold up outside, the unit needs proper mounting and weather protection, and we handle both as part of the install.' },
  { q: `Does ${site.name} offer financing options in ${site.serviceArea}?`, a: `Yes. We offer financing options to help make EV charger installation more affordable for homeowners across ${site.serviceArea}.` },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'EV Charger Installation',
  description: 'Home Level 2 EV charger installation, including panel evaluation and code-compliant wiring.',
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
    { '@type': 'ListItem', position: 4, name: 'EV Charger Installation', item: `${site.url}/services/ev-chargers/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function EvChargersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`EV Charger Installation in ${site.serviceArea}`}
        image="/services/ev-hero.webp"
        imageAlt="Electric vehicle charging at a home charging station"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'EV Charger Installation' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local EV Charger Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            EV charger installation across {site.serviceArea} usually comes down to whether the panel
            has room for a dedicated 240-volt circuit, typically on a 40 to 60 amp breaker. To answer
            that properly we run a load calculation instead of eyeballing it, adding up everything the
            house already draws. When the numbers show capacity is short, a
            load-management device that slows charging while the house is busy often costs less than a
            service upgrade, so we price both routes before any wire is pulled and you choose between
            them. If a standard 120-volt outlet keeps up with your driving overnight, you may not need us.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Home EV Charger Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A home EV charging station puts charging on your schedule instead of a public
            station’s. Plug in overnight and you start each day with a full battery, with no
            detours to a public charger and no waiting in line behind other drivers.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            That convenience comes with real load on your electrical system, because a charger pulls
            current for hours at a stretch every night. Done right, the installation gives it the correct
            circuit, proper grounding and a panel that can handle the demand. Done wrong, the same nightly
            draw risks overheating the wiring and straining the rest of the system.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Benefits (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/ev-benefits.webp)' }}
            role="img"
            aria-label="Electric vehicle charger connected to a car"
          />
          <div>
            <h2 className="section-title">
              Benefits of a Home EV Charging Station
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Installing a home EV charging station means you stop relying on public charging stations
              and take control of when you charge and what it costs. Done by a licensed electrician, a home
              EV charger provides:
            </p>
            <ul className="mt-4 space-y-2">
              {benefits.map((b) => (
                <li key={b.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{b.lead}:</span> {b.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              <span className="font-bold text-white">Future-Ready Home Value:</span> as electric
              vehicles gain popularity, a home charging station is becoming a desirable feature for
              future buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our EV Charger Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Installing an EV charger requires proper planning and electrical evaluation. Our process
              includes:
            </p>
            <ul className="mt-4 space-y-2">
              {process.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{p.lead}:</span> {p.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing an EV charger installation plan"
          />
        </div>
      </section>

      <ServiceReviews service="ev-chargers" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Ready to charge your EV at home?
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
          <h2 className="section-title text-brand-700">Level 1 vs. Level 2 EV Chargers: What’s the Difference?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Not all EV chargers work the same way, and knowing how they differ in voltage and
            charging speed helps you choose the setup that fits your car, your driving and your
            panel.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="card">
              <h3 className="font-display text-lg font-extrabold text-brand-700">Level 1 Chargers</h3>
              <ul className="mt-3 space-y-2">
                {level1.map((l) => (
                  <li key={l} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                    <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                    {l}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Level 1 charging can work for some drivers, but charging times are long.
              </p>
            </div>
            <div className="card">
              <h3 className="font-display text-lg font-extrabold text-brand-700">Level 2 Chargers</h3>
              <ul className="mt-3 space-y-2">
                {level2.map((l) => (
                  <li key={l} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                    <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                    {l}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Most homeowners choose Level 2 because it cuts charging time and improves convenience.
              </p>
            </div>
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            If you drive daily or rely heavily on your vehicle, Level 2 EV charging is typically the
            better option.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Financing an EV Charger Station</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            EV charger installation cost depends on several factors, including the type of
            charger, how far the wiring has to run from the panel, and whether your electric
            panel needs upgrading to carry the new load.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Once we know which of those applies to your home, we give you clear pricing and explain the
            available options before work begins, including the financing we offer to make home EV charger
            installation more manageable.
          </p>

          {/* Upgrade your home */}
          <h2 className="mt-12 section-title text-brand-700">Upgrade Your Home With an EV Charging Station</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installing an EV charger at home is a practical upgrade that simplifies the daily routine of
            keeping the car charged, and the circuit stays in place to serve future electric vehicles too.
            With a home EV charging station, you can:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {upgradeReasons.map((u) => (
              <li key={u} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {u}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            As more vehicles are charged at home, installing an EV charger becomes an important
            improvement for modern households.
          </p>

          {/* Panel upgrade */}
          <h2 className="mt-12 section-title text-brand-700">Does Your Electrical Panel Need an Upgrade?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installing an EV charger increases demand on your home’s electrical system, and that extra
            demand is where some older panels fall short, because they were never sized to safely support
            a Level 2 EV charger on top of everything else. Your panel may need upgrading if:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {panelSigns.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            When any of those signs show up, an upgraded panel gives the charger stable power and keeps
            the whole system safe over the long term, with room left over for future electrical
            improvements. Our electricians evaluate your panel before installation, so if an upgrade is
            needed you hear about it at the start rather than halfway through the job.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for EV Charger Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A Level 2 charger needs its own 240-volt circuit, and that only works if your panel
            has room for it. So before any talk of chargers, {site.name} electricians check the
            panel and tell you straight whether it needs an upgrade.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">EV Charger Installation FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule EV Charger Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              {site.name} provides EV charger installation across {site.serviceArea}, starting with a
              look at your panel. Call now or request an estimate and we will tell you what it takes
              to charge your car in your own garage or driveway.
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

      <ServiceSections service="ev-chargers">
        {/* EV charger installation by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">EV charger installation by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install home EV chargers across {site.serviceArea}:{' '}
              {locations.filter((l) => evChargersCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and panels in your area.
            </p>
            <NeighborhoodLinks copy={evChargersCopy} basePath="/services/ev-chargers" linkPrefix="EV charger installation" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
