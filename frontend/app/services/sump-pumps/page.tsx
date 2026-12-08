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
import { sumpPumpsCopy } from '@/content/location-copy/sump-pumps';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Sump Pumps',
  description: `Sump pump installation, repair, and replacement across ${site.serviceArea} from ${site.name}, including battery backup systems to keep your basement dry. Upfront pricing, same-day service.`,
  alternates: { canonical: '/services/sump-pumps' },
});

const signs = [
  'Water pooling in the basement or crawl space after rain',
  'Frequent basement flooding or recurring moisture issues',
  'Damp or musty odors coming from lower levels of the home',
  'Visible mold or mildew on walls, floors, or stored items',
  'Foundation cracks or signs of water seepage',
  'A history of water intrusion in your neighborhood',
];

const benefits = [
  { lead: 'Flood prevention', text: 'a sump pump actively removes water that collects in your basement, cutting flood risk during heavy rain.' },
  { lead: 'Mold and mildew control', text: 'keeping lower levels dry prevents mold growth that hurts your indoor air quality.' },
  { lead: 'Foundation protection', text: 'managing water levels helps maintain your home’s structural integrity.' },
  { lead: 'Increased property value', text: 'effective water management is a real draw for buyers.' },
  { lead: 'Peace of mind', text: 'knowing your home is protected lets you rest easy, even in severe weather.' },
];


const faqs = [
  { q: 'How long does a sump pump last before needing replacement?', a: 'Most sump pumps last about 7–10 years. If yours is older than that, runs constantly, makes new noises, or is not keeping up with the water, it is worth having it checked before the next big storm.' },
  { q: 'What is involved in a sump pump installation?', a: 'We assess the pit and your drainage, set the pump, connect the discharge line and a check valve, test the float switch, and, where it makes sense, add a battery backup so you are covered during a power outage.' },
  { q: 'What is included in your sump pump repair service?', a: 'We diagnose the problem, then fix the common culprits: a failed check valve, a clogged discharge line, or a stuck float switch. Then we fully test the system. We handle both submersible and pedestal models.' },
  { q: 'What causes sump pumps to fail?', a: 'The usual causes are a stuck float switch, a clogged or frozen discharge line, power loss during a storm, an undersized pump, or simple age and wear. A battery backup protects against the power-loss failures.' },
  { q: 'How much water can a sump pump handle?', a: 'It depends on the pump’s horsepower and how high it has to push the water. We size the pump to your home’s water volume, and a backup pump adds capacity for the heaviest storms.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Sump Pump Installation & Repair',
  description: 'Sump pump installation, repair, and replacement, including battery backup systems.',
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
    { '@type': 'ListItem', position: 4, name: 'Sump Pumps', item: `${site.url}/services/sump-pumps/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function SumpPumpsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Sump Pumps in ${site.serviceArea}`}
        image="/services/sump-hero.webp"
        imageAlt="Sump pump installed in a basement"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Sump Pumps' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Sump Pump Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Sump pump work across {site.serviceArea} usually comes down to a pump near the end of its
            life or a float switch that sticks. Most pumps last about 7 to 10 years. Other common jobs
            are a check valve that lets water fall back into the pit, a discharge line that clogs or
            freezes, and a battery backup for power cuts. We test the pump in the pit and give you the
            price before any part comes out of the box.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Sump Pump Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A dead sump pump in heavy rain floods the basement, and the furnace and water heater sit
            lowest. Water rising through a floor drain instead of the pit may be a sewer backup, which
            the Metropolitan Sewer District asks City of Cincinnati homes to report within 48 hours.
            Most pump failures are handled the same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Sump Pump Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A solid sump pump installation can be the difference between a dry basement and thousands
            of dollars in water damage. {site.name} installs pumps with precision, backed by years of
            experience, attention to detail, and the kind of service you only get from people who
            genuinely care about their work.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Our plumbing installation covers more than just sump pumps. We handle all kinds of setups
            to keep your home protected and efficient. If you have noticed damp spots, pooling water,
            or strange noises from your current unit, let us take a look. We will walk you through
            your options and handle the installation correctly.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs your home needs a sump pump (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/sump-signs.webp)' }}
            role="img"
            aria-label="Water in a basement"
          />
          <div>
            <h2 className="section-title">
              Signs Your Home Needs a Sump Pump
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A sump pump plays a critical role in protecting your home from water damage, especially
              in areas prone to heavy rain or high groundwater. If your home does not already have
              one, these warning signs may mean it is time to install:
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
              Installing a sump pump can help manage excess water, protect your foundation, and reduce
              the risk of costly water damage.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Sump pump replacement (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Sump Pump Replacement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Over time, even the best sump pumps wear out. When yours starts making strange noises,
              runs constantly, or just is not keeping up with rising water levels, it might be time for
              a replacement. Our team will help you sort through the signs and figure out the next
              step.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We install high-quality sump pumps that hold up through storms, rising groundwater, and
              day-to-day operation. We will guide you through your options and install a system that
              works with your home’s layout, pipe system, and drainage setup, so you do not have to
              worry about leaks, clogs, or switch failures.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Plumber discussing a sump pump replacement with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="sump-pumps" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Sump pump trouble in {site.serviceArea}? Call for service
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

      {/* Repair + benefits + why us + FAQ + CTA */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Sump Pump Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Dealing with a broken check valve, a clogged discharge pipe, or a float switch that is not
            working properly? That is where our sump pump repair comes in. We diagnose the issue
            quickly, make the fix, and test everything before we go, for all types of units,
            including submersible and pedestal models.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Our plumbing team has seen just about every repair situation there is. We do not rush
            through the job or rely on guesswork; we get to the source of the issue and make repairs
            that actually last.
          </p>

          {/* Benefits */}
          <h2 className="mt-12 section-title text-brand-700">Benefits of Adding a Sump Pump to Your Home</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installing a sump pump offers real advantages, especially in areas prone to heavy rain or
            flooding. Some of the key benefits:
          </p>
          <ul className="mt-4 space-y-2">
            {benefits.map((b) => (
              <li key={b.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                <span>
                  <span className="font-semibold text-brand-800">{b.lead}:</span> {b.text}
                </span>
              </li>
            ))}
          </ul>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">
            Why Choose {site.name} for Your Sump Pump
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A sump pump matters on the one night it has to run, so we test the float switch and check valve before leaving. Where it makes sense, we add a battery backup, since storms often cut power.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Sump Pump FAQs</h2>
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
              Schedule Your Sump Pump Service Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              Keeping your basement dry is not optional. It is as important as heat in the winter. A
              well-installed sump pump protects your space, your belongings, and your peace of mind.
              Whether your unit needs a fix or it is time for a new one, we will help you get there
              without added stress.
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

      <ServiceSections service="sump-pumps">
        {/* Sump pumps by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Sump pumps by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install, repair, and replace sump pumps across {site.serviceArea},{' '}
              {locations.filter((l) => sumpPumpsCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the flooding and groundwater risks in your area.
            </p>
            <NeighborhoodLinks copy={sumpPumpsCopy} basePath="/services/sump-pumps" linkPrefix="Sump pumps" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
