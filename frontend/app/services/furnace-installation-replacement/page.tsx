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
import { furnaceInstallationCopy } from '@/content/location-copy/furnace-installation-replacement';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Furnace Installation & Replacement',
  description: `Furnace installation and replacement across ${site.serviceArea} from ${site.name}: gas and electric, properly sized and to code, with financing and same-day installs.`,
  alternates: { canonical: '/services/furnace-installation-replacement' },
});

const signs = [
  'Frequent breakdowns or rising repair costs',
  'Uneven heating throughout your home',
  'Higher energy bills despite regular maintenance',
  'A furnace that is 15–20 years old',
  'Strange noises or poor indoor air quality',
];

const fuelTypes = [
  { lead: 'Gas furnace installation', text: 'Natural gas furnaces are popular across the area for their efficiency and power, which makes them a reliable choice for long-term heating. Because a gas furnace ties into the house’s gas supply, we handle the install safely, including all gas lines and connections.' },
  { lead: 'Electric furnace installation', text: 'An electric furnace is a great choice for homes without natural gas, since it is durable and easy to maintain while still keeping your home warm.' },
];

const advantages = [
  'Better indoor air quality with advanced filtration',
  'Lower monthly energy bills thanks to efficient technology',
  'Consistent heating across every room',
  'Quieter operation than older models',
  'Improved safety features and reliable performance',
];


