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
import { plumbingInstallationCopy } from '@/content/location-copy/plumbing-installation';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Plumbing Installation',
  description: `Professional plumbing installation across ${site.serviceArea} from ${site.name}: fixtures, water heaters, sump pumps, sewer lines, filtration, and softeners installed leak-free. Upfront pricing.`,
  alternates: { canonical: '/services/plumbing-installation' },
});

const signs = [
  { lead: 'Persistent leaks or drips', text: 'even small leaks cause damage over time: warped floors, ruined cabinets, and mold.' },
  { lead: 'Rust or corrosion', text: 'discolored pipes or rusted fixtures mean your plumbing is deteriorating and may soon fail.' },
  { lead: 'Low water pressure', text: 'reduced flow often signals clogged pipes, corrosion, or outdated plumbing.' },
  { lead: 'Unusual noises', text: 'banging, clanging, or gurgling from your pipes points to issues that need a professional.' },
  { lead: 'Outdated fixtures', text: 'older plumbing may not meet today’s efficiency standards, raising water and energy costs.' },
  { lead: 'Frequent repairs', text: 'if you constantly need fixes, a full installation can be the cheaper choice.' },
];

const fixtures = [
  { title: 'Bathroom Fixtures', text: 'Sinks, faucets, tubs, showers, and toilets installed with proper alignment, secure connections, and leak-free performance.' },
  { title: 'Sump Pumps', text: 'Standard and battery-backup systems to keep your basement dry during heavy rain or a power outage.' },
  { title: 'Sewer Line Installations', text: 'Full replacements and trenchless installs, connected to code with minimal disruption to your property.' },
  { title: 'Traditional Water Heaters', text: 'Reliable tank water heater installation and replacement, sized to your household and built to last.' },
  { title: 'Tankless Water Heaters', text: 'Energy-efficient, space-saving systems that heat water on demand so you never run out.' },
  { title: 'Water Filtration Systems', text: 'Remove chlorine, lead, and other contaminants for cleaner, healthier water throughout your home.' },
  { title: 'Water Softener Systems', text: 'Remove hard-water minerals to protect appliances and extend the life of your plumbing.' },
];


const faqs = [
  { q: 'How do I know if I need a new plumbing installation or just repairs?', a: 'If a fixture or pipe is old, corroded, or repeatedly failing, a new installation is often cheaper than paying for the same repair again and again. We assess what you have and tell you honestly which is the better value.' },
  { q: 'Can I finance my plumbing project?', a: 'Yes. For larger projects like water heaters, sewer lines, or whole-home work, we offer financing with a quick application and flexible terms, so a big upgrade does not have to wait.' },
  { q: 'What is the best way to maintain my plumbing fixtures?', a: 'Address small leaks early, keep an eye on water pressure, clean faucet aerators, flush your water heater about once a year, and have aging galvanized or cast-iron lines inspected.' },
  { q: 'Do you offer same-day plumbing installations?', a: 'In many cases, yes. We staff for demand and handle most fixture and water-heater installs the same day you call.' },
  { q: 'Are plumbing installations covered by warranty?', a: 'Fixtures and equipment carry their manufacturer warranties, and our workmanship is guaranteed. We will walk you through the coverage on your specific install before we begin.' },
  { q: 'Can I replace just one plumbing fixture, or do I need a full installation?', a: 'Either works. We are happy to install a single fixture or handle a complete plumbing installation, whatever your home needs.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Plumbing Installation',
  description: 'Installation of plumbing fixtures, water heaters, sump pumps, sewer lines, filtration, and softeners.',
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
    { '@type': 'ListItem', position: 4, name: 'Plumbing Installation', item: `${site.url}/services/plumbing-installation/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function PlumbingInstallationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Plumbing Installation in ${site.serviceArea}`}
        image="/services/plumbing-install-hero.webp"
        imageAlt="Licensed plumber installing a new fixture"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Plumbing Installation' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: one paragraph, so the bulldog and coupon sit side by side underneath */}
          <h2 className="section-title text-brand-700">
            Local Plumbing Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Plumbing installation across {site.serviceArea} usually means a new fixture, a water
            heater or a sump pump, and the pipe it connects to decides how much work it takes.
            Older homes often have galvanized supply lines, so we check the shutoff and supply
            line before hooking anything new up. Greater Cincinnati Water Works measures
            hardness at 126 to 140 mg/L, which makes a softener worth discussing alongside a new
            water heater. If a repair will hold, we say so, and every install is priced before
            work starts.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs it's time to replace fixtures (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/plumbing-install-signs.webp)' }}
            role="img"
            aria-label="Plumber discussing fixture options with a homeowner"
          />
          <div>
            <h2 className="section-title">
              Signs It’s Time to Replace Your Plumbing Fixtures
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Even high-quality fixtures eventually wear down. Replacing old or broken fixtures can
              stop water damage and lower your utility bills, making your home more comfortable and
              efficient. Common signs it may be time for a new installation:
            </p>
            <ul className="mt-4 space-y-2">
              {signs.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{s.lead}:</span> {s.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              {site.name} can check your home, find the problem areas, and recommend the best
              solution, whether that is replacing one fixture or a complete installation, with
              transparent estimates before any work begins.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Emergency Plumbing Installation Services (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Emergency Plumbing Installation Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Plumbing emergencies can strike at any time. A broken water line, a failed water heater,
              or a sewer backup all call for quick action to help prevent damage to your home.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              {site.name} offers emergency plumbing installation 7 days a week.
              Our team responds promptly, assesses the situation, and performs the installations or
              repairs that restore your home to safe, working order.
            </p>
            <Link href="/services/emergency-plumbing" className="btn-pink mt-6 inline-flex">
              Emergency Plumbing
            </Link>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Plumber responding to an emergency installation"
          />
        </div>
      </section>

      <ServiceReviews service="plumbing-installation" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Planning a plumbing installation? Call for service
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

      {/* Fixture types + why us + FAQ + CTA */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Types of Plumbing Fixtures We Install</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We install a wide range of plumbing fixtures and systems, each set up to prevent leaks,
            improve efficiency, and add to the comfort of your home:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {fixtures.map((f) => (
              <div key={f.title} className="card">
                <h3 className="font-display text-base font-extrabold text-brand-700">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{f.text}</p>
              </div>
            ))}
          </div>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">
            Why Choose {site.name} for Your Plumbing Installation
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Our plumbers install kitchen and bathroom fixtures, and they also handle water heaters, repairs and drain service across {site.serviceArea}. One family-run company for the whole house means you are not juggling contractors on one remodel.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Plumbing Installation FAQs</h2>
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
              Schedule Your Plumbing Installation Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              From choosing the right fixture to the final leak check, we handle every detail. Call
              now or request an estimate. We are happy to answer your questions.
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

      <ServiceSections service="plumbing-installation">
        {/* Plumbing installation by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Plumbing installation by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install fixtures and systems across {site.serviceArea}:{' '}
              {locations.filter((l) => plumbingInstallationCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the upgrades that fit homes in your area.
            </p>
            <NeighborhoodLinks copy={plumbingInstallationCopy} basePath="/services/plumbing-installation" linkPrefix="Plumbing installation" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
