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
import { ceilingFanCopy } from '@/content/location-copy/ceiling-fan-installation';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Ceiling Fan Installation',
  description: `Ceiling fan installation and replacement across ${site.serviceArea} from ${site.name}: fan-rated mounting, safe wiring, and balanced, quiet operation by licensed electricians.`,
  alternates: { canonical: '/services/ceiling-fan-installation' },
});

const signs = [
  'Wobbling or shaking during operation',
  'Grinding, clicking, or humming noises',
  'Inconsistent speed control',
  'Flickering or dimming lights',
  'Poor airflow even at high speed',
  'An outdated style that no longer fits your space',
];

const process = [
  { lead: 'Electrical Box Inspection', text: 'We confirm your ceiling box is rated for a fan, because standard lighting boxes are often not designed to support the weight or motion.' },
  { lead: 'Secure Mounting', text: 'We anchor the fan properly to prevent wobbling or vibration.' },
  { lead: 'Wiring & Connections', text: 'Our electricians complete all wiring safely and ensure compatibility with your wall switches and controls.' },
  { lead: 'Testing & Balancing', text: 'We test the fan at all speeds and adjust blade balance for smooth, quiet operation.' },
];

const diyBenefits = [
  'Secure mounting to a fan-rated electrical box',
  'Safe and code-compliant wiring',
  'Proper blade balancing',
  'Reliable speed and lighting controls',
  'Long-term stability',
];

const choosing = [
  { lead: 'Room size', text: 'larger rooms require wider blade spans for proper circulation.' },
  { lead: 'Ceiling height', text: 'vaulted ceilings may require an extension (down) rod.' },
  { lead: 'Outdoor rating', text: 'exterior spaces need weather-rated models.' },
  { lead: 'Lighting features', text: 'integrated lighting can reduce the need for additional fixtures.' },
  { lead: 'Airflow rating', text: 'a higher airflow rating improves circulation.' },
];

const winter = [
  'Reversing the fan direction helps circulate warm air',
  'Improved airflow reduces strain on your HVAC system',
  'Even air distribution enhances overall comfort',
];