const faqs = [
  { q: 'What does a professional furnace installation include?', a: 'We size the system to your home, safely remove the old unit, install the new furnace with proper gas, electrical, and venting connections, test airflow and operation, then clean up and walk you through how it runs.' },
  { q: 'How long does a new furnace installation take?', a: 'A standard replacement usually takes about 4 to 8 hours. It can take longer when there is more to it than swapping the unit, such as adding ductwork, switching fuel types or correcting older work, because each of those adds its own steps on top of the furnace itself.' },
  { q: 'Do you offer financing for furnace installation?', a: 'Yes. We offer financing with low rates and fast approval, so you can get a reliable system now and spread the payments over time.' },
  { q: 'Can I schedule emergency furnace installation during winter?', a: 'Yes. When a furnace fails in a cold snap we install the same day wherever we can, because a house with no heat in January is not a job that waits for a booking slot. If the right unit is not on the van, we will tell you what we can do that day to keep the house warm in the meantime.' },
  { q: 'How far in advance should I book a furnace install?', a: 'For a planned upgrade, a few days is usually plenty. For a no-heat emergency, we handle installs the same day whenever possible.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Furnace Installation & Replacement',
  description: 'Gas and electric furnace installation and replacement with proper sizing.',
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
    { '@type': 'ListItem', position: 4, name: 'Furnace Installation & Replacement', item: `${site.url}/services/furnace-installation-replacement/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function FurnaceInstallationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Furnace Installation & Replacement in ${site.serviceArea}`}
        image="/services/furnace-install-hero.webp"
        imageAlt="Technician installing a new furnace"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Heating', href: '/services/heating' },
          { label: 'Furnace Installation & Replacement' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Furnace Tune-Up">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Furnace Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Furnace installation across {site.serviceArea} usually starts with a gas or electric
            furnace that is 15 to 20 years old, or one whose repair bills keep climbing. NOAA
            normals put the January low at CVG around 23°F, so we size the new furnace for that
            cold instead of copying the old unit’s rating, then connect gas, venting and
            electrical to code. Before any of that work starts, you approve a flat-rate price,
            with financing available if you need it, and the work itself is quick, since a standard
            replacement takes about 4 to 8 hours.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Furnace Installation & Replacement
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            When winter cold hits {site.serviceArea}, the last thing you want is a furnace that
            breaks down. {site.name} installs and replaces furnaces the right way the first
            time, so the house is warm from day one and you have comfort you can count on.
          </p>

          {/* Advantages */}
          <h2 className="mt-10 section-title text-brand-700">Advantages of Modern Furnaces</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Today’s high-efficiency furnaces heat the house more evenly on less fuel than the units
            they replace, and their filtration cleans the air on every cycle. Benefits include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {advantages.map((a) => (
              <li key={a} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Upgrading to a modern furnace is an investment in your home that pays back in comfort every
            winter, and once it is in, we can look after it and the rest of the system. We also handle{' '}
            <Link href="/services/furnace-repair" className="font-semibold text-pink-600 underline hover:text-pink-700">
              furnace repair
            </Link>
            ,{' '}
            <Link href="/services/furnace-maintenance" className="font-semibold text-pink-600 underline hover:text-pink-700">
              maintenance
            </Link>
            , and{' '}
            <Link href="/services/air-conditioning" className="font-semibold text-pink-600 underline hover:text-pink-700">
              air conditioning
            </Link>{' '}
            to keep your home comfortable year-round.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs it's time for a new furnace (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/furnace-install-signs.webp)' }}
            role="img"
            aria-label="Technician inspecting a furnace with a homeowner"
          />
          <div>
            <h2 className="section-title">
              Signs It’s Time for a New Furnace
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Not sure whether to repair or replace? Here are clear signs it is time to schedule a new
              furnace install:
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
              If you have noticed these issues, it may be time to stop spending on temporary fixes and
              invest in a lasting solution.
            </p>
          </div>
        </div>
      </section>

      {/* Band: What to expect (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              What to Expect During a New Furnace Installation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A new furnace installation begins with evaluating your home and confirming the correct
              system size and setup for your heating needs. On installation day, the existing furnace
              is carefully removed and the area is prepared for a safe, efficient installation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              The new furnace is then installed, connected, and tested to confirm proper operation and
              airflow. Once it is running, the technician reviews basic operation and maintenance tips,
              answers your questions, and cleans the work area, so your home is left comfortable and
              ready for reliable heating.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Technician reviewing a new furnace with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="furnace-installation-replacement" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Need a new furnace in {site.serviceArea}?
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
          <h2 className="section-title text-brand-700">Same-Day Furnace Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            When your furnace fails during a cold snap, the house can’t sit for days without
            heat, so {site.name} offers same-day furnace installation for urgent situations. Our
            rescue team installs and tests your new unit quickly, restoring warmth to your home
            without delay.
          </p>

          {/* Gas and electric */}
          <h2 className="mt-12 section-title text-brand-700">Gas & Electric Furnace Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Every home has different heating needs, and our team is equipped to handle all types of
            furnace installation:
          </p>
          <ul className="mt-4 space-y-2.5">
            {fuelTypes.map((f) => (
              <li key={f.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span>
                  <span className="font-semibold text-brand-800">{f.lead}:</span> {f.text}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you choose a natural gas or electric furnace, our certified technicians make sure
            your unit is installed properly, tested for performance, and ready to deliver comfort
            right away.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Financing a New Furnace</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A new furnace can be a big investment, especially when your current unit fails
            unexpectedly and there was no time to plan for it. {site.name} offers flexible
            financing to make the purchase stress-free, with low rates and fast approval, so you
            can have a reliable heating system running now and spread the payments out over
            time.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Furnace Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A furnace that is the wrong size for your home costs you in comfort and gas bills
            for years, so we size every install before any equipment is chosen. {site.name} then
            handles the rest, from picking the unit to the final test.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Furnace Installation FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Install a New Furnace Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              An old or unreliable heating system tends to give out when the house needs it
              most, and there is no reason to keep gambling your comfort on it. Call now or request
              an estimate, and we will size your home and help you find the furnace that fits it.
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

      <ServiceSections service="furnace-installation-replacement">
        {/* Furnace installation by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Furnace installation & replacement by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install and replace furnaces across {site.serviceArea}:{' '}
              {locations.filter((l) => furnaceInstallationCopy[l.slug]).length} neighborhoods and counting.
              For local detail on the systems that fit homes in your area, find yours below.
            </p>
            <NeighborhoodLinks copy={furnaceInstallationCopy} basePath="/services/furnace-installation-replacement" linkPrefix="Furnace installation" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