const faqs = [
  { q: 'Do you offer financing for ceiling fan installation?', a: 'Yes. We offer financing for qualifying homeowners, which is handy when you are combining a fan with other electrical work like lighting or a switch upgrade.' },
  { q: 'Is ceiling fan installation safe on vaulted or high ceilings?', a: 'Yes. We use proper extension (down) rods and fan-rated anchoring suited to the height and the fan’s weight, and we bring the right equipment to install safely on vaulted and high ceilings.' },
  { q: 'How do I choose the right ceiling fan size for my room?', a: 'Match the blade span to the room, because larger rooms need wider blades to move enough air. Ceiling height is the second factor, since it decides whether you need a down rod or a flush mount. We help you pick the right size and style for the space.' },
  { q: 'What should I do if my ceiling fan starts making noise?', a: 'Noise usually means loose mounting, unbalanced blades, or a worn motor. We can rebalance the blades, resecure the mount, or replace the fan if the motor is failing.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Ceiling Fan Installation',
  description: 'Ceiling fan installation and replacement with fan-rated mounting and safe wiring.',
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
    { '@type': 'ListItem', position: 4, name: 'Ceiling Fan Installation', item: `${site.url}/services/ceiling-fan-installation/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function CeilingFanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Ceiling Fan Installation in ${site.serviceArea}`}
        image="/services/ceilingfan-hero.webp"
        imageAlt="Ceiling fan in a living room"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Ceiling Fan Installation' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Ceiling Fan Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Ceiling fan installation across {site.serviceArea} usually depends on the box in the
            ceiling. A standard light fixture box is often not built for a fan’s weight or motion, so we
            check it first and fit a fan-rated box when needed. The rest of the job follows the room
            itself: vaulted ceilings may need a down rod to bring the blades down to a useful height,
            and porches need a weather-rated model that can handle damp air. Not every call ends in a
            new fan, either. If an existing fan only wobbles, rebalancing the blades or tightening the
            mount may be all it needs, and whichever way it goes, you know the cost before the old
            fixture comes down.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Ceiling Fan Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A professionally installed ceiling fan improves comfort, airflow and energy
            efficiency throughout your home. Upgrading an outdated fixture and adding a new fan
            in a bedroom, living room or outdoor space both depend on the same two things, safe
            wiring and secure support, and proper installation gets both right.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Hanging a fan where there was never one before and replacing an older unit call for the
            same checks on the box and the wiring, so our ceiling fan installation service handles
            both the same way and keeps the process simple and stress-free for you.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need a new ceiling fan (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/ceiling-fan-installation.webp)' }}
            role="img"
            aria-label="Ceiling fan"
          />
          <div>
            <h2 className="section-title">
              Signs You Need a New Ceiling Fan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Ceiling fans are built for durability, but over time wear and electrical issues can
              affect performance and safety. You may need a ceiling fan replacement if you notice:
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
              Most of these signs point to a worn motor, a loose mount or tired controls, and once a
              fan reaches that stage a new installation usually does more than another repair. It
              improves airflow, refreshes the look of the room and makes the space more comfortable.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Our installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Ceiling Fan Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Ceiling fan installation requires more than mounting a fixture. The electrical box must
              support movement and weight, and wiring must be connected properly. Our process includes:
            </p>
            <ul className="mt-4 space-y-2">
              {process.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{p.lead}:</span> {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We follow these same steps for a new installation and for a ceiling fan replacement,
              because a fan that is wired safely and anchored to the right box stays safe and keeps
              performing well over the long term.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing a ceiling fan installation with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="ceiling-fan-installation" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Want a ceiling fan installed in {site.serviceArea}?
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
          <h2 className="section-title text-brand-700">DIY or Professional Installers?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Some homeowners consider hanging a ceiling fan themselves. It may seem straightforward, but
            installation involves electrical wiring and structural support, and mistakes can lead to
            wobbling, noise, or safety hazards. Working with professional installers ensures:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {diyBenefits.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            We also assist with{' '}
            <Link href="/services/recessed-lighting" className="font-semibold text-pink-600 underline hover:text-pink-700">
              recessed lighting
            </Link>{' '}
            and{' '}
            <Link href="/services/lighting-fixture-installation" className="font-semibold text-pink-600 underline hover:text-pink-700">
              lighting fixture installation
            </Link>{' '}
            so your space looks cohesive and functions properly.
          </p>

          {/* Choosing */}
          <h2 className="mt-12 section-title text-brand-700">Choosing the Right Ceiling Fan</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Selecting the right fan involves more than design, because proper sizing and placement directly
            affect performance. Consider:
          </p>
          <ul className="mt-4 space-y-2.5">
            {choosing.map((c) => (
              <li key={c.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span>
                  <span className="font-semibold text-brand-800">{c.lead}:</span> {c.text}
                </span>
              </li>
            ))}
          </ul>

          {/* Winter */}
          <h2 className="mt-12 section-title text-brand-700">Ceiling Fans in the Winter Months</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Ceiling fans are useful in every season, not just summer. During colder months:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {winter.map((w) => (
              <li key={w} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Running in reverse all winter and forward all summer puts the mount and motor to work
            year round, so proper installation is what keeps the fan operating safely through both
            the heating and cooling seasons.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Ceiling Fan Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A ceiling fan is heavier than a light fixture and moves constantly, which is why one
            hung from an old light box tends to wobble or work loose. {site.name} electricians check
            the box and wiring before mounting anything.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Ceiling Fan Installation FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule a Ceiling Fan Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              If you want to upgrade a room or replace an outdated unit, a new ceiling fan
              improves airflow and comfort from the day it goes up. Call now or request an
              estimate to get started.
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

      <ServiceSections service="ceiling-fan-installation">
        {/* Ceiling fan installation by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Ceiling fan installation by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install and replace ceiling fans across {site.serviceArea}:{' '}
              {locations.filter((l) => ceilingFanCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and ceilings in your area.
            </p>
            <NeighborhoodLinks copy={ceilingFanCopy} basePath="/services/ceiling-fan-installation" linkPrefix="Ceiling fan installation" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
